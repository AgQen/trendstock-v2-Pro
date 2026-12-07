"""Compact current snapshot for AI. Never pass future, stale or missing data as fresh."""
from datetime import date, datetime, timezone
import json, math
from pathlib import Path
from collectors.market_cycle import FRED


def load_cycle_context(analysis_date, path=None):
    path=path or Path(__file__).resolve().parents[1]/'docs/data/market_cycle.json'
    try:
        target=date.fromisoformat(analysis_date)
        data=json.loads(Path(path).read_text(encoding='utf-8'))
        asof=date.fromisoformat(data['as_of'])
        generated=datetime.fromisoformat(data['generated_at']).date()
        if data.get('version')!='cycle-pro-v2' or data.get('offline') or not (0<=(target-asof).days<=7 and 0<=(target-generated).days<=7):
            return {'status':'unavailable','reason':'시장 사이클 자료 없음/오래됨/분석일 이후 자료'}
        def valid(x,maxage):
            try: return not x.get('stale',True) and 0<=(target-date.fromisoformat(x['date'])).days<=maxage
            except (KeyError,TypeError,ValueError): return False
        macro={k:{'label':v['label'],'observation_date':v['date'],'level':v['level'],'unit':v['unit'],'yoy_pct':v.get('yoy'),'previous_date':v.get('previous_date'),'change_level':v.get('change_level'),'previous_yoy_date':v.get('previous_yoy_date'),'yoy_change_pp':v.get('yoy_change_pp')} for k,v in data.get('macro_us',{}).items() if k in FRED and valid(v,FRED[k][2]) and v.get('level') is not None}
        markets={k:{'phase':v['phase'],'reason':v['reason'],'metrics':{a:round(b,4) if isinstance(b,float) else b for a,b in v['metrics'].items()}} for k,v in data.get('markets',{}).items() if valid(v['metrics'],7)}
        assets={v['symbol']:{'relative63_pp':v['relative63_pp'],'date':v['metrics']['date']} for v in data.get('assets',[]) if valid(v['metrics'],7) and v.get('relative63_pp') is not None}
        comparison=data.get('comparison_us',[])
        gap=None
        if len(comparison)>=2 and 'GDP' in macro and 'M2SL' in macro and 'US' in markets:
            first,last=comparison[0],comparison[-1]
            if last['date']<=analysis_date:
                gap={'from':first['date'],'to':last['date'],'relative_price_vs_nominal_gdp_pct':round(((last['price']/first['price'])/(last['gdp']/first['gdp'])-1)*100,2)}
        return {'status':'available' if macro or markets or assets else 'unavailable','as_of':data['as_of'],'macro_us':macro,'markets':markets,'asset_relative_returns':assets,'relative_growth_gap':gap,'note':'관측기간 기준, 최신 수정치. 사계절은 가격 기반 실험 규칙. M2/금리/신용여건은 별도 보조 신호, 자산 상대수익률은 자금흐름 자체가 아님. GDP 괴리는 적정가치나 붕괴 예측 아님. 누락값 추정 금지.'}
    except (OSError,ValueError,KeyError,TypeError,ZeroDivisionError):
        return {'status':'unavailable','reason':'시장 사이클 JSON 미수집 또는 형식 오류'}
