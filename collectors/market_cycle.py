"""Independent experimental market-cycle dashboard. No trades or rating overrides."""
from __future__ import annotations
import argparse, csv, io, json, math, sqlite3
from datetime import date, datetime, timezone
from pathlib import Path
from urllib.request import urlopen, Request
from statistics import mean
from collectors.cycle_history import months, yoy, market_history, quarterly_comparison

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / 'docs/data/market_cycle.json'
MARKETS = {'US': '^GSPC', 'KR': '^KS11'}
ASSETS = {'SPY':'미국 주식', 'GLD':'금', 'DBC':'종합 원자재', 'XLE':'에너지', 'XLK':'기술주', 'BIL':'미국 단기채'}
# label, frequency, maximum observation age (days), unit
FRED = {
    'GDP':('명목 GDP','quarterly',200,'십억 달러'),
    'GDPC1':('실질 GDP','quarterly',200,'십억 연쇄달러'),
    'M2SL':('M2 통화량','monthly',100,'십억 달러'),
    'WALCL':('연준 총자산','weekly',21,'백만 달러'),
    'FEDFUNDS':('연방기금 실효금리','monthly',65,'%'),
    'CPIAUCSL':('소비자물가지수','monthly',80,'지수'),
    'UNRATE':('실업률','monthly',75,'%'),
    'T10Y3M':('10년-3개월 금리차','daily',10,'%p'),
    'NFCICREDIT':('시카고 연은 신용여건 지수','weekly',21,'지수'),
    'PAYEMS':('비농업 고용','monthly',75,'천 명'),
    'OPHNFB':('비농업 노동생산성','quarterly',200,'지수'),
}
YOY_IDS={'GDP','GDPC1','M2SL','CPIAUCSL','PAYEMS','OPHNFB'}

LABELS = {'winter':'겨울 · 하락', 'spring':'봄 · 회복 초기', 'summer':'여름 · 상승', 'autumn':'가을 · 과열 관찰', 'unknown':'판정 보류'}
WATCH = {'winter':'금·단기채의 상대강도 관찰', 'spring':'원자재·에너지의 상대강도 관찰', 'summer':'기술주와 시장의 상대강도 관찰', 'autumn':'가격 과열 및 신용위험 관찰', 'unknown':'자료 보완 또는 신호 확인'}

def clean(rows, today):
    values = {}
    for day, val in rows:
        try:
            d = date.fromisoformat(str(day)[:10]); v = float(val)
            if d < today and math.isfinite(v) and v > 0: values[d.isoformat()] = v
        except (ValueError, TypeError): pass
    return sorted(values.items())

def pct(a,b): return (a/b-1)*100

def metrics(rows, today):
    rows = clean(rows,today)
    out = {'date':rows[-1][0] if rows else None,'n':len(rows),'stale':not rows or (today-date.fromisoformat(rows[-1][0])).days>7}
    if len(rows)<253: return out
    v=[x[1] for x in rows]; c=v[-1]
    out.update(close=c, dd=pct(c,max(v)), dd252=pct(c,max(v[-252:])), ma200_gap=pct(c,mean(v[-200:])), r63=pct(c,v[-64]), r126=pct(c,v[-127]), r252=pct(c,v[-253]), recovery63=pct(c,min(v[-63:])), peak=max(v), start=rows[0][0])
    return out

def classify(m):
    if m['n']<253 or m['stale']: return 'unknown','253거래일 미만 또는 7일 초과 경과 데이터'
    dd, gap, r, y, rec = (m[k] for k in ('dd','ma200_gap','r63','r252','recovery63'))
    if dd<=-20 and gap<0 and r<0: return 'winter','고점 대비 -20% 이하, MA200 하회, 3개월 하락'
    if dd<=-10 and rec>=10 and r>0: return 'spring','고점 대비 -10% 이하, 63거래일 저점 대비 +10% 이상, 3개월 상승'
    if dd>=-5 and y>=20 and gap>=10: return 'autumn','고점 -5% 이내, 12개월 +20% 이상, MA200 대비 +10% 이상'
    if gap>0 and r>0: return 'summer','MA200 상회, 3개월 상승 (회복·상승 추세)'
    return 'unknown','혼합 신호: 사계절 강제 분류하지 않음'

def local_prices(symbol):
    if not (ROOT/'data.db').exists(): return []
    with sqlite3.connect(f'file:{ROOT / "data.db"}?mode=ro',uri=True) as c:
        return c.execute('SELECT p.date,p.close FROM price_history p JOIN assets a ON a.asset_id=p.asset_id WHERE a.ticker=? ORDER BY p.date',(symbol,)).fetchall()

def yahoo_prices(symbol):
    import yfinance as yf
    # Price indices use raw close, ETF relative returns use adjusted close.
    frame=yf.Ticker(symbol).history(period='10y',interval='1d',auto_adjust=not symbol.startswith('^'),timeout=12,raise_errors=True)
    return [(str(k.date()),v) for k,v in frame['Close'].items()]

