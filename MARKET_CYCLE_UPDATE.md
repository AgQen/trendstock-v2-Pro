> 독립 설치용 패키지에는 이 패치가 이미 적용되어 있습니다. 아래 적용 및 기존 사이트 반영 절차는 참고용입니다. 신규 설치는 README.md와 GITHUB_SETUP.md를 이용하세요.

# TrendStock — Market Cycle v1 업데이트

## 적용 범위
- 기존 app 폴더의 상대경로와 동일한 파일만 포함한 업데이트 패치입니다. 전체 앱이나 DB가 아닙니다.
- 기존 SQLite, analysis.json, 추천·히스토리·LLM 프롬프트는 변경하지 않습니다.
- 시장 사이클 메뉴, 독립 데이터 수집기, JSON, 일일 GitHub Actions/PowerShell 갱신 연결 및 테스트를 추가합니다.
- 논문은 설계의 근거이며 수치 기준을 검증한 것은 아닙니다. 실거래, 자동주문, 과거 성과 검증, 한국 거시지표, CAPE 및 기업 CAPEX/FCF 결합은 미구현입니다.

## 적용 방법 (Windows PowerShell)
1. 원래 Git 저장소 app 폴더를 백업하거나 새 브랜치를 만듭니다. 기존 Git 작업을 커밋하거나 보관합니다. 원본 zip의 .git을 덮어쓰지 마세요.
2. 이 패치 ZIP을 풀어 파일들을 기존 app 폴더에 복사합니다. 기존 index.html, sw.js, daily-refresh.yml, refresh.ps1이 변경됩니다. 그 이후 수정된 파일이 있으면 직접 병합합니다. ZIP에 .git, 데이터베이스, API 키는 포함하지 않았습니다.
3. 기존 app 폴더에서 아래를 실행합니다.

```powershell
python -m pip install -r requirements.txt
python -m unittest discover -s tests -v
python -m collectors.market_cycle --offline
python -m collectors.market_cycle
python -m http.server 8000 --directory docs
```

브라우저 http://localhost:8000 에서 메뉴 > 시장 사이클 · 실험을 확인합니다. Ctrl+C로 서버를 종료합니다. 외부 수집은 Yahoo Finance/FRED 연결이 필요하며 공급자 오류 시 미수집 상태로 표시합니다. 기존 자료만 있는 offline은 현재 사이클을 판정할 수 없습니다. 수집 프로그램은 AI API 키를 요구하지 않습니다.

## 기존 사이트 반영
기존 GitHub Pages가 docs 디렉터리에서 서비스 중이라는 전제입니다. GitHub Actions 변경사항까지 검토한 후, 배포 브랜치에 커밋합니다. 새 브랜치를 만들었다면 기존 main에 병합한 뒤 워크플로를 실행하세요.

```powershell
git status
git add collectors/market_cycle.py tests/test_market_cycle.py docs/index.html docs/market_cycle.js docs/sw.js docs/data/market_cycle.json .github/workflows/daily-refresh.yml refresh.ps1 MARKET_CYCLE_UPDATE.md
git diff --cached --stat
git commit -m "Add experimental market cycle dashboard"
git push
```

GitHub Actions > Daily TrendStock Refresh > Run workflow. 기존 워크플로의 예약 시간은 유지됩니다. 기존 데이터 파이프라인이 먼저 실패하면 이후 단계 실행이 중단될 수 있습니다. 개별 수집기는 수동 실행 가능. 새 JSON과 소스가 배포 브랜치에 포함됐는지 확인합니다. 브라우저 새로고침 후 메뉴를 확인합니다. 기존 분석의 현재 계절과 실험 규칙의 결과는 별개입니다.

