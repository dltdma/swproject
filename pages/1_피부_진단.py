"""
pages/1_피부_진단.py
--------------------
시험기간 피부 상태 셀프 진단 설문 페이지.
카드 퀴즈형 UI: 각 질문을 이모지 카드 버튼(객관식)으로 답하고,
st.session_state["user_input"]에 저장한다.
"2 결과 분석" 페이지에서 데이터와 비교한다.
"""

import streamlit as st

from utils import bottom_action_bar, apply_calm_clinic_theme

st.set_page_config(page_title="피부 진단", page_icon="🩺", layout="centered")
apply_calm_clinic_theme()

# ------------------------------------------------------------------
# 카드 퀴즈 스타일 (버튼을 큼직한 카드처럼 보이게)
# ------------------------------------------------------------------
st.markdown(
    """
    <style>
    div[data-testid="stButton"] > button {
        height: 4.2rem;
        border-radius: 1rem;
        font-size: 1rem;
        font-weight: 600;
        white-space: normal;
        line-height: 1.3;
    }
    </style>
    """,
    unsafe_allow_html=True,
)

st.title("🩺 나의 피부 상태 셀프 진단")
st.write("카드를 눌러서 답해주시면, 데이터와 비교해 맞춤 관리법을 알려드릴게요.")

# ------------------------------------------------------------------
# 질문 정의: 각 옵션은 (라벨, 이모지, 실제 저장값) 형태
# 수치형 질문은 기존 슬라이더 범위를 대표하는 값으로 매핑한다.
# ------------------------------------------------------------------
SKIN_TYPE_OPTIONS = [
    {"label": "건성", "emoji": "🌵", "value": "건성"},
    {"label": "지성", "emoji": "🛢️", "value": "지성"},
    {"label": "복합성", "emoji": "🌗", "value": "복합성"},
    {"label": "민감성", "emoji": "🥺", "value": "민감성"},
    {"label": "중성", "emoji": "😌", "value": "중성"},
]

CONCERN_OPTIONS = [
    {"label": "트러블/뾰루지", "emoji": "🌋"},
    {"label": "건조함/당김", "emoji": "🍂"},
    {"label": "유분과다", "emoji": "🍳"},
    {"label": "칙칙함/피로해보임", "emoji": "🧟"},
    {"label": "다크서클", "emoji": "🐼"},
    {"label": "각질", "emoji": "❄️"},
    {"label": "탄력저하", "emoji": "🎈"},
]

SLEEP_HOURS_OPTIONS = [
    {"label": "5시간 미만", "emoji": "🥱", "value": 4.5},
    {"label": "5~6시간", "emoji": "😪", "value": 5.5},
    {"label": "6~7시간", "emoji": "😴", "value": 6.5},
    {"label": "7~8시간", "emoji": "😌", "value": 7.5},
    {"label": "8시간 이상", "emoji": "🤩", "value": 8.5},
]

SLEEP_QUALITY_OPTIONS = [
    {"label": "매우 나쁨", "emoji": "😫", "value": 2},
    {"label": "나쁨", "emoji": "😩", "value": 4},
    {"label": "보통", "emoji": "😐", "value": 6},
    {"label": "좋음", "emoji": "🙂", "value": 8},
    {"label": "매우 좋음", "emoji": "😆", "value": 10},
]

STRESS_OPTIONS = [
    {"label": "낮음", "emoji": "🧘", "value": 2},
    {"label": "약간 낮음", "emoji": "😌", "value": 4},
    {"label": "보통", "emoji": "😐", "value": 6},
    {"label": "높음", "emoji": "🤯", "value": 8},
    {"label": "매우 높음", "emoji": "🌋", "value": 10},
]

ACTIVITY_OPTIONS = [
    {"label": "거의 없음 (10분↓)", "emoji": "🦥", "value": 5},
    {"label": "조금 (10~30분)", "emoji": "🚶", "value": 20},
    {"label": "보통 (30~60분)", "emoji": "🏃", "value": 45},
    {"label": "많음 (60~90분)", "emoji": "🚴", "value": 75},
    {"label": "매우 많음 (90분↑)", "emoji": "🏋️", "value": 100},
]

WATER_OPTIONS = [
    {"label": "3컵 이하", "emoji": "💧", "value": 2},
    {"label": "4~5컵", "emoji": "🚰", "value": 4},
    {"label": "6~7컵", "emoji": "🥤", "value": 6},
    {"label": "8컵 이상", "emoji": "🌊", "value": 9},
]