def macro_series(symbol, today, offline=False):
    label, freq, maxage, unit = FRED[symbol]
    result={'label':label,'value':None,'date':None,'source':f'https://fred.stlouisfed.org/series/{symbol}','stale':True,'unit':unit,'frequency':freq,'level':None,'level_history':[],'yoy_history':[],'yoy':None,'yoy_date':None}
    if offline: return result, []
    try:
        url=f'https://fred.stlouisfed.org/graph/fredgraph.csv?id={symbol}&cosd={today.year-12}-01-01'
        with urlopen(Request(url,headers={'User-Agent':'TrendStock-cycle/2.0'}),timeout=12) as r:
            rows=csv.DictReader(io.StringIO(r.read().decode('utf-8-sig')))
            data={}
            for row in rows:
                d=row.get('observation_date') or row.get('DATE')
                try:
                    v=float(row[symbol]); day=date.fromisoformat(d)
                    if day<=today and math.isfinite(v): data[day.isoformat()]=v
                except (ValueError,TypeError,KeyError): continue
        data=sorted(data.items()); day,v=data[-1]
        hist=months(data)
        growth=yoy(data,freq) if symbol in YOY_IDS else []
        result.update(level=round(v,5),date=day,stale=(today-date.fromisoformat(day)).days>maxage,level_history=hist,yoy_history=growth,yoy=growth[-1][1] if growth and growth[-1][0]==day else None,yoy_date=day if growth and growth[-1][0]==day else None)
        # Legacy GDPC1.value remains real GDP YoY; others show native units.
        result['value']=result['yoy'] if symbol=='GDPC1' else result['level']
        if len(data)>=2:
            prev_day,prev=data[-2];result.update(previous_date=prev_day,previous_level=round(prev,5),change_level=round(v-prev,5))
        if len(growth)>=2 and growth[-1][0]==day:
            result.update(previous_yoy_date=growth[-2][0],yoy_change_pp=round(growth[-1][1]-growth[-2][1],5))
        return result,data
    except Exception as e:
        result['error']=type(e).__name__; return result,[]

def build(offline=False, today=None):
    today=today or datetime.now(timezone.utc).date(); prices={}; errors={}; sources={}
    for symbol in list(MARKETS.values())+list(ASSETS):
        rows=[]
        if not offline:
            try: rows=clean(yahoo_prices(symbol),today)
            except Exception as e: errors[symbol]=type(e).__name__
        if rows: sources[symbol]='Yahoo Finance (10년 요청)'
        else:
            try: rows=clean(local_prices(symbol),today)
            except Exception as e: errors[symbol]=type(e).__name__
            sources[symbol]='기존 SQLite (가격 기준/기간 제한)' if rows else '데이터 없음'
        prices[symbol]=rows
    markets={}
    for k,symbol in MARKETS.items():
        m=metrics(prices[symbol],today); phase,reason=classify(m)
        markets[k]={'symbol':symbol,'source':sources[symbol],'phase':phase,'label':LABELS[phase],'reason':reason,'watch':WATCH[phase],'metrics':m,'history':market_history(prices[symbol])}
    assets=[]
    for symbol,name in ASSETS.items():
        m=metrics(prices[symbol],today); relative=None
        # Common date intersection; avoid mixing date endpoints or stale series.
        if not m['stale'] and sources[symbol].startswith('Yahoo') and sources['SPY'].startswith('Yahoo'):
            a,b=dict(prices[symbol]),dict(prices['SPY']); ds=sorted(a.keys()&b.keys())
            if len(ds)>=64 and ds[-1]==max(a)==max(b): relative=pct(a[ds[-1]],a[ds[-64]])-pct(b[ds[-1]],b[ds[-64]])
        assets.append({'symbol':symbol,'name':name,'source':sources[symbol],'metrics':m,'relative63_pp':relative,'history':months(prices[symbol])})
    macro={}; raw={}
    for symbol in FRED:
        macro[symbol],raw[symbol]=macro_series(symbol,today,offline)
        if macro[symbol].get('error'): errors[symbol]=macro[symbol]['error']
    hy=macro['NFCICREDIT']; credit='자료 부족' if hy['stale'] or hy['value'] is None else ('평균보다 긴축적 (0 초과)' if hy['value']>0 else '평균 수준 또는 완화적 (위험 없음 의미 아님)')
    comparison=quarterly_comparison(prices['^GSPC'],raw['GDP'],raw['M2SL'],today) if sources['^GSPC'].startswith('Yahoo') else []
    return {'version':'cycle-pro-v2','as_of':today.isoformat(),'generated_at':datetime.now(timezone.utc).isoformat(),'offline':offline,'markets':markets,'assets':assets,'macro_us':macro,'comparison_us':comparison,'credit_risk_us':credit,'errors':errors,'note':'가격 기반 사계절 실험 규칙. 거시경제는 별도 관찰 및 AI 참고. 관측 기간 기준(발표일 아님), GDP 수정 가능. 실제 거래 신호·백테스트 아님.'}

def main():
    p=argparse.ArgumentParser();p.add_argument('--offline',action='store_true'); args=p.parse_args()
    data=build(args.offline); OUT.parent.mkdir(parents=True,exist_ok=True)
    temp=OUT.with_suffix('.tmp');temp.write_text(json.dumps(data,ensure_ascii=False,indent=2,allow_nan=False),encoding='utf-8');temp.replace(OUT)
    print('market_cycle.json:', [(k,v['label']) for k,v in data['markets'].items()])
if __name__=='__main__': main()
