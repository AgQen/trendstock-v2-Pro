# TrendStock PRO — 경제지표 해설 통합 업데이트
대상: https://github.com/AgQen/trendstock-v2-Pro (main)

## 변경 범위
- OpenAI 전환 + Market Cycle PRO 13개 장기 차트 + 지표 11개 학습 가이드 및 현재 수치 해석을 한 패치에 포함합니다. 이전 두 패치는 별도 적용하지 않아도 됩니다.
- 기존 V1 독립 설치본의 `docs/index.html`에서 `market_cycle.js`를 불러오는 구조를 그대로 사용합니다. 기존 코드에 해당 파일 참조가 있는지 확인하세요.
- DB, 분석 JSON, 시장 사이클 JSON, 비밀키, 가상 데이터는 포함하지 않습니다. 기존 추천 점수와 시장 판정 규칙은 바꾸지 않습니다.
- 현재 해석은 수집값 및 직전 관측 차이 기반의 규칙으로 생성되며 GPT API 없이 표시됩니다. 복합 신호는 조건별 비교일 뿐 확률/예측/매매 권고가 아닙니다.

## 1. PC에서 적용 (PowerShell)
기존 TrendStock 폴더의 탐색기 주소창에서 powershell 입력. 아래를 한 줄씩 실행합니다.

```powershell
git status --short
git remote -v
```
변경 파일이 있으면 먼저 백업하고 진행하지 마세요. 연결 주소가 https://github.com/AgQen/trendstock-v2-Pro.git 인지 확인하세요.

```powershell
git pull --ff-only origin main
```

ZIP을 별도 폴더에 풀고 `.github`, `collectors`, `docs`, `llm`, `tests` 폴더 및 최상위 파일을 기존 앱 폴더로 복사해 동명 파일만 교체합니다. 폴더 자체를 삭제하지 마세요. `data.db`와 `docs/data`를 보존합니다. 이미 직접 수정한 코드가 있다면 덮어쓰기 전 비교하세요.

```powershell
git status --short
```

아래 파일만 스테이징합니다. API 키나 DB가 스테이징되지 않도록 확인하세요.

```powershell
git add -- .github/workflows/daily-refresh.yml .github/workflows/deploy-pages.yml .github/workflows/refresh-cycle.yml .github/workflows/weekly-tune.yml GITHUB_SETUP.md INSTALL_GUIDE_KO.md MARKET_CYCLE_PRO_SETUP.md OPENAI_SETUP.md README.md collectors/cycle_history.py collectors/market_cycle.py collectors/token_logger.py docs/COSTS.md docs/market_cycle.js docs/sw.js llm/cycle_context.py llm/openai_client.py llm/optimize.py llm/prompt.py llm/run.py llm/tune.py refresh_local.bat requirements.txt tests/test_cycle_pro.py tests/test_openai_client.py
git status
git commit -m "Add macro learning dashboard"
git push origin main
```

## 2. 웹 배포와 데이터 수집
1. [GitHub Actions](https://github.com/AgQen/trendstock-v2-Pro/actions) → **Refresh Market Cycle Only** → Run workflow → main → Run workflow. 키 없이 실행합니다.
2. 실행 로그에서 실제 수집 오류가 없는지 확인합니다. 후속 Deploy TrendStock Pages 완료를 확인합니다. 자동 배포가 실행되지 않으면 수동 실행합니다.
3. [앱 접속](https://agqen.github.io/trendstock-v2-Pro/) 후 Ctrl+Shift+R. 사이드 메뉴 → 시장 사이클 · 실험. 핵심 지표 카드 → 설명, 지표 드롭다운 → 11개 지표 선택. 장기 차트 바로가기 → 기간 변경/슬라이더.
4. 오래된 자료/미수집은 판정 보류로 표시합니다. 새 분석 날짜와 각 관측일을 함께 확인하세요.

## 3. OpenAI 연결 (아직 등록하지 않은 경우)
- https://platform.openai.com/api-keys 에서 프로젝트 키를 발급합니다. API 결제는 ChatGPT 구독과 별도입니다.
- https://github.com/AgQen/trendstock-v2-Pro/settings/secrets/actions → New repository secret → Name `OPENAI_API_KEY`, Secret 실제 발급 키. 키를 코드나 채팅에 넣지 마세요.
- Actions → Daily TrendStock Refresh → Run workflow. AI 분석 세부 로그, DB/JSON 커밋 및 후속 Pages 배포를 확인하세요. 매일 한국시간 06:50 일정은 유지됩니다. 주간 프롬프트 튜닝은 수동입니다.

## 검토 / 제한사항
- Python 18개 단위 테스트 및 JS 문법 검사, 기존 앱 HTML과 합성 데이터 브라우저 렌더링에서 13개 장기 차트/미니 차트/11개 지표 선택/모바일 390px/기간 변경/오류·결측·경과 자료 처리 확인.
- 실제 인터넷 수집, 실제 API 호출 및 사용자의 GitHub 배포는 미검증입니다. 가상 자료는 패치에 포함하지 않습니다. 경제지표는 미국 중심이며 실시간 백테스트나 투자 적중률 검증은 아닙니다.
- 공개 저장소에 시장 데이터를 저장하기 전 공급자의 재배포 권리를 확인하세요. 공개해도 되는 자료만 사용하세요.
