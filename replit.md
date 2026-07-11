# 🧴 시험기간 피부 컨디션 분석 & 맞춤 관리 추천 시스템

## 개요
Streamlit으로 만든 웹앱으로, 사용자의 수면/생활습관 셀프 진단 입력을 수면 데이터셋(`data/sleep_clean.csv`)
및 최근 날씨 데이터(`data/weather_clean.csv`)와 비교해 맞춤형 스킨케어 관리법을 추천합니다.

## 프로젝트 구조
```
├── app.py                     # 홈(소개) 페이지
├── utils.py                   # 데이터 로드 · 통계 계산 · 추천 로직 모음
├── requirements.txt           # 필요 패키지 목록
├── data/
│   ├── sleep_clean.csv        # 수면/생활습관 비교 데이터
│   └── weather_clean.csv      # 최근 날씨(기온·습도) 데이터
└── pages/
    ├── 1_피부_진단.py          # 셀프 진단 설문 페이지
    └── 2_결과_분석.py          # 비교 분석 & 맞춤 추천 결과 페이지
```

## 실행 방법
Replit에서는 `Streamlit App` 워크플로우가 `streamlit run app.py --server.port 5000 --server.address 0.0.0.0 --server.headless true`
명령으로 자동 실행됩니다 (포트 5000, 웹뷰).

로컬 실행:
```bash
pip install -r requirements.txt
streamlit run app.py
```

## Import 시 발견/정리한 사항
- GitHub에서 임포트된 원본에는 README에 설명된 `pages/`, `data/` 폴더가 없었고, 진단 입력 페이지
  (`1_피부_진단.py`)가 누락되어 있었습니다. 대신 결과 분석 페이지 코드가 루트에 `abc.py`라는 이름으로
  잘못 놓여 있었습니다.
- 위 문제를 README에 명시된 구조에 맞게 정리했습니다: csv 파일을 `data/`로 이동, `abc.py`를
  `pages/2_결과_분석.py`로 이동, 누락된 `pages/1_피부_진단.py` 셀프 진단 폼을 새로 작성(피부 타입,
  고민, 수면시간/질, 스트레스, 활동량, 물 섭취량 입력 → `st.session_state["user_input"]`에 저장).
- `streamlit`/`pandas`/`altair`가 설치되어 있지 않아 워크플로가 `streamlit: command not found`로
  실패하고 있었습니다. 패키지를 설치해 정상 실행되도록 했습니다.

## 이후 추가한 기능
- **사이드바 제거 + 화면 하단 고정 "다음으로" 버튼**: 사이드바(왼쪽 페이지 목록)는 완전히 숨겼습니다.
  대신 `utils.bottom_action_bar()`가 화면 맨 아래에 고정된 버튼 바를 만들어주며, 각 페이지는
  `with bottom_action_bar(): st.button(...)` 형태로 그 안에 다음 화면으로 이동하는 버튼을 넣습니다
  (홈 → 피부 진단 → 결과 분석 순서로 `st.switch_page()` 사용).
  - 물마시기 스탬프 기능은 사용자 요청으로 제거했습니다.

## User preferences
(아직 특별히 기록된 선호사항 없음)
