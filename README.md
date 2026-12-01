# TrendStock — 독립 설치용 (Market Cycle V1 포함)

기존 앱에 덮어쓰지 않아도 되는 전체 패키지입니다. 원본 코드·종목 시드·SQLite DB·웹 화면과 시장 사이클 V1을 합쳤습니다. 원본의 분석 41개 스냅샷(최종 분석 2026-07-08, 가격 2026-07-07)을 포함하므로 설치 즉시 과거 분석 화면을 볼 수 있습니다. 신규 분석이나 최신 가격은 갱신 전까지 제공되지 않습니다. 개인 저장소에 추가된 이후 이력은 포함되지 않습니다.

## Windows에서 처음 설치

1. Python 3.11 설치(https://www.python.org/downloads/), 설치 시 Add Python to PATH 선택. 기존 폴더는 백업해 두세요.
2. ZIP을 새 폴더(예: C:\TrendStock)로 풉니다. `install.bat`를 실행합니다. 설치는 인터넷이 필요하며 `.venv`에 의존성을 설치합니다.
3. `update_cycle.bat`를 실행하여 Yahoo Finance 및 FRED 시장 데이터를 수집합니다. 수집 실패/부족 시 판정 보류 또는 미수집이 정상적으로 표시됩니다.
4. `start_app.bat`를 실행하고 브라우저에서 http://localhost:8000 에 접속합니다. 서버 창은 열어두세요. 종료는 Ctrl+C.
5. 전체 기존 분석 가격·등급·적중률까지 갱신하려면 `refresh_local.bat`를 실행합니다. 기존 AI 분석을 새로 생성하려면 환경변수 ANTHROPIC_API_KEY가 필요합니다. 키를 설정하지 않으면 기존 분석 스냅샷을 바탕으로 가격과 등급을 갱신하며, 시장 사이클 기능은 키 없이 동작합니다.

## 명령어로 실행 (PowerShell, 앱 폴더에서)

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe -m unittest discover -s tests -v
.\.venv\Scripts\python.exe -m collectors.market_cycle
.\.venv\Scripts\python.exe -m http.server 8000 --bind 127.0.0.1 --directory docs
```

## GitHub에서 새 사이트로 운영

[GITHUB_SETUP.md](GITHUB_SETUP.md) 참조. 기존 저장소를 삭제하거나 강제 푸시할 필요가 없습니다. 로컬 실행에는 Git/GitHub가 필요 없습니다.

## 제한사항

시장 사이클 분류는 실험용 규칙이며 수익률 검증 및 추천 점수 통합은 아직 미구현입니다. 배포된 GitHub Pages는 공개 사이트일 수 있으니 DB 및 분석 데이터 공개 여부를 먼저 결정하세요. 원본의 평문 API 키 파일은 포함하지 않았습니다. 기존 키는 폐기·재발급을 권장합니다. Windows 배치 실행, 인터넷 수집, 실제 GitHub 배포는 이 환경에서 미검증입니다. 세부 알고리즘은 MARKET_CYCLE_UPDATE.md 참조(기존 패치의 적용 설명은 신규 설치에는 해당하지 않습니다).