## 데이터 및 판정
- Yahoo Finance: ^GSPC, ^KS11, SPY, GLD, DBC, XLE, XLK, BIL; 10년 일봉 요청, 지수는 종가, ETF는 조정종가. UTC 기준 당일 바 제외(장 마감 후에도 보수적으로 다음 날 반영). 최소 253거래일, 최종 관측 7일 초과 경과 시 판정 보류. 고점은 확보된 기간 내 최고치로 전 기간 최고치가 아님.
- FRED: GDPC1(전년동기 증가율), UNRATE, T10Y3M, BAMLH0A0HYM2. 최신 수정치로, 소급 검증에 직접 사용하면 안 됨. 미국 거시지표만 별도로 표시. 하이일드 스프레드 5%p 기준은 실험용.
- 분류 우선순위: 겨울(고점 -20% 이하, MA200 하회, 3개월 음수) → 봄(고점 -10% 이하, 63일 저점 대비 +10% 이상, 3개월 양수) → 가을(고점 -5% 이내, 12개월 +20% 이상, MA200 대비 +10% 이상) → 여름(MA200 상회, 3개월 양수) → 보류.
- 상대수익률: ETF와 SPY의 동일 거래일 교집합 기준 63거래일 전 대비 수익률 차이. 조정종가를 확보한 경우에만 표시. 금/원자재/기술주 관찰 후보는 매매 추천이 아닙니다.

## 근거 문헌 및 후속 개발
1. Campbell & Shiller (2001), Valuation Ratios and the Long-Run Stock Market Outlook — https://www.nber.org/papers/w8221 — 장기 밸류에이션 분석, CAPE는 후속 구현.
2. Ritter (2005), Economic Growth and Equity Returns — https://papers.ssrn.com/sol3/papers.cfm?abstract_id=667507 — GDP와 주식 수익률을 동일시하지 않음.
3. Hamilton (1989), A New Approach to the Economic Analysis of Nonstationary Time Series and the Business Cycle — https://ideas.repec.org/a/ecm/emetrp/v57y1989i2p357-84.html — 국면 추정; Markov 전환 모형은 후속 구현.
4. Chauvet & Piger (2008), A Comparison of the Real-Time Performance of Business Cycle Dating Methods — https://ideas.repec.org/a/bes/jnlbes/v26y2008p42-49.html — 데이터 빈티지 기반 검증.
5. Baur & Lucey (2010), Is Gold a Hedge or a Safe Haven? — https://doi.org/10.1111/j.1540-6288.2010.00244.x — 금의 방어 특성은 상황 의존적.
6. Gorton & Rouwenhorst (2006), Facts and Fantasies about Commodity Futures — https://www.nber.org/papers/w10595 — 원자재 수익률의 경기 의존성.
7. Pástor & Veronesi (2009), Technological Revolutions and Stock Prices — https://www.aeaweb.org/articles?id=10.1257/aer.99.4.1451 — 기술 불확실성과 가격.
8. Greenwood et al. (2019), Bubbles for Fama — https://www.nber.org/papers/w23191 — 급등은 급락 위험과 관련, 즉시 숏 근거가 아님.
9. Moskowitz et al. (2012), Time Series Momentum — https://doi.org/10.1016/j.jfineco.2011.11.003 — 가격 모멘텀 관찰.

후속: ALFRED의 발표 당시 자료 및 한국 ECOS/KOSIS 수집 → 가격+거시 국면 모델 → 2000년 이후 롤링/워크포워드 검증(ETF 상장일 제약, 다음 거래일 체결, 비용, 배당, 환율, 생존편향) → 기존 추천 점수와 독립 비교 → 검증 이후 점수 연동. 현재 패치는 실제 수익률을 검증하지 않음.

## 테스트 및 보안
- 오프라인 원본 DB 읽기 및 JSON 생성, 8개 Python 단위 테스트, JS 문법 검사 수행. 외부 실시간 데이터 수집 및 실제 GitHub 배포는 미검증.
- 원본 압축의 Note.txt에 API 키 형태의 평문 값이 발견되었으므로 폐기/재발급하고 GitHub Secrets 또는 로컬 환경변수에서 관리하세요. 이 패치에는 해당 파일이나 값이 없습니다.
