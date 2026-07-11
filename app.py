"""
app.py
------
시험기간 피부 컨디션 분석 & 맞춤 관리 추천 시스템 - 메인(홈) 페이지
왼쪽 사이드바에서 '피부 진단' -> '결과 분석' 순서로 이동합니다.
"""

import streamlit as st
from utils import (
    load_sleep_data,
    load_weather_data,
    get_weather_summary,
    apply_bottom_fixed_sidebar_css,
    render_water_stamp_widget,
)

st.set_page_config(
    page_title="시험기간 피부 컨디션 분석기",
    page_icon="🧴",
    layout="centered",
    initial_sidebar_state="expanded",
)
apply_bottom_fixed_sidebar_css()
render_water_stamp_widget()

st.title("🧴 시험기간 피부 컨디션 분석 & 맞춤 관리 추천")

st.markdown(
    """
시험기간에는 수면 부족과 스트레스, 불규칙한 생활습관으로 피부 컨디션이
쉽게 무너지곤 해요. 이 프로그램은 다음 두 가지 데이터를 활용해서
**나의 상태를 또래 평균 및 최근 날씨와 비교**하고, 맞춤형 관리법을 알려줍니다.

- 📊 **수면/생활습관 데이터** : 수면시간, 수면의 질, 스트레스, 활동량 비교
- 🌤️ **최근 날씨 데이터** : 습도·기온 기반 피부 외부 환경 진단

---
### 👉 사용 방법
1. 왼쪽 사이드바에서 **"1 피부 진단"** 페이지로 이동해 간단한 질문에 답해주세요.
2. **"2 결과 분석"** 페이지에서 나의 상태를 데이터와 비교한 분석 결과와
   맞춤 관리 추천을 확인하세요.
"""
)

st.divider()

# 참고용 데이터 미리보기 (선택적으로 보여줌)
with st.expander("📁 사용 중인 데이터 미리보기"):
    sleep_df = load_sleep_data()
    weather_df = load_weather_data()
    wsum = get_weather_summary(weather_df)

    col1, col2 = st.columns(2)
    with col1:
        st.caption(f"수면 데이터 ({len(sleep_df)}명)")
        st.dataframe(sleep_df.head(5), use_container_width=True)
    with col2:
        st.caption(f"최근 날씨 데이터 ({wsum['date_start']} ~ {wsum['date_end']})")
        st.metric("평균 기온", f"{wsum['avg_temp']:.1f} ℃")
        st.metric("평균 습도", f"{wsum['avg_humidity']:.0f} %")
        st.metric("평균 강수확률", f"{wsum['avg_rain_prob']:.0f} %")

st.info("⬅️ 사이드바에서 **'1 피부 진단'** 페이지를 눌러 진단을 시작해보세요!")
