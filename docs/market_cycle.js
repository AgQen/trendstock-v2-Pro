/* Separate dashboard: does not modify original analysis or grades. */
async function loadMarketCycle() {
  const root = document.getElementById('cycleRoot');
  if (!root) return;
  const node = (tag, text, parent, style='') => {
    const e = document.createElement(tag); e.textContent = text; e.style.cssText=style; parent.appendChild(e); return e;
  };
  const section = title => {
    const e=node('section','',root,'background:var(--card);border:1px solid var(--border);border-radius:12px;padding:14px;margin:12px 0;overflow-x:auto');
    node('h3',title,e,'font-size:15px;margin-bottom:10px'); return e;
  };
  const val = (x,unit='%') => typeof x==='number' && Number.isFinite(x) ? x.toFixed(2)+unit : '—';
  const table = (parent,headers,rows) => {
    const t=node('table','',parent,'width:100%;border-collapse:collapse;font-size:12px;white-space:nowrap');
    const tr=node('tr','',node('thead','',t)); headers.forEach(x=>node('th',x,tr,'text-align:left;padding:8px 6px;color:var(--text-dim);border-bottom:1px solid var(--border)'));
    const body=node('tbody','',t); rows.forEach(row=>{const r=node('tr','',body);row.forEach(x=>node('td',String(x??'—'),r,'padding:8px 6px;border-bottom:1px solid var(--border)'));});
  };
  try {
    const r=await fetch('data/market_cycle.json?_='+Date.now(),{cache:'no-store'});if(!r.ok) throw Error('HTTP '+r.status);
    const d=await r.json(); root.replaceChildren();
    const age=(Date.now()-Date.parse(d.generated_at))/86400000;
    const expired=!Number.isFinite(age)||age>7||age< -1;
    node('p',`실험 규칙 · ${d.as_of} 기준 · ${d.offline?'오프라인 데이터':'외부 데이터 수집 시도'}${expired?' · 갱신 필요':''}`,root,'color:var(--text-dim);font-size:12px');
    node('p',d.note,root,'font-size:12px;color:var(--text-dim);margin-top:8px');
    const refresh=node('button','사이클 데이터 다시 불러오기',root,'margin-top:10px;padding:7px 10px;border:1px solid var(--border);background:var(--card);color:var(--text);border-radius:6px;cursor:pointer');refresh.onclick=loadMarketCycle;
    for(const [k,m] of Object.entries(d.markets)){
      const c=section(k==='US'?'미국 · S&P 500':'한국 · KOSPI');const x=m.metrics;
      const stale=expired||x.stale;
      node('h2',stale?'판정 보류 · 데이터 갱신 필요':m.label,c,'font-size:23px;margin-bottom:6px');
      node('p',stale?'오래된 데이터는 현재 국면 판단에 사용하지 않습니다.':m.reason,c,'font-size:13px');
      table(c,['지표','값'],[['고점 대비 낙폭 (수집기간)',val(x.dd)],['52주 고점 대비 낙폭',val(x.dd252)],['200일 평균 대비',val(x.ma200_gap)],['3개월 / 6개월 / 12개월',`${val(x.r63)} / ${val(x.r126)} / ${val(x.r252)}`],['자료 시작일',x.start],['마지막 거래일',x.date],['거래일 수',x.n]]);
      node('p',`${m.source} · ${stale?'갱신 필요':m.watch}`,c,'font-size:12px;color:var(--text-dim);margin-top:10px');
    }
    const a=section('자산 순환 · 미국 ETF');
    table(a,['자산','3개월','6개월','12개월','SPY 대비 3개월','거래일','상태'],d.assets.map(x=>[`${x.symbol} ${x.name}`,val(x.metrics.r63),val(x.metrics.r126),val(x.metrics.r252),expired?'—':val(x.relative63_pp,' %p'),x.metrics.date,(expired||x.metrics.stale)?'갱신 필요':x.source]));
    node('p','상대수익률은 동일 거래일의 조정종가 기준 차이(%p). ETF는 원자재 선물 자체와 다릅니다.',a,'font-size:12px;color:var(--text-dim);margin-top:8px');
    const m=section('미국 거시경제 · FRED');
    table(m,['지표','값','관측일','상태'],Object.values(d.macro_us).map(x=>[x.label,val(x.value),x.date,(expired||x.stale)?'자료 부족/경과':'수집됨']));
    node('p','신용 위험: '+(expired?'갱신 필요':d.credit_risk_us),m,'font-size:13px;margin-top:8px');
    node('p','GDP·실업률은 발표 지연과 수정 가능. 한국 거시 데이터 미연동. 가격 국면과 거시 위험은 독립 표시.',m,'font-size:12px;color:var(--text-dim)');
    const h=section('판정 규칙 · 검증 전');
    table(h,['우선순위','규칙'],[['1 겨울','고점 -20% 이하, MA200 하회, 3개월 음수'],['2 봄','고점 -10% 이하, 63일 저점 +10% 이상, 3개월 양수'],['3 가을','고점 -5% 이내, 12개월 +20% 이상, MA200 +10% 이상'],['4 여름','MA200 상회, 3개월 양수'],['보류','혼합 신호, 253거래일 미만 또는 오래된 데이터']]);
    node('p','기존 뉴스 탭 AI 계절 판단과 별도이며 추천 점수에 자동 적용하지 않습니다. 논문에서 검증된 숫자가 아닌 실험용 초기 기준입니다.',h,'font-size:12px;color:var(--text-dim);margin-top:8px');
  }catch(e){root.replaceChildren();node('p','사이클 데이터 불러오기 실패. app 폴더에서 python -m collectors.market_cycle 실행 후 다시 접속하세요. '+e.message,root);}
}
