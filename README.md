# 🧴 시험기간 피부 컨디션 분석 & 맞춤 관리 추천 시스템

시험기간 학생들이 자신의 피부 상태를 셀프 진단하고, **수면/생활습관 데이터**와
**최근 날씨 데이터**를 기준으로 비교 분석해 맞춤형 스킨케어 관리법을 추천받는
Streamlit 웹앱입니다.

## 📂 프로젝트 구조

```
skin_condition_app/
├── app.py                     # 홈(소개) 페이지
├── utils.py                   # 데이터 로드 · 통계 계산 · 추천 로직 모음
├── requirements.txt           # 필요 패키지 목록
├── .replit                    # Replit 실행 설정
├── data/
│   ├── sleep_clean.csv        # 수면/생활습관 비교 데이터
│   └── weather_clean.csv      # 최근 5일 날씨(기온·습도) 데이터
└── pages/
    ├── 1_피부_진단.py          # 셀프 진단 설문 페이지
    └── 2_결과_분석.py          # 비교 분석 & 맞춤 추천 결과 페이지
```

> 참고: 업로드해주신 `Sleep_health_and_lifestyle_dataset.csv`와
> `yeonandong_*.csv`(시간대별 원본 예보 데이터)는 각각 `sleep_clean.csv`,
> `weather_clean.csv`로 이미 정제되어 있어 정제된 두 파일만 앱에서 사용했습니다.

## ⚙️ 동작 방식

1. **`1_피부_진단.py`**에서 피부 타입, 피부 고민, 수면시간/질, 스트레스,
   활동량, 물 섭취량을 입력받아 `st.session_state`에 저장합니다.
2. **`2_결과_분석.py`**에서
   - 입력값을 `sleep_clean.csv` 평균/백분위와 비교 (`utils.percentile_rank`, `utils.pct_diff`)
   - `weather_clean.csv`의 최근 평균 습도·기온과 비교해 외부 환경 영향 분석
   - `weather_clean.csv`의 `hour` 컬럼으로 **시간대별(0~23시) 평균 습도 패턴**을 계산해
     가장 건조한 시간대에 보습 미스트를, 가장 습한 시간대에 피지 관리를 추천
     (`utils.get_hourly_weather_pattern`)
   - 규칙 기반 추천 로직(`utils.build_recommendations`)으로
     "OO님은 평균보다 수면시간이 N% 부족해요" 같은 맞춤 코멘트 생성
   - 0~100점 종합 컨디션 점수 산출(`utils.compute_condition_score`)

## 💻 로컬(또는 Replit)에서 실행하기

```bash
pip install -r requirements.txt
streamlit run app.py
```

## 🚀 GitHub → Replit 배포 순서

1. 이 폴더 전체를 GitHub 저장소에 업로드합니다 (data 폴더 포함 필수).
2. Replit에서 **Create App → Import from GitHub**로 저장소를 불러옵니다.
3. Replit이 `requirements.txt`를 자동 인식해 패키지를 설치합니다.
   (자동 설치가 안 되면 Shell 탭에서 `pip install -r requirements.txt` 실행)
4. 상단 **Run** 버튼을 누르면 `.replit`에 설정된 명령어로 Streamlit 서버가 실행됩니다.
5. 오른쪽에 뜨는 웹뷰(또는 새 탭)에서 앱을 확인할 수 있습니다.

## 🛠️ 추후 커스터마이징 아이디어

- 진단 문항 추가 (예: 화장품 사용 습관, 식습관)
- 원본 시간대별 예보 파일(`yeonandong_*.csv`)의 예보 시점(forecast lead time)별 정확도까지
  반영해 "지금 시점 기준 가장 신뢰도 높은 예보"로 팁 고도화
- 추천 로직을 규칙 기반 대신 회귀/분류 모델로 고도화
- 진단 이력을 CSV로 저장해 시험기간 동안의 변화 추이 시각화
