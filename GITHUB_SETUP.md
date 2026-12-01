# 신규 GitHub 저장소 설치

로컬 앱이 정상적으로 열리는지 README.md 절차로 먼저 확인하세요.

1. https://github.com/new 에서 새 빈 저장소(예: trendstock-v2)를 생성합니다. README 자동 생성은 선택하지 않습니다. GitHub Pages 공개 범위와 소스/DB 공개 여부를 먼저 검토하세요.
2. Git 설치 후, 독립 설치 패키지의 최상위 폴더에서 PowerShell을 실행합니다.

```powershell
git init -b main
git add .
git status
git commit -m "Initial TrendStock with market cycle"
git remote add origin https://github.com/본인계정/trendstock-v2.git
git push -u origin main
```

본인계정과 저장소 이름은 실제 주소로 바꾸세요. 기존 저장소는 삭제하거나 force push하지 않습니다.

3. 새 저장소 Settings → Pages → Build and deployment → Source: GitHub Actions 선택. Actions → Deploy TrendStock Pages → Run workflow 실행. 배포 성공 후 Pages 설정에 표시되는 URL로 접속합니다.
4. 자동 갱신은 Actions → Daily TrendStock Refresh → Run workflow로 수동 시험합니다. 매일 한국 시간 06:50 예약이며 실제 실행은 지연될 수 있습니다. 갱신 워크플로가 성공하면 Pages 배포 워크플로가 다시 실행되도록 구성했습니다.
5. 새 AI 분석이 필요하면 Settings → Secrets and variables → Actions → New repository secret → ANTHROPIC_API_KEY 등록. 시장 사이클 기능에는 키가 필요 없습니다. 외부 AI 호출 시 비용이 발생할 수 있습니다. 기존 평문 키는 재발급하세요.
6. 기존 주간 자동 튜닝 워크플로는 의도하지 않은 프롬프트/가중치 변경을 방지하기 위해 새 설치에서는 수동 실행으로만 변경했습니다.

주의: 실제 GitHub 계정 배포·외부 데이터 수집은 미검증입니다. 새 저장소 배포를 검증한 뒤 원하면 기존 앱을 정리하세요. 기존 URL은 기존 저장소를 유지하는 동안 그대로 남습니다.
