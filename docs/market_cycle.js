const TS_GUIDE = [{"id": "GDP", "name": "명목 GDP", "group": "경제 성장", "field": "yoy", "unit": "%", "freq": "분기", "maxage": 200, "meaning": "한 나라가 일정 기간 생산한 최종 재화·서비스의 가치를 당시 가격으로 합산한 값. 물가 상승도 포함됩니다.", "up": "생산량 또는 가격 상승으로 경제의 명목 규모가 커지는 흐름입니다. 기업 매출 증가 가능성이 있지만 이익 증가를 보장하지 않습니다.", "down": "명목 성장 둔화는 매출 환경 약화 가능성을 시사합니다. 물가 둔화 때문인지 실질 생산 감소 때문인지 구분합니다.", "cycle": "실질 GDP와 함께 회복·확장 여부를 확인하고, 주가와의 성장 괴리는 가을의 과열 관찰에 활용합니다.", "caution": "GDP는 경제 전체의 생산 흐름이고 주가지수는 상장기업의 미래 이익 기대입니다. 둘의 괴리가 적정가치나 버블의 크기는 아닙니다.", "check": "실질 GDP, CPI, 기업 이익", "example": "명목 GDP +5%, 실질 GDP +2%라면 물가 등의 영향이 포함되어 있음을 확인합니다.", "source": "https://fred.stlouisfed.org/series/GDP"}, {"id": "GDPC1", "name": "실질 GDP 성장률", "group": "경제 성장", "field": "yoy", "unit": "%", "freq": "분기", "maxage": 200, "meaning": "물가 변화를 제거한 생산량의 변화. 앱은 전년 같은 분기 대비 증가율을 사용합니다.", "up": "성장률이 높아지면 실물 수요 및 기업 이익 개선 가능성이 커집니다.", "down": "성장률이 낮아지면 경기 둔화 위험을 관찰합니다. 양수에서 감소한 것과 생산량 자체가 감소한 것은 다릅니다.", "cycle": "봄의 회복과 여름의 확장 여부를 확인하는 보조지표입니다. 경기 침체는 여러 지표로 판단합니다.", "caution": "분기 발표가 늦고 수정될 수 있으며, 전년동기 성장률은 전분기 연율과 다릅니다.", "check": "고용, 실업률, 신용여건", "example": "+3%에서 +1%로 낮아져도 전년보다 생산량은 여전히 증가한 상태입니다.", "source": "https://fred.stlouisfed.org/series/GDPC1"}, {"id": "M2SL", "name": "M2 통화량 증가율", "group": "유동성", "field": "yoy", "unit": "%", "freq": "월", "maxage": 100, "meaning": "현금·요구불성 예금 등 M1과 소액 정기예금, 개인용 MMF 등을 포함한 광의통화. 앱은 전년동월 증가율을 봅니다.", "up": "경제 내 유동성 확대 가능성. 대출·소비·투자 여건이 함께 개선되면 위험자산에 우호적일 수 있습니다.", "down": "통화 증가 속도가 둔화하거나 감소합니다. 자금 조달과 수요에 부담이 생길 가능성을 확인합니다.", "cycle": "봄·여름 회복의 보조 신호, 가을 과열의 배경, 겨울 유동성 위축의 단서로 관찰합니다.", "caution": "은행예금 증가가 곧 주식시장 순유입은 아닙니다. M2 증가율 하락과 M2 잔액 감소를 구분합니다.", "check": "연준 총자산, 금리, 신용여건", "example": "M2 증가율 +7% → +3%: 통화량은 전년보다 많지만 증가 속도는 둔화했습니다.", "source": "https://fred.stlouisfed.org/series/M2SL"}, {"id": "WALCL", "name": "연준 총자산", "group": "유동성", "field": "level", "unit": "조 달러", "scale": 1000000, "freq": "주", "maxage": 21, "meaning": "연준이 보유한 국채·MBS·대출 등 자산의 총규모. M2와는 다른 중앙은행 대차대조표 지표입니다.", "up": "자산매입이나 대출 확대로 금융 여건을 완화할 가능성이 있습니다. 위기 대응 때문에 늘 수도 있습니다.", "down": "자산 축소(QT 등)는 다른 조건이 같다면 금융 여건에 부담을 줄 수 있습니다.", "cycle": "겨울의 위기 대응과 봄의 금융환경 회복, 가을의 긴축 위험을 구분하는 참고 자료입니다.", "caution": "총자산은 주식 매수 자금이 아닙니다. 자산 구성과 은행 준비금·신용 여건도 중요합니다.", "check": "M2, 금리, 신용여건", "example": "연준 자산이 늘고 신용여건이 악화하면 위기 대응일 수 있습니다.", "source": "https://fred.stlouisfed.org/series/WALCL"}, {"id": "CPIAUCSL", "name": "CPI 물가상승률", "group": "물가·금리", "field": "yoy", "unit": "%", "freq": "월", "maxage": 80, "meaning": "가계가 구매하는 재화·서비스 가격의 변화를 나타내는 지수의 전년동월 증가율입니다.", "up": "물가 압력이 커지면 긴축 지속, 원가 부담 및 실질 구매력 감소 가능성이 있습니다.", "down": "물가 압력이 완화되면 금리 인하 여지가 커질 수 있습니다. 수요 침체로 낮아지는 경우도 있습니다.", "cycle": "가을의 과열 및 긴축 위험, 겨울 이후 물가 안정과 봄 회복 조건을 관찰합니다.", "caution": "물가상승률이 5%에서 3%로 낮아져도 물가 수준은 전년보다 높습니다. 연준의 2% 목표는 PCE 물가 기준입니다.", "check": "실질 GDP, 금리, 실업률", "example": "CPI 둔화 + 실질 GDP 견조 → 수요 붕괴 없는 물가 안정 가능성.", "source": "https://fred.stlouisfed.org/series/CPIAUCSL"}, {"id": "FEDFUNDS", "name": "연방기금 실효금리", "group": "물가·금리", "field": "level", "unit": "%", "freq": "월", "maxage": 65, "meaning": "미국 은행 간 익일 자금 거래의 실효금리 월평균. 연준의 목표범위와 구분합니다.", "up": "차입비용과 미래 이익의 할인율 상승으로 기업 투자·성장주 가치에 부담을 줄 수 있습니다.", "down": "차입비용 및 할인율 하락은 주식에 우호적일 수 있지만 경기 악화 대응 인하라면 이익 감소 위험이 더 클 수 있습니다.", "cycle": "가을의 긴축과 겨울의 위기 대응, 봄의 완화 전환을 구분합니다.", "caution": "시장은 예상된 정책을 미리 반영할 수 있습니다. 금리 방향만으로 투자 판단을 하지 않습니다.", "check": "CPI, 실업률, 신용여건", "example": "금리 인하 + 실업률 급등은 금리 인하 + 고용 안정과 다른 상황입니다.", "source": "https://fred.stlouisfed.org/series/FEDFUNDS"}, {"id": "T10Y3M", "name": "장단기 금리차 (10년−3개월)", "group": "신용·경기 위험", "field": "level", "unit": "%p", "freq": "일", "maxage": 10, "meaning": "미국 10년 국채금리에서 3개월 국채금리를 뺀 값. 음수면 장단기 금리 역전입니다.", "up": "금리차 확대는 정상화 또는 장기 금리 상승을 뜻할 수 있습니다. 단기 금리 하락에 의한 확대라면 침체 대응일 수도 있습니다.", "down": "금리차 축소 또는 역전은 향후 경기 둔화 위험을 관찰할 근거입니다.", "cycle": "가을·겨울 전환 위험을 확인하는 선행 성격의 보조지표입니다.", "caution": "역전은 폭락 시점을 알려주지 않습니다. 역전 해소 직후에도 침체가 발생할 수 있습니다.", "check": "실효금리, 실업률, 신용여건", "example": "10년 4%, 3개월 5% → -1%p로 역전된 상태.", "source": "https://fred.stlouisfed.org/series/T10Y3M"}, {"id": "NFCICREDIT", "name": "신용여건 지수", "group": "신용·경기 위험", "field": "level", "unit": "지수", "freq": "주", "maxage": 21, "meaning": "시카고 연은 NFCI의 신용 구성요소. 0은 역사적 평균 수준을 해석하는 기준이며 양수는 긴축적 신용여건의 방향을 뜻합니다.", "up": "신용여건 긴축 방향. 기업의 자금 조달과 차환에 부담이 커질 가능성이 있습니다.", "down": "신용여건 완화 방향. 대출 및 금융활동의 부담이 줄어들 수 있습니다.", "cycle": "겨울의 금융 스트레스, 봄의 정상화 여부를 확인합니다.", "caution": "지수 자체는 부도 확률이나 금리 스프레드가 아니며, 음수라고 위기 위험이 사라진 것은 아닙니다.", "check": "실업률, 금리차, M2", "example": "+0.3 → +0.1: 긴축적 수준이지만 완화 방향으로 이동했습니다.", "source": "https://fred.stlouisfed.org/series/NFCICREDIT"}, {"id": "UNRATE", "name": "실업률", "group": "노동·생산성", "field": "level", "unit": "%", "freq": "월", "maxage": 75, "meaning": "경제활동인구 중 일자리가 없고 구직 중인 사람의 비율입니다.", "up": "고용 악화로 소비 및 기업 이익의 둔화 가능성이 높아질 수 있습니다.", "down": "노동시장 개선을 시사할 수 있습니다. 경제활동인구 이탈로 낮아지는 경우는 구분해야 합니다.", "cycle": "겨울의 경기 약화 및 봄의 안정 여부를 확인합니다. 주가보다 늦게 움직일 수 있습니다.", "caution": "낮은 실업률도 임금과 물가 압력을 동반할 수 있고, 단월 변화는 잡음일 수 있습니다.", "check": "비농업 고용, 실질 GDP", "example": "4% → 5%: 고용 부담 확대 가능성. 고용자 수와 함께 확인합니다.", "source": "https://fred.stlouisfed.org/series/UNRATE"}, {"id": "PAYEMS", "name": "비농업 고용 증가율", "group": "노동·생산성", "field": "yoy", "unit": "%", "freq": "월", "maxage": 75, "meaning": "미국 비농업 사업체 급여대장상의 일자리 수 변화. 앱은 전년동월 증가율을 사용합니다.", "up": "고용 확대와 임금소득 증가가 소비 수요에 도움이 될 수 있습니다.", "down": "고용 증가 둔화는 소비·경기 약화 위험을 나타낼 수 있습니다.", "cycle": "봄의 고용 안정 및 여름의 확장 여부를 확인합니다.", "caution": "일자리 수는 사람 수 또는 노동 가능 인구와 같지 않습니다. 수치는 수정될 수 있습니다.", "check": "실업률, 생산성, GDP", "example": "+2% → +0.5%: 일자리 수는 전년보다 많지만 증가세가 둔화했습니다.", "source": "https://fred.stlouisfed.org/series/PAYEMS"}, {"id": "OPHNFB", "name": "비농업 노동생산성 증가율", "group": "노동·생산성", "field": "yoy", "unit": "%", "freq": "분기", "maxage": 200, "meaning": "비농업 기업 부문의 노동시간당 산출량 지수의 전년동기 증가율입니다.", "up": "같은 시간으로 더 많은 생산이 가능해져 장기 수익성과 생산능력에 도움이 될 수 있습니다.", "down": "생산 효율 증가 둔화는 비용·수익성에 부담을 줄 수 있습니다.", "cycle": "기술혁명이 장기 GDP를 높인다는 대화록 가설을 관찰하는 자료입니다. 단기 계절 예측에는 부적합합니다.", "caution": "산업 구성, 경기 및 노동시간 조정으로도 변합니다. AI 효과만 분리한 지표는 아닙니다.", "check": "실질 GDP, 고용, 기업 이익", "example": "생산성 +3%와 고용 증가가 함께 나타나면 생산능력 확대 가능성을 관찰합니다.", "source": "https://fred.stlouisfed.org/series/OPHNFB"}];
/* Macro learning layer. Explanations are deterministic, not AI predictions. */
const TS_NUM=v=>typeof v==='number'&&Number.isFinite(v);
const TS_FMT=v=>TS_NUM(v)?v.toLocaleString('ko-KR',{maximumFractionDigits:2}):'—';
function tsFresh(v,maxage,expired,offline){
  const date=Date.parse(v?.date);const now=Date.now();return !expired&&!offline&&v?.stale===false&&Number.isFinite(date)&&now-date>=-86400000&&now-date<=(maxage+1)*86400000;
}
function tsRead(d,item,expired){
 const v=d.macro_us?.[item.id]||{};const scale=item.scale||1;
 const raw=v[item.field];const delta=item.field==='yoy'?v.yoy_change_pp:v.change_level;
 const prev=item.field==='yoy'?v.previous_yoy_date:v.previous_date;
 const valid=tsFresh(v,item.maxage,expired,d.offline)&&TS_NUM(raw)&&(item.field!=='yoy'||v.yoy_date===v.date);
 return {valid, value:TS_NUM(raw)?raw/scale:null,delta:valid&&TS_NUM(delta)&&prev&&prev<v.date?delta/scale:null,prev,date:v.date,history:v[item.field==='yoy'?'yoy_history':'level_history']||[],v};
}
function tsDirection(r){return !r.valid?'자료 확인 필요':!TS_NUM(r.delta)?'직전 비교 없음':r.delta>0?'↑ 상승 방향':r.delta<0?'↓ 하락 방향':'→ 변화 없음';}
function tsDeltaUnit(item){return item.field==='yoy'||item.unit==='%'||item.unit==='%p'?'%p':item.unit;}
function tsCurrent(item,r){
 if(!r.valid)return '현재 해석 보류 — 관측값이 없거나 오래되었습니다. 아래 설명은 학습용입니다.';
 let text='';if(item.field==='yoy'){text=r.value>0?'전년 동기보다 증가한 수준입니다. ':r.value<0?'전년 동기보다 감소한 수준입니다. ':'전년 동기와 같은 수준입니다. ';if(TS_NUM(r.delta)&&r.delta<0&&r.value>0)text+='증가율은 낮아졌지만 전년보다 잔액·수준이 낮다는 뜻은 아닙니다. ';}
 if(item.id==='T10Y3M')text=r.value<0?'장단기 금리 역전 상태입니다. ':r.value>0?'장기 금리가 단기 금리보다 높습니다. ':'금리차가 0입니다. ';
 if(item.id==='NFCICREDIT')text=r.value>0?'역사적 평균보다 긴축적인 방향입니다. ':r.value<0?'역사적 평균보다 완화적인 방향입니다. ':'역사적 평균 기준 0입니다. ';
 return text+(!TS_NUM(r.delta)?'직전 비교값이 없어 변화 방향을 판단하지 않습니다.':r.delta>0?item.up:r.delta<0?item.down:'직전 관측과 같으므로 방향에 대한 추가 판단을 보류합니다.');
}
function tsScenario(d,reads,expired){
 const m=d.markets?.US;const phase=tsFresh(m?.metrics,7,expired,d.offline)?m.phase:'unknown';
 const signal=(id,dir)=>{const r=reads[id];return !r?.valid||!TS_NUM(r.delta)?null:Math.sign(r.delta)===dir;};
 const p=(a)=>phase==='unknown'?null:a.includes(phase);
 const tests=[
 ['회복 조합',[signal('M2SL',1),signal('CPIAUCSL',-1),signal('NFCICREDIT',-1),p(['spring','summer'])], '유동성 증가세 확대, 물가 둔화, 신용 완화, 가격 회복·상승'],
 ['긴축·과열 조합',[signal('CPIAUCSL',1),signal('FEDFUNDS',1),p(['autumn'])], '물가 상승, 금리 상승, 가격 과열 관찰'],
 ['침체 위험 조합',[signal('UNRATE',1),signal('GDPC1',-1),signal('NFCICREDIT',1),p(['winter'])], '실업 증가, 실질 성장 둔화, 신용 긴축, 가격 하락'],
 ['완화 속 경기 악화',[signal('M2SL',1),signal('FEDFUNDS',-1),signal('UNRATE',1),signal('NFCICREDIT',1)], '통화 증가세 확대·금리 하락에도 실업·신용 악화']
 ];
 return tests.map(([name,flags,desc])=>({name,desc,flags,status:flags.includes(null)?'자료 부족':flags.every(Boolean)?'조건 일치':'조건 불일치',n:flags.filter(x=>x===true).length,total:flags.length}));
}
function renderLearning(root,d,node,section,expired){
 const style=node('style','',root);style.textContent=`.ts-learn{scroll-margin-top:110px;font-size:14px;line-height:1.65;overflow-wrap:anywhere}.ts-learn h2,.ts-learn h3,.ts-learn h4{margin:0 0 8px}.ts-learn p{margin:5px 0}.ts-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.ts-core{grid-template-columns:repeat(3,minmax(0,1fr))}.ts-tile{border:1px solid var(--border);border-radius:10px;padding:13px;background:var(--bg,#0a0e1a);min-width:0}.ts-kicker{font-size:11px;color:#60a5fa;letter-spacing:.08em;font-weight:700}.ts-muted{font-size:12px;color:var(--text-dim)}.ts-title{font-size:21px;font-weight:800;line-height:1.4}.ts-metric{font-size:25px;font-weight:750;font-variant-numeric:tabular-nums}.ts-chip{font:inherit;font-size:12px;border:1px solid var(--border);border-radius:7px;padding:8px 11px;background:var(--bg,#0a0e1a);color:var(--text);cursor:pointer;min-height:40px}.ts-chip[aria-pressed=true]{border-color:#60a5fa;color:#93c5fd;background:#60a5fa18}.ts-chip:focus-visible,.ts-learn a:focus-visible,.ts-learn select:focus-visible{outline:2px solid #60a5fa;outline-offset:3px}.ts-learn details{border-top:1px solid var(--border);padding:8px 0}.ts-learn summary{cursor:pointer;font-weight:650}.ts-caption{font-size:12px;color:var(--text-dim)}.ts-divider{height:1px;background:var(--border);margin:12px 0}.ts-read{border-left:3px solid #60a5fa;padding:10px 12px;background:#60a5fa0b;border-radius:0 8px 8px 0;margin:10px 0}.ts-warning{color:#fbbf24}.ts-learn button:disabled{opacity:.5}.ts-learn select{max-width:100%;font:inherit;padding:9px;background:var(--bg,#0a0e1a);color:var(--text);border:1px solid var(--border);border-radius:7px}.ts-learn a{color:#93c5fd}.ts-spark{display:block;width:100%;height:100px}.ts-chart-tip{margin:10px 0;padding:10px 12px;background:#60a5fa0b;border:1px solid #60a5fa33;border-radius:8px;font-size:13px;line-height:1.65}.ts-chart-tip summary{cursor:pointer;font-weight:650;color:#93c5fd}.ts-chart-tip p{margin:6px 0}.ts-tile[role=button]{cursor:pointer}@media(max-width:650px){.ts-grid{grid-template-columns:1fr}.ts-core{grid-template-columns:repeat(2,minmax(0,1fr))}.ts-core .ts-tile{padding:10px}.ts-core .ts-metric{font-size:20px}.ts-title{font-size:19px}.ts-learn{font-size:13px}}`;
 const r=section('시장 흐름 해설 · 오늘의 관측');r.classList.add('ts-learn');
 const mk=(tag,text,parent,cls)=>{const e=node(tag,text,parent);if(cls)e.className=cls;return e;};
 const reads=Object.fromEntries(TS_GUIDE.map(i=>[i.id,tsRead(d,i,expired)]));
 mk('div','MARKET CYCLE / LEARN',r,'ts-kicker');mk('h2','지금 시장을 어떻게 읽을까?',r,'ts-title');
 mk('p','가격으로 시장 계절을 먼저 확인하고, 경제지표로 그 배경과 위험을 읽습니다. 지표 방향은 직전 관측과 비교하며 서로 다른 발표 시차가 있습니다.',r,'ts-muted');
 const m=d.markets?.US;const phaseOK=tsFresh(m?.metrics,7,expired,d.offline)&&m?.phase&&m.phase!=='unknown';
 const phaseBox=mk('div','',r,'ts-tile');const phases=[['winter','겨울 · 하락','#60a5fa'],['spring','봄 · 회복','#4ade80'],['summer','여름 · 상승','#fbbf24'],['autumn','가을 · 과열','#fb923c']];
 mk('div','미국 S&P 500 / 가격 기반 국면 (실험)',phaseBox,'ts-muted');mk('div',phaseOK?m.label:'판정 보류',phaseBox,'ts-title');
 const track=node('div','',phaseBox,'display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin:12px 0');for(const [id,label,color] of phases){const b=node('div',label,track,`padding:8px 3px;border-radius:6px;text-align:center;font-size:11px;border:1px solid ${color};color:${color};opacity:${phaseOK&&m.phase===id?1:.65};background:${phaseOK&&m.phase===id?color+'25':'transparent'}`);if(phaseOK&&m.phase===id)b.setAttribute('aria-current','true');}
 mk('p',phaseOK?`${m.reason} · 관측일 ${m.metrics.date}`:'가격 자료 부족·경과·혼합 신호일 수 있습니다. 계절을 강제 판단하지 않습니다.',phaseBox,'ts-muted');
 mk('h4','핵심 지표 · 클릭하면 해설',r);const cards=mk('div','',r,'ts-grid ts-core');
 const core=['M2SL','GDPC1','CPIAUCSL','FEDFUNDS','UNRATE','NFCICREDIT'];
 let selected='M2SL';let detail;
 for(const id of core){const i=TS_GUIDE.find(x=>x.id===id),v=reads[id];const b=mk('button','',cards,'ts-tile');b.type='button';b.style.cssText='text-align:left;color:inherit;font:inherit;cursor:pointer;min-width:0';b.setAttribute('aria-label',i.name+' 해설 열기');mk('div',i.name,b,'ts-muted');mk('div',v.valid?TS_FMT(v.value)+' '+i.unit:'—',b,'ts-metric');mk('div',tsDirection(v)+(TS_NUM(v.delta)?' · '+(v.delta>0?'+':'')+TS_FMT(v.delta)+' '+tsDeltaUnit(i):''),b,'ts-muted');mk('div','관측 '+(v.date||'—'),b,'ts-caption');b.onclick=()=>{selected=id;select.value=id;drawDetail();guide.scrollIntoView({block:'start',behavior:'smooth'});};}
 const overview=mk('details','',r,'ts-read');overview.open=true;mk('summary','복합 신호 점검 · 가격 국면과 별개',overview);mk('p','아래는 직전 관측 방향의 단순 동시 충족 여부입니다. 확률·종합점수·매매 신호가 아닙니다.',overview,'ts-muted');
 const sc=tsScenario(d,reads,expired);for(const s of sc){const line=node('div','',overview,'display:flex;gap:8px;flex-wrap:wrap;justify-content:space-between;margin:6px 0');mk('span',s.name,line);mk('span',s.status==='자료 부족'?'자료 부족':s.status+' ('+s.n+'/'+s.total+')',line,'ts-muted');const p=mk('p',s.desc,overview,'ts-caption');}
 mk('p','조건이 상충하거나 일부만 일치하면 다른 지표를 함께 확인하세요. 주가와 GDP 괴리는 별도 차트에서 확인합니다.',overview,'ts-muted');
 const guide=section('지표 학습 · 의미와 현재 해석');guide.id='ts-guide';guide.classList.add('ts-learn');mk('div','INDICATOR GUIDE',guide,'ts-kicker');mk('h2','숫자보다 먼저, 의미를 확인하세요',guide,'ts-title');
 const select=mk('select','',guide);select.setAttribute('aria-label','경제지표 선택');for(const group of [...new Set(TS_GUIDE.map(i=>i.group))]){const opt=mk('optgroup','',select);opt.label=group;for(const i of TS_GUIDE.filter(i=>i.group===group)){const o=mk('option',i.name,opt);o.value=i.id;}}select.value=selected;
 detail=mk('div','',guide);select.onchange=()=>{selected=select.value;drawDetail()};
 function drawDetail(){detail.replaceChildren();const i=TS_GUIDE.find(x=>x.id===selected);const v=reads[selected];mk('div','',detail,'ts-divider');const top=mk('div','',detail,'ts-grid');const l=mk('div','',top,'ts-tile');mk('div',i.name+' · '+i.freq+'별',l,'ts-muted');mk('div',v.valid?TS_FMT(v.value)+' '+i.unit:'판정 보류',l,'ts-metric');mk('p',tsDirection(v)+(TS_NUM(v.delta)?' · '+(v.delta>0?'+':'')+TS_FMT(v.delta)+' '+tsDeltaUnit(i):''),l,'ts-muted');mk('p','관측 '+(v.date||'—')+' / 직전 '+(v.prev||'—'),l,'ts-caption');if(!v.valid&&TS_NUM(v.value))mk('p','마지막 보관값 '+TS_FMT(v.value)+' '+i.unit+' (현재 판단 제외)',l,'ts-warning');
 const h=mk('div','',top,'ts-tile');mk('div','최근 관측 추세 · 최대 12개',h,'ts-muted');const rows=v.history.filter(a=>Array.isArray(a)&&typeof a[0]==='string'&&TS_NUM(a[1])).slice(-12);if(rows.length<2)mk('p','차트 자료 부족',h,'ts-muted');else{const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 300 100');svg.classList.add('ts-spark');svg.setAttribute('role','img');svg.setAttribute('aria-label',i.name+' 최근 관측 추세');h.append(svg);const vals=rows.map(a=>a[1]/(i.scale||1)),lo=Math.min(...vals),hi=Math.max(...vals);const xy=rows.map((a,j)=>`${8+j*284/(rows.length-1)},${hi===lo?50:10+(hi-vals[j])*78/(hi-lo)}`).join(' ');const p=document.createElementNS(svg.namespaceURI,'polyline');p.setAttribute('points',xy);p.setAttribute('fill','none');p.setAttribute('stroke','#60a5fa');p.setAttribute('stroke-width','3');svg.append(p);mk('div',rows[0][0]+' · '+TS_FMT(vals[0])+' → '+rows.at(-1)[0]+' · '+TS_FMT(vals.at(-1))+' '+i.unit,h,'ts-caption');if(!v.valid)mk('div','과거 자료 · 현재 판단 제외',h,'ts-warning');}
 const interpretation=mk('div','',detail,'ts-read');mk('strong','현재 수치 해석',interpretation);mk('p',tsCurrent(i,v),interpretation);
 mk('h4','무슨 뜻인가요?',detail);mk('p',i.meaning,detail);const pair=mk('div','',detail,'ts-grid');for(const [title,text] of [['↑ 상승하면',i.up],['↓ 하락하면',i.down]]){const b=mk('div','',pair,'ts-tile');mk('strong',title,b);mk('p',text,b);}
 for(const [title,text] of [['사이클에는 어떤 영향을 주나요?',i.cycle],['함께 볼 지표',i.check],['주의할 점',i.caution],['숫자로 읽는 예시 (가상)',i.example]]){const e=mk('details','',detail);if(title.startsWith('사이클')||title.startsWith('주의'))e.open=true;mk('summary',title,e);mk('p',text,e);}
 const a=mk('a','원자료 · FRED '+i.id,detail);a.href=i.source;a.target='_blank';a.rel='noopener noreferrer';
 }
 drawDetail();
 const nav=section('장기 차트 바로가기');nav.classList.add('ts-learn');mk('p','차트별 읽는 방법도 함께 표시합니다. 기간 변경은 모든 장기 차트에 적용됩니다.',nav,'ts-muted');const links=node('div','',nav,'display:flex;gap:7px;flex-wrap:wrap');for(const [id,label] of [['01','미국 계절'],['02','한국 계절'],['03','GDP·주가·M2'],['04','성장 괴리'],['05','유동성'],['06','성장·물가'],['07','금리·신용'],['08','고용·생산성'],['09','자산 순환']]){const b=mk('button',label,links,'ts-chip');b.type='button';b.onclick=()=>document.getElementById('ts-chart-'+id)?.scrollIntoView({block:'start',behavior:'smooth'});}
}
const TS_CHART_GUIDES={
 '01':['계절 배경은 가격·MA200·낙폭·수익률에 따른 실험 분류입니다.','가격이 MA200 위인지, 고점 대비 얼마나 하락했는지 확인하세요. 계절은 확정 예측이 아닙니다.'],
 '02':['한국 주가지수 가격 기반 판정입니다.','미국 거시지표를 한국 경제지표로 해석하지 마세요. 한국 GDP·M2는 미연동입니다.'],
 '03':['같은 시작 분기=100으로 맞춘 성장 배율 비교입니다.','주가가 GDP보다 빨리 오르면 성장 기대 및 과열 가능성을 관찰하되 적정가치라고 단정하지 않습니다. M2는 주식 순유입이 아닙니다.'],
 '04':['0보다 높으면 시작점 대비 주가의 상대 성장배율이 GDP보다 큽니다.','시작 기간에 따라 값이 달라집니다. 버블 크기나 주가 하락 시점을 뜻하지 않습니다.'],
 '05':['M2는 민간 통화량, 연준 총자산은 중앙은행 대차대조표입니다.','둘 다 늘어도 위기 대응일 수 있습니다. 신용여건 및 금리와 함께 보세요.'],
 '06':['전년동기 대비 변화율로 경제 성장과 물가·통화 증가를 비교합니다.','증가율이 낮아져도 값 자체가 줄었다는 뜻은 아닙니다. GDP와 고용이 견조한지 확인하세요.'],
 '07':['금리·금리차·신용 지수는 서로 다른 신호입니다.','금리차 0 미만은 역전, 신용 지수 양수는 긴축 방향입니다. 금리 인하도 침체 대응일 수 있습니다.'],
 '08':['고용은 수요 기반, 생산성은 시간당 산출량, 실업률은 노동시장 위험입니다.','기술혁명 효과를 생산성 하나로 단정하지 마세요. 실질 GDP와 함께 확인합니다.'],
 '09':['자산별 첫 공통일=100으로 상대 성과를 비교합니다.','높은 선은 선택 기간 수익률 우위이며 실제 자금 순유입은 아닙니다. 금·원자재·기술주의 강세를 계절 가설과 비교하세요.']
};

/* Dependency-free SVG charts. Values come only from the collector's JSON. */
function renderCycleCharts(root,d,node,section,expired){
  const colors=['#60a5fa','#4ade80','#fbbf24','#c084fc','#fb7185','#22d3ee'];
  const seasons={winter:['겨울','#60a5fa'],spring:['봄','#4ade80'],summer:['여름','#fbbf24'],autumn:['가을','#fb923c'],unknown:['보류','#94a3b8']};
  const num=x=>typeof x==='number'&&Number.isFinite(x);
  const f=x=>num(x)?x.toLocaleString('ko-KR',{maximumFractionDigits:2}):'—';
  const asOf=Date.parse(d.as_of);if(!Number.isFinite(asOf))return;const macro=d.macro_us||{};
  const chartRoot=section('시장 사이클 PRO · 시계열 분석');if(d.version!=='cycle-pro-v2')node('p','이전 버전 데이터입니다. Daily TrendStock Refresh를 먼저 실행해 주세요.',chartRoot,'color:#fbbf24;font-size:13px');
  node('p','실제 수집된 관측값만 표시합니다. 기간을 선택하고 그래프 위를 움직이거나 슬라이더로 날짜별 값을 확인하세요.',chartRoot,'font-size:12px;color:var(--text-dim);line-height:1.6');
  const toolbar=node('div','',chartRoot,'display:flex;gap:8px;flex-wrap:wrap;margin:12px 0;align-items:center');
  node('span','기간',toolbar,'font-size:12px');const sel=node('select','',toolbar,'background:var(--card);color:var(--text);border:1px solid var(--border);padding:8px;border-radius:6px');
  for(const y of [1,3,5,10]){const o=node('option',y+'년',sel);o.value=y;}sel.value='10';
  node('span',expired?'갱신 필요 · 과거 관측값':'관측기간 기준 · 최신 발표 지연 가능',toolbar,'font-size:12px;color:var(--text-dim)');
  const body=node('div','',chartRoot);
  function draw(){
    body.replaceChildren();const years=Number(sel.value);const cutoff=new Date(asOf);cutoff.setUTCFullYear(cutoff.getUTCFullYear()-years);const minDate=cutoff.toISOString().slice(0,10);
    const within=rows=>(rows||[]).filter(r=>r[0]>=minDate&&num(r[1]));
    const pane=(title,description)=>{const p=node('div','',body,'border-top:1px solid var(--border);padding:16px 0');node('h4',title,p,'font-size:15px;margin:0 0 6px');node('p',description,p,'font-size:12px;color:var(--text-dim);line-height:1.55;margin:0 0 10px');const id=title.slice(0,2);p.id='ts-chart-'+id;p.style.scrollMarginTop='100px';const tip=TS_CHART_GUIDES[id];if(tip){const info=node('details','',p);info.className='ts-chart-tip';info.open=true;node('summary','이 차트는 어떻게 읽나요?',info);for(const t of tip)node('p',t,info);}return p;};
    const line=(name,rows,color,maxGap=50)=>({name,rows:within(rows),color,maxGap});
    function graph(p,series,unit,phaseRows=[],zero=false){
      const valid=series.filter(s=>s.rows.length);const values=valid.flatMap(s=>s.rows.map(r=>r[1]));
      if(!values.length){node('p','자료 미수집 · Daily TrendStock Refresh 실행 후 확인하세요.',p,'padding:16px;border:1px dashed var(--border);color:var(--text-dim);font-size:13px');return;}
      const dates=[...new Set(valid.flatMap(s=>s.rows.map(r=>r[0])))].sort();
      const a=Date.parse(dates[0]),b=Date.parse(dates[dates.length-1]);let lo=Math.min(...values),hi=Math.max(...values);if(zero){lo=Math.min(lo,0);hi=Math.max(hi,0);}
      let pad=(hi-lo)*.09||Math.max(Math.abs(lo)*.05,1);lo-=pad;hi+=pad;
      const wrap=node('div','',p,'overflow-x:auto');const ns='http://www.w3.org/2000/svg';const W=860,H=254,L=78,R=18,T=16,B=32;
      const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.setAttribute('role','img');svg.setAttribute('aria-label',`${unit} 시계열 차트`);svg.style.cssText='display:block;width:100%;min-width:480px;height:auto;touch-action:pan-y';wrap.appendChild(svg);
      function el(tag,attrs,txt){const e=document.createElementNS(ns,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));if(txt!==undefined)e.textContent=txt;svg.appendChild(e);return e;}
      const X=t=>L+(b===a?.5:(Date.parse(t)-a)/(b-a))*(W-L-R);const Y=v=>T+(hi-v)/(hi-lo)*(H-T-B);
      for(let i=0;i<phaseRows.length;i++){
        const r=phaseRows[i];if(r.date<dates[0]||r.date>dates[dates.length-1])continue;const prev=phaseRows[i-1];const start=prev&&prev.date>=dates[0]?Math.max(L,(X(prev.date)+X(r.date))/2):L;const next=phaseRows[i+1];const end=next?Math.min(W-R,(X(r.date)+X(next.date))/2):W-R;const c=seasons[r.phase]||seasons.unknown; if(end>start)el('rect',{x:start,y:T,width:end-start,height:H-T-B,fill:c[1],opacity:.12});
      }
      for(let i=0;i<=4;i++){const v=lo+(hi-lo)*i/4,y=Y(v);el('line',{x1:L,x2:W-R,y1:y,y2:y,stroke:'#64748b','stroke-opacity':.25});el('text',{x:L-8,y:y+4,'text-anchor':'end',fill:'#a6b0c2','font-size':11},f(v));}
      if(lo<0&&hi>0)el('line',{x1:L,x2:W-R,y1:Y(0),y2:Y(0),stroke:'#94a3b8','stroke-dasharray':'5 4'});
      for(let i=0;i<=4;i++){const t=new Date(a+(b-a)*i/4).toISOString().slice(0,10);el('text',{x:L+(W-L-R)*i/4,y:H-8,fill:'#a6b0c2','font-size':11,'text-anchor':i===0?'start':i===4?'end':'middle'},t.slice(0,7));}
      for(const s of valid){let path='',prior=null;for(const [dt,v] of s.rows){path+=(prior!==null&&(Date.parse(dt)-prior)/86400000<=s.maxGap?' L':' M')+X(dt).toFixed(2)+' '+Y(v).toFixed(2);prior=Date.parse(dt);}el('path',{d:path,fill:'none',stroke:s.color,'stroke-width':2.4,'stroke-linejoin':'round','stroke-linecap':'round'});if(s.rows.length===1)el('circle',{cx:X(s.rows[0][0]),cy:Y(s.rows[0][1]),r:4,fill:s.color});}
      const cross=el('line',{x1:W-R,x2:W-R,y1:T,y2:H-B,stroke:'#e2e8f0','stroke-dasharray':'3 4','stroke-opacity':.6});
      const legend=node('div','',p,'display:flex;flex-wrap:wrap;gap:12px;margin:8px 0;font-size:12px');for(const s of series){node('span',(s.rows.length?'● ':'○ ')+s.name,legend,`color:${s.rows.length?s.color:'#94a3b8'}`);}
      const slider=node('input','',p,'width:100%;accent-color:#60a5fa');slider.type='range';slider.min='0';slider.max=String(dates.length-1);slider.value=slider.max;slider.setAttribute('aria-label','차트 관측일 선택');
      const info=node('div','',p,'font-size:12px;line-height:1.7;color:var(--text);background:rgba(100,116,139,.12);border-radius:6px;padding:8px');
      function show(i){const dt=dates[i];slider.value=String(i);cross.setAttribute('x1',X(dt));cross.setAttribute('x2',X(dt));const pr=phaseRows.find(r=>r.date===dt);info.textContent=dt+(pr?' · '+(seasons[pr.phase]||seasons.unknown)[0]:'')+'  |  '+series.map(s=>{const found=s.rows.find(r=>r[0]===dt);return s.name+' '+(found?f(found[1])+' '+unit:'—');}).join('  ·  ');}
      slider.oninput=()=>show(Number(slider.value));svg.addEventListener('pointermove',e=>{const rect=svg.getBoundingClientRect();const xx=(e.clientX-rect.left)/rect.width*W;let best=0;for(let i=1;i<dates.length;i++)if(Math.abs(X(dates[i])-xx)<Math.abs(X(dates[best])-xx))best=i;show(best);});show(dates.length-1);
    }
    const us=d.markets?.US;const kr=d.markets?.KR;
    for(const [m,title] of [[us,'01 · S&P 500 시장의 사계절'],[kr,'02 · KOSPI 시장의 사계절']]){
      if(!m)continue;const h=(m.history||[]).filter(r=>r.date>=minDate);const p=pane(title,`월별 마지막 관측 종가 / 200거래일 이동평균. 배경색은 해당 월 관측일의 가격 기반 판정. ${m.source||''} · 마지막 거래일 ${m.metrics?.date||'—'}`);
      graph(p,[line('지수',h.map(r=>[r.date,r.close]),colors[0]),line('MA200',h.map(r=>[r.date,r.ma200]),colors[1])],'pt',h);
      const l=node('div','',p,'display:flex;flex-wrap:wrap;gap:12px;font-size:12px;margin-top:8px');for(const [label,c] of Object.values(seasons))node('span','■ '+label,l,`color:${c}`);
      graph(p,[line('고점 대비 낙폭',h.map(r=>[r.date,r.dd]),colors[4])],'%',[],true);
    }
    const comp=(d.comparison_us||[]).filter(r=>r.date>=minDate);
    const p=pane('03 · 주가 vs 명목 GDP vs M2','동일 완료 분기의 공통 관측값을 선택 기간 첫 분기=100으로 변환. S&P 500 분기 말 종가, 명목 GDP(연율), M2 3개월 평균. GDP 발표 시차·수정 존재.');
    const base=comp[0];const reb=(k)=>base?comp.map(r=>[r.date,r[k]/base[k]*100]):[];
    graph(p,[line('S&P 500',reb('price'),colors[0],110),line('명목 GDP',reb('gdp'),colors[1],110),line('M2',reb('m2'),colors[2],110)],'지수');
    const gap=base?comp.map(r=>[r.date,((r.price/base.price)/(r.gdp/base.gdp)-1)*100]):[];
    const q=pane('04 · GDP 대비 주가 상대 성장 괴리','선택한 시작 분기 대비 주가지수 성장률과 명목 GDP 성장의 상대 비율. 0은 시작점이며, 양수는 주가가 상대적으로 더 증가했음을 의미. 적정가치·버블 확정 지표가 아닙니다.');graph(q,[line('주가/GDP 상대 성장 괴리',gap,colors[3],110)],'%',[],true);
    const hist=(id,k='level_history')=>macro[id]?.[k]||[];
    const gline=(id,name,color,k='level_history',scale=1)=>line(name,hist(id,k).map(r=>[r[0],r[1]/scale]),color,macro[id]?.frequency==='quarterly'?110:50);
    const m=pane('05 · 유동성과 통화량','M2는 광의통화, 연준 자산은 중앙은행 대차대조표 규모로 서로 다른 지표입니다. 월별 마지막 관측값, 단위 환산: 조 달러.');graph(m,[gline('M2SL','M2',colors[0],'level_history',1000),gline('WALCL','연준 총자산',colors[2],'level_history',1000000)],'조 달러');
    const z=pane('06 · 성장률과 인플레이션','전년동기 대비 증가율. 관측기간 기준으로 표시하며, 각 지표의 마지막 관측일은 아래 표에서 확인할 수 있습니다.');graph(z,[gline('M2SL','M2 증가율',colors[0],'yoy_history'),gline('GDPC1','실질 GDP 성장률',colors[1],'yoy_history'),gline('CPIAUCSL','CPI 상승률',colors[4],'yoy_history')],'%',[],true);
    const t=pane('07 · 금리와 신용 위험','연방기금 실효금리와 장단기 금리차(10년-3개월). 신용여건 지수는 단위가 달라 아래 별도 차트에서 확인.');graph(t,[gline('FEDFUNDS','연방기금 금리',colors[0]),gline('T10Y3M','장단기 금리차',colors[2])],'% / %p',[],true);graph(t,[gline('NFCICREDIT','시카고 연은 신용여건 (0=장기 평균)',colors[4])],'지수',[],true);
    const e=pane('08 · 생산성과 노동시장','대화록의 생산성·노동력 가설을 관찰하기 위한 보조지표. 비농업 고용 증가율은 취업자 전체 또는 노동 가능 인구와 다릅니다.');graph(e,[gline('PAYEMS','비농업 고용 증가율',colors[0],'yoy_history'),gline('OPHNFB','노동생산성 증가율',colors[1],'yoy_history')],'%',[],true);graph(e,[gline('UNRATE','실업률',colors[4])],'%');
    const a=pane('09 · 자산 순환','조정종가 기반 ETF 비교. 공통 월의 동일 거래일 값만 사용, 첫 공통 관측값=100. 원자재 ETF는 선물 자체와 다름.');
    const assets=(d.assets||[]).filter(x=>x.source?.startsWith('Yahoo')&&within(x.history).length);
    const maps=assets.map(x=>new Map(within(x.history)));const common=maps.length?Array.from(maps[0].keys()).filter(k=>maps.every(map=>map.has(k))).sort():[];
    node('p','자료 없음 또는 Yahoo 수집 실패: '+((d.assets||[]).filter(x=>!assets.includes(x)).map(x=>x.symbol).join(', ')||'없음'),a,'font-size:12px;color:var(--text-dim)');
    graph(a,assets.map((x,i)=>line(x.symbol+' '+x.name,common.map(k=>[k,maps[i].get(k)/maps[i].get(common[0])*100]),colors[i%colors.length])),'지수');
  }
  sel.onchange=draw;draw();
}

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
    const r=await fetch('data/market_cycle.json',{cache:'no-store'});if(!r.ok) throw Error('HTTP '+r.status);
    const d=await r.json(); root.replaceChildren();
    const age=(Date.now()-Date.parse(d.generated_at))/86400000;
    const expired=!Number.isFinite(age)||age>7||age< -1;
    node('p',`실험 규칙 · ${d.as_of} 기준 · ${d.offline?'오프라인 데이터':'외부 데이터 수집 시도'}${expired?' · 갱신 필요':''}`,root,'color:var(--text-dim);font-size:12px');
    node('p',d.note,root,'font-size:12px;color:var(--text-dim);margin-top:8px');
    const refresh=node('button','사이클 데이터 다시 불러오기',root,'margin-top:10px;padding:7px 10px;border:1px solid var(--border);background:var(--card);color:var(--text);border-radius:6px;cursor:pointer');refresh.onclick=loadMarketCycle;
    renderLearning(root,d,node,section,expired);
    for(const [k,m] of Object.entries(d.markets)){
      const c=section(k==='US'?'미국 · S&P 500':'한국 · KOSPI');const x=m.metrics;
      const stale=!tsFresh(x,7,expired,d.offline);
      node('h2',stale?'판정 보류 · 데이터 갱신 필요':m.label,c,'font-size:23px;margin-bottom:6px');
      node('p',stale?'오래된 데이터는 현재 국면 판단에 사용하지 않습니다.':m.reason,c,'font-size:13px');
      table(c,['지표','값'],[['고점 대비 낙폭 (수집기간)',val(x.dd)],['52주 고점 대비 낙폭',val(x.dd252)],['200일 평균 대비',val(x.ma200_gap)],['3개월 / 6개월 / 12개월',`${val(x.r63)} / ${val(x.r126)} / ${val(x.r252)}`],['자료 시작일',x.start],['마지막 거래일',x.date],['거래일 수',x.n]]);
      node('p',`${m.source} · ${stale?'갱신 필요':m.watch}`,c,'font-size:12px;color:var(--text-dim);margin-top:10px');
    }
    renderCycleCharts(root,d,node,section,expired);
    const a=section('자산 순환 · 미국 ETF');
    table(a,['자산','3개월','6개월','12개월','SPY 대비 3개월','거래일','상태'],d.assets.map(x=>[`${x.symbol} ${x.name}`,val(x.metrics.r63),val(x.metrics.r126),val(x.metrics.r252),!tsFresh(x.metrics,7,expired,d.offline)?'—':val(x.relative63_pp,' %p'),x.metrics.date,(!tsFresh(x.metrics,7,expired,d.offline))?'갱신 필요':x.source]));
    node('p','상대수익률은 동일 거래일의 조정종가 기준 차이(%p). ETF는 원자재 선물 자체와 다릅니다.',a,'font-size:12px;color:var(--text-dim);margin-top:8px');
    const m=section('미국 거시경제 · FRED');
    table(m,['지표','관측값','전년동기 증가율','관측일','상태'],Object.values(d.macro_us).map(x=>[x.label,x.level===undefined?val(x.value):val(x.level,' '+(x.unit||'')),val(x.yoy),x.date,(!tsFresh(x,TS_GUIDE.find(i=>i.id===Object.keys(d.macro_us).find(k=>d.macro_us[k]===x))?.maxage||75,expired,d.offline))?'자료 부족/경과':'수집됨']));
    const refs=node('div','',m,'display:flex;flex-wrap:wrap;gap:10px;margin-top:10px');for(const [id,x] of Object.entries(d.macro_us)){const link=node('a',id,refs,'color:#60a5fa;font-size:12px');link.href='https://fred.stlouisfed.org/series/'+encodeURIComponent(id);link.target='_blank';link.rel='noopener noreferrer';}
    node('p','신용 위험: '+(expired?'갱신 필요':d.credit_risk_us),m,'font-size:13px;margin-top:8px');
    node('p','GDP·실업률은 발표 지연과 수정 가능. 한국 거시 데이터 미연동. 가격 국면과 거시 위험은 독립 표시. AI에 유효한 최신 관측값만 참고로 전달합니다.',m,'font-size:12px;color:var(--text-dim)');
    const h=section('판정 규칙 · 검증 전');
    table(h,['우선순위','규칙'],[['1 겨울','고점 -20% 이하, MA200 하회, 3개월 음수'],['2 봄','고점 -10% 이하, 63일 저점 +10% 이상, 3개월 양수'],['3 가을','고점 -5% 이내, 12개월 +20% 이상, MA200 +10% 이상'],['4 여름','MA200 상회, 3개월 양수'],['보류','혼합 신호, 253거래일 미만 또는 오래된 데이터']]);
    node('p','기존 뉴스 탭 AI 계절 판단과 별도이며 추천 점수에 자동 적용하지 않습니다. 논문에서 검증된 숫자가 아닌 실험용 초기 기준입니다.',h,'font-size:12px;color:var(--text-dim);margin-top:8px');
  }catch(e){root.replaceChildren();node('p','사이클 데이터 불러오기 실패. 데이터 갱신 후 다시 접속하세요. '+e.message,root);renderLearning(root,{macro_us:{},markets:{},offline:true},node,section,true);}
}
