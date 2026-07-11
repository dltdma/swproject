"""
app.py
------
시험기간 피부 컨디션 분석 & 맞춤 관리 추천 시스템 - 메인(홈) 페이지
화면 안의 버튼을 눌러 '피부 진단' -> '결과 분석' 순서로 이동합니다.
"""

import streamlit as st
from utils import (
    load_sleep_data,
    load_weather_data,
    get_weather_summary,
    bottom_action_bar,
    apply_calm_clinic_theme,
    header_icon_badge,
    feature_card,
    step_item,
)

st.set_page_config(
    page_title="시험기간 피부 컨디션 분석기",
    page_icon="🧴",
    layout="centered",
)
apply_calm_clinic_theme()

header_icon_badge("💧")

st.markdown("## 시험기간 피부 컨디션 분석 & 맞춤 관리 추천")

st.markdown(
    """
시험기간에는 수면 부족과 스트레스, 불규칙한 생활습관으로 피부 컨디션이
쉽게 무너지곤 해요. 이 프로그램은 다음 두 가지 데이터를 활용해서
**나의 상태를 또래 평균 및 최근 날씨와 비교**하고, 맞춤형 관리법을 알려줍니다.
"""
)

st.write("")
feature_card("🌙", "수면/생활습관 데이터", "수면시간, 수면의 질, 스트레스, 활동량 비교")
feature_card("🌤️", "최근 날씨 데이터", "습도·기온 기반 피부 외부 환경 진단")

st.write("")
st.markdown("##### 👉 사용 방법")
step_item(1, '아래 <strong>"피부 진단 시작하기"</strong> 버튼을 눌러 간단한 질문에 답해주세요.')
step_item(2, "진단이 끝나면 나의 상태를 데이터와 비교한 분석 결과와 맞춤 관리 추천을 바로 확인할 수 있어요.")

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

with bottom_action_bar():
    if st.button("🩺 피부 진단 시작하기 →", type="primary", width="stretch"):
        st.switch_page("pages/1_피부_진단.py")
