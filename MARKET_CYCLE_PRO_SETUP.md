# TrendStock Market Cycle PRO + OpenAI 통합 업데이트
대상: https://github.com/AgQen/trendstock-v2-Pro (main). 이전 OpenAI 패치는 따로 적용할 필요 없습니다. 기존 DB, analysis.json, market_cycle.json은 이 패치에 포함하지 않았습니다. 새 데이터는 수집 후 생성됩니다.

## 적용 (Windows PowerShell)
1. 기존 앱 폴더(install.bat가 있는 폴더)의 탐색기 주소창에 powershell 입력.
2. `git status` / `git remote -v` 확인. 변경 중인 작업이 있으면 먼저 보관하고 진행하지 마세요. 연결 대상은 AgQen/trendstock-v2-Pro여야 합니다.
3. `git pull --ff-only origin main`.
4. ZIP을 별도 위치에 풀고, 최상위의 폴더(.github 포함)와 파일들을 기존 앱 폴더에 복사하여 같은 이름 파일만 교체.
5. `git add .` / `git status`로 변경 파일 확인. data.db, docs/data/analysis.json, docs/data/market_cycle.json, .env 및 API 키가 변경 목록에 있으면 커밋 전 확인.
6. `git commit -m "Add OpenAI and macro market cycle charts"` / `git push origin main`.
7. GitHub Actions → Refresh Market Cycle Only → Run workflow(main). OpenAI 키 없이 차트만 수집하고 JSON을 저장. 이어지는 Deploy TrendStock Pages 성공 확인.
8. Pages 접속: https://agqen.github.io/trendstock-v2-Pro/ (실제 활성화 여부는 Settings → Pages에서 확인). 시장 사이클 메뉴에서 기간 1/3/5/10년 선택. Ctrl+Shift+R로 갱신.
9. GPT 연동: https://platform.openai.com/api-keys 에서 키 생성, 결제 설정 확인 후 https://github.com/AgQen/trendstock-v2-Pro/settings/secrets/actions 에서 Repository secret `OPENAI_API_KEY` 등록. API 비용 별도. 기존 키는 평문 저장 금지.
10. Actions → Daily TrendStock Refresh → Run workflow. 데이터, AI 로그 및 후속 배포 성공 확인. 매일 KST 06:50 예약 유지. Weekly Prompt Tuning은 수동.

## 차트 정의
- 미국 S&P 500 / KOSPI 월별 종가, MA200(거래일), 수집 시작 이후 고점 대비 낙폭, 가격 기반 실험 사계절 배경. 10년 요청, 초기 253거래일 자료 부족은 보류. 역사적 월말 판정에 이후 주가를 쓰지 않으나 GDP 등 수정치 차트는 실시간 백테스트용 아님.
- 미국 주가·명목 GDP·M2 비교: 공통 완료 분기만 사용. 주가 분기 말 종가, 명목 GDP 연율, M2 월별 3개 평균. 선택 구간 첫 분기=100. 괴리 = (주가/기준 주가)/(GDP/기준 GDP)-1. 시가총액/GDP 비율이나 적정가치 아님.
- M2SL(십억 달러), WALCL(백만 달러), 두 값은 조 달러로 환산해 비교. M2와 연준 자산은 서로 다른 개념. GDPC1, CPIAUCSL, PAYEMS, OPHNFB는 전년동기 동일 관측기간 기준 변화율. FEDFUNDS 실효금리, T10Y3M 장단기 금리차, UNRATE 실업률, NFCICREDIT 시카고 연은 신용여건 지수(0=장기 평균). ICE 하이일드 스프레드 재배포 제한으로 대체. 지표 원 출처 링크는 화면 제공.
- SPY/GLD/DBC/XLE/XLK/BIL ETF: 공통 월별 동일 거래일 조정종가, 기준=100. 자금 순유입량이 아님. 기존 3·6·12개월 성과표 유지.
- 수집 실패 또는 경과 자료: 결측/갱신 필요/판정 보류. 새로 생성된 JSON에는 합성 예시값을 쓰지 않음. 기존 가격 기반 판정 수식은 유지, AI는 최신 유효 관측 자료를 참고하되 판정 불일치 및 불확실성 표기 지시. 과거 추천/DB 무변경.

## 검증 / 주의
Python 단위 테스트 18개, JS 문법 검사, 합성 자료 브라우저 렌더링 13개 차트 및 기간 선택/슬라이더 테스트. 실제 인터넷 데이터 수집, OpenAI 유료 호출, 사용자 계정 GitHub Actions 실행 및 배포는 미검증. 공개 저장소/Pages에 저장되는 시장 데이터는 각 공급자의 재배포 권한을 확인해야 합니다. 권한이 없다면 공개 배포 대신 허용되는 환경에서 로컬로 사용하세요. 공개 GitHub에 비밀키/개인 데이터 업로드 금지. 이 업데이트는 백테스트나 자동 매매 기능을 추가하지 않습니다. 미국 거시 지표 중심입니다.
