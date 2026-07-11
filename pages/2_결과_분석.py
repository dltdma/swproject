"""
pages/2_결과_분석.py
--------------------
진단 페이지에서 입력받은 값을 데이터(수면 데이터, 날씨 데이터)와 비교 분석하고
맞춤형 관리 추천을 보여주는 페이지.
"""

import altair as alt
import pandas as pd
import streamlit as st

from utils import (
    load_sleep_data,
    load_weather_data,
    get_sleep_benchmark,
    get_weather_summary,
    get_hourly_weather_pattern,
    format_hour,
    percentile_rank,
    build_recommendations,
    compute_condition_score,
    bottom_action_bar,
    apply_calm_clinic_theme,
)

st.set_page_config(page_title="결과 분석", page_icon="📊", layout="centered")
apply_calm_clinic_theme()

st.title("📊 나의 피부 컨디션 분석 결과")

# ---------------------------------------------------------------
# 0. 진단 데이터 확인
# ---------------------------------------------------------------
if "user_input" not in st.session_state:
    st.warning("먼저 **'1 피부 진단'** 페이지에서 설문을 완료해주세요!")
    st.stop()

user = st.session_state["user_input"]

sleep_df = load_sleep_data()
weather_df = load_weather_data()
sleep_bm = get_sleep_benchmark(sleep_df)
weather_sm = get_weather_summary(weather_df)
hourly = get_hourly_weather_pattern(weather_df)

# ---------------------------------------------------------------
# 1. 종합 점수
# ---------------------------------------------------------------
score = compute_condition_score(user, sleep_bm, weather_sm)

st.subheader(f"피부 타입: {user['skin_type']}")

col1, col2 = st.columns([1, 2])
with col1:
    st.metric("종합 피부 컨디션 점수", f"{score} 점")
with col2:
    if score >= 80:
        st.success("전반적으로 양호한 컨디션이에요! 지금 습관을 유지해보세요. 🙂")
    elif score >= 60:
        st.warning("몇 가지 관리가 필요한 상태예요. 아래 추천을 확인해보세요. 🤔")
    else:
        st.error("피부 컨디션에 주의가 필요해요. 아래 관리법을 꼭 실천해보세요! 😥")

st.divider()

# ---------------------------------------------------------------
# 2. 수면/생활습관 비교 (막대그래프)
# ---------------------------------------------------------------
st.subheader("🛌 나의 생활습관 vs 또래 평균")

compare_df = pd.DataFrame(
    {
        "항목": ["수면시간(h)", "스트레스(1-10)", "활동량(분)"] * 2,
        "구분": ["나"] * 3 + ["또래 평균"] * 3,
        "값": [
            user["sleep_hours"],
            user["stress_level"],
            user["activity_level"],
            round(sleep_bm["sleep_hours"], 1),
            round(sleep_bm["stress_level"], 1),
            round(sleep_bm["activity_level"], 1),
        ],
    }
)

compare_chart = (
    alt.Chart(compare_df)
    .mark_bar()
    .encode(
        x=alt.X("항목:N", title=None, axis=alt.Axis(labelAngle=0)),
        y=alt.Y("값:Q", title=None),
        color=alt.Color(
            "구분:N",
            title=None,
            scale=alt.Scale(domain=["나", "또래 평균"], range=["#4A785A", "#B7CDBD"]),
        ),
        xOffset="구분:N",
        tooltip=["항목", "구분", "값"],
    )
)
st.altair_chart(compare_chart, width="stretch")

sleep_pct = percentile_rank(sleep_df, "sleep_hours", user["sleep_hours"])
st.caption(
    f"나의 수면시간은 비교 데이터 내에서 하위 {sleep_pct:.0f}% 수준이에요 "
    f"(값이 낮을수록 잠이 부족한 편에 속해요)."
)

st.divider()

# ---------------------------------------------------------------
# 3. 최근 날씨 추이
# ---------------------------------------------------------------
st.subheader("🌦️ 최근 날씨 추이 (습도 · 기온)")

daily = weather_df.groupby("date")[["temp_c", "humidity_pct"]].mean().round(1)
daily = daily.rename(columns={"temp_c": "기온(℃)", "humidity_pct": "습도(%)"})
st.line_chart(daily, color=["#2563eb", "#38bdf8"])

st.caption(
    f"{weather_sm['date_start']} ~ {weather_sm['date_end']} 평균 습도 "
    f"{weather_sm['avg_humidity']:.0f}%, 평균 기온 {weather_sm['avg_temp']:.1f}℃ "
    f"(대표 날씨: {weather_sm['most_common_sky']})"
)

st.divider()

# ---------------------------------------------------------------
# 3-1. 시간대별 습도 패턴
# ---------------------------------------------------------------
st.subheader("⏰ 시간대별 습도 패턴")

hourly_humidity = hourly["hourly_df"][["humidity_pct"]].rename(columns={"humidity_pct": "습도(%)"})
st.line_chart(hourly_humidity, color=["#38bdf8"])

driest_str = format_hour(hourly["driest_hour"])
most_humid_str = format_hour(hourly["most_humid_hour"])
st.caption(
    f"**{driest_str}**경 평균 습도가 {hourly['driest_humidity']:.0f}%로 하루 중 가장 낮고(건조), "
    f"**{most_humid_str}**경 {hourly['most_humid_humidity']:.0f}%로 가장 높아요."
)

st.divider()

# ---------------------------------------------------------------
# 4. 맞춤 추천
# ---------------------------------------------------------------
st.subheader("💡 맞춤 관리 추천")

tips = build_recommendations(user, sleep_bm, weather_sm, hourly)

level_icon = {"good": "✅", "warning": "⚠️", "danger": "🚨", "info": "✨"}

for tip in tips:
    icon = level_icon.get(tip["level"], "•")
    with st.container(border=True):
        st.markdown(f"**{tip['title']}** {icon}")
        st.write(tip["message"])

st.divider()
st.caption("본 분석은 참고용이며, 심각한 피부 트러블은 전문의와 상담하는 것을 권장합니다.")

with bottom_action_bar():
    col_a, col_b = st.columns(2)
    with col_a:
        if st.button("🔄 다시 진단하기", width="stretch"):
            st.switch_page("pages/1_피부_진단.py")
    with col_b:
        if st.button("🏠 처음으로", width="stretch"):
            st.switch_page("app.py")
