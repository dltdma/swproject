"""
pages/1_피부_진단.py
--------------------
시험기간 피부 상태 셀프 진단 설문 페이지.
사용자가 입력한 값을 st.session_state["user_input"]에 저장하고,
"2 결과 분석" 페이지에서 데이터와 비교한다.
"""

import streamlit as st

st.set_page_config(page_title="피부 진단", page_icon="🩺", layout="centered")

st.title("🩺 나의 피부 상태 셀프 진단")
st.write("아래 질문에 답해주시면, 데이터와 비교해 맞춤 관리법을 알려드릴게요.")

st.divider()

SKIN_TYPES = ["건성", "지성", "복합성", "민감성", "중성"]
CONCERN_OPTIONS = [
    "트러블/뾰루지",
    "건조함/당김",
    "유분과다",
    "칙칙함/피로해보임",
    "다크서클",
    "각질",
    "탄력저하",
]

# 기존 입력값이 있으면 기본값으로 사용
prev = st.session_state.get("user_input", {})

with st.form("skin_diagnosis_form"):
    skin_type = st.selectbox(
        "1. 나의 피부 타입은?",
        SKIN_TYPES,
        index=SKIN_TYPES.index(prev["skin_type"]) if prev.get("skin_type") in SKIN_TYPES else 0,
    )

    concerns = st.multiselect(
        "2. 요즘 신경 쓰이는 피부 고민 (복수 선택 가능)",
        CONCERN_OPTIONS,
        default=prev.get("concerns", []),
    )

    sleep_hours = st.slider(
        "3. 최근 하루 평균 수면시간 (시간)",
        min_value=0.0,
        max_value=12.0,
        value=float(prev.get("sleep_hours", 6.5)),
        step=0.5,
    )

    sleep_quality = st.slider(
        "4. 나의 수면의 질 (1: 매우 나쁨 ~ 10: 매우 좋음)",
        min_value=1,
        max_value=10,
        value=int(prev.get("sleep_quality", 6)),
    )

    stress_level = st.slider(
        "5. 요즘 느끼는 스트레스 정도 (1: 낮음 ~ 10: 높음)",
        min_value=1,
        max_value=10,
        value=int(prev.get("stress_level", 6)),
    )

    activity_level = st.slider(
        "6. 하루 평균 신체 활동량 (분)",
        min_value=0,
        max_value=120,
        value=int(prev.get("activity_level", 30)),
        step=5,
    )

    water_cups = st.slider(
        "7. 하루 물 섭취량 (1컵 = 약 200ml)",
        min_value=0,
        max_value=15,
        value=int(prev.get("water_cups", 6)),
    )

    submitted = st.form_submit_button("진단 결과 보기 →")

if submitted:
    st.session_state["user_input"] = {
        "skin_type": skin_type,
        "concerns": concerns,
        "sleep_hours": sleep_hours,
        "sleep_quality": sleep_quality,
        "stress_level": stress_level,
        "activity_level": activity_level,
        "water_cups": water_cups,
    }
    st.success("입력이 저장되었어요! 왼쪽 사이드바에서 **'2 결과 분석'** 페이지로 이동해주세요.")
