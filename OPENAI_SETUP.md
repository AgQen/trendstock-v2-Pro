# OpenAI 전환 패치
기존 TrendStock Standalone V1 전용. DB, 기존 분석 JSON, 프롬프트, 웹 UI는 포함하지 않습니다.
1. 기존 앱 폴더 PowerShell에서 git status 후 변경사항이 없으면 git pull --ff-only origin main.
2. 이 ZIP을 install.bat가 있는 폴더에 압축 해제하여 같은 경로의 파일만 덮어쓰기. .github 포함.
3. git add . 후 git status 및 git diff --cached --stat 확인. DB, 비밀키, 분석 JSON이 포함되지 않아야 함.
4. git commit -m "Switch AI engine to OpenAI" 후 git push origin main.
5. https://platform.openai.com/api-keys 에서 키 발급, API billing 설정.
6. GitHub Settings → Secrets and variables → Actions → New repository secret. 이름 OPENAI_API_KEY, 값 실제 키. 키를 파일이나 채팅에 넣지 말 것.
7. Actions → Daily TrendStock Refresh → Run workflow → main. LLM daily analysis 로그, 모델명, 분석 날짜 및 후속 Pages 확인. 기존 workflow는 일부 단계 실패를 허용하므로 로그를 꼭 확인.
8. 로컬 갱신도 필요하면 install.bat 재실행하여 SDK 설치. 로컬 환경변수는 GitHub Secret과 별개.
기본 모델 gpt-5.4-mini, 기존 자동 갱신 시간과 분석 규칙 유지. Weekly Prompt Tuning은 수동 전용이며 실행 불필요. 외부 API 실제 호출과 GitHub 배포는 미검증.