QUESTIONS = [
    ("skin_type", "1. 나의 피부 타입은?", None, SKIN_TYPE_OPTIONS, "single"),
    ("concerns", "2. 요즘 가장 신경쓰이는 피부 고민은?", "여러 개 선택할 수 있어요", CONCERN_OPTIONS, "multi"),
    ("sleep_hours", "3. 하루 평균 수면시간은?", None, SLEEP_HOURS_OPTIONS, "single"),
    ("sleep_quality", "4. 수면의 질은 어떤가요?", None, SLEEP_QUALITY_OPTIONS, "single"),
    ("stress_level", "5. 최근 스트레스 지수는?", None, STRESS_OPTIONS, "single"),
    ("activity_level", "6. 하루에 몸을 얼마나 움직이나요?", None, ACTIVITY_OPTIONS, "single"),
    ("water_cups", "7. 하루에 물은 얼마나 마시나요?", None, WATER_OPTIONS, "single"),
]


def _closest_option_value(options: list[dict], target: float):
    """수치형 옵션 중 target 값에 가장 가까운 value를 반환 (페이지 재방문 시 기존 값 복원용)."""
    return min(options, key=lambda opt: abs(opt["value"] - target))["value"]


def _state_key(field: str) -> str:
    return f"quiz_{field}"


def _init_state():
    """이전에 저장된 user_input이 있으면 그 값으로 카드 선택 상태를 복원한다."""
    prev = st.session_state.get("user_input", {})
    for field, _, _, options, kind in QUESTIONS:
        key = _state_key(field)
        if key in st.session_state:
            continue
        if kind == "multi":
            st.session_state[key] = list(prev.get(field, []))
        elif field == "skin_type":
            st.session_state[key] = prev.get(field) if prev.get(field) in [o["value"] for o in options] else None
        else:
            if field in prev:
                st.session_state[key] = _closest_option_value(options, prev[field])
            else:
                st.session_state[key] = None


def render_single(field: str, options: list[dict]):
    key = _state_key(field)
    cols = st.columns(2)
    for i, opt in enumerate(options):
        col = cols[i % 2]
        is_selected = st.session_state[key] == opt["value"]
        label = f"{opt['emoji']}  {opt['label']}" + (" ✅" if is_selected else "")
        if col.button(
            label,
            key=f"{key}__{opt['label']}",
            type="primary" if is_selected else "secondary",
            width="stretch",
        ):
            st.session_state[key] = opt["value"]
            st.rerun()


def render_multi(field: str, options: list[dict]):
    key = _state_key(field)
    cols = st.columns(2)
    for i, opt in enumerate(options):
        col = cols[i % 2]
        is_selected = opt["label"] in st.session_state[key]
        label = f"{opt['emoji']}  {opt['label']}" + (" ✅" if is_selected else "")
        if col.button(
            label,
            key=f"{key}__{opt['label']}",
            type="primary" if is_selected else "secondary",
            width="stretch",
        ):
            if is_selected:
                st.session_state[key].remove(opt["label"])
            else:
                st.session_state[key].append(opt["label"])
            st.rerun()


_init_state()

# ------------------------------------------------------------------
# 진행률 표시
# ------------------------------------------------------------------
def _is_answered(field: str, kind: str) -> bool:
    value = st.session_state[_state_key(field)]
    if kind == "multi":
        return len(value) > 0
    return value is not None


answered_count = sum(_is_answered(field, kind) for field, _, _, _, kind in QUESTIONS)
st.caption(f"진행 상황: {answered_count} / {len(QUESTIONS)} 완료")
st.progress(answered_count / len(QUESTIONS))

st.divider()

# ------------------------------------------------------------------
# 질문 렌더링
# ------------------------------------------------------------------
for field, title, subtitle, options, kind in QUESTIONS:
    st.markdown(f"##### {title}")
    if subtitle:
        st.caption(subtitle)
    if kind == "multi":
        render_multi(field, options)
    else:
        render_single(field, options)
    st.write("")

st.divider()

# ------------------------------------------------------------------
# 제출
# ------------------------------------------------------------------
REQUIRED_FIELDS = ["skin_type", "sleep_hours", "sleep_quality", "stress_level", "activity_level", "water_cups"]

with bottom_action_bar():
    if st.button("다음으로 →", type="primary", width="stretch"):
        missing = [
            title
            for field, title, _, _, kind in QUESTIONS
            if field in REQUIRED_FIELDS and not _is_answered(field, kind)
        ]
        if missing:
            st.warning("아직 답하지 않은 질문이 있어요: " + ", ".join(missing))
        else:
            st.session_state["user_input"] = {
                "skin_type": st.session_state[_state_key("skin_type")],
                "concerns": list(st.session_state[_state_key("concerns")]),
                "sleep_hours": float(st.session_state[_state_key("sleep_hours")]),
                "sleep_quality": int(st.session_state[_state_key("sleep_quality")]),
                "stress_level": int(st.session_state[_state_key("stress_level")]),
                "activity_level": int(st.session_state[_state_key("activity_level")]),
                "water_cups": int(st.session_state[_state_key("water_cups")]),
            }
            st.success("입력이 저장되었어요! 결과 분석 페이지로 이동할게요...")
            st.switch_page("pages/2_결과_분석.py")
