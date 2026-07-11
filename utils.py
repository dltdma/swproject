"""
utils.py
--------
데이터 로드 / 통계 계산 / 추천 로직을 모아둔 공용 모듈.
app.py 와 pages/*.py 에서 import 해서 사용한다.
"""

import json
import os
from datetime import date, datetime, timedelta

import pandas as pd
import streamlit as st


DATA_DIR = "data"
WATER_LOG_PATH = f"{DATA_DIR}/water_log.json"
WATER_GOAL_CUPS = RECOMMENDED_WATER_CUPS = 8  # 하루 권장 물 섭취량(컵)


# ------------------------------------------------------------------
# 1. 데이터 로드
# ------------------------------------------------------------------
@st.cache_data
def load_sleep_data() -> pd.DataFrame:
    """수면/생활습관 데이터 로드 (sleep_clean.csv)"""
    df = pd.read_csv(f"{DATA_DIR}/sleep_clean.csv")
    return df


@st.cache_data
def load_weather_data() -> pd.DataFrame:
    """날씨 데이터 로드 (weather_clean.csv)"""
    df = pd.read_csv(f"{DATA_DIR}/weather_clean.csv")
    df["target_datetime"] = pd.to_datetime(df["target_datetime"])
    return df


# ------------------------------------------------------------------
# 2. 통계 계산
# ------------------------------------------------------------------
def get_sleep_benchmark(df: pd.DataFrame) -> dict:
    """수면 데이터셋의 평균값(비교 기준)을 반환"""
    return {
        "sleep_hours": df["sleep_hours"].mean(),
        "sleep_quality": df["sleep_quality"].mean(),
        "stress_level": df["stress_level"].mean(),
        "activity_level": df["activity_level"].mean(),
    }


def percentile_rank(df: pd.DataFrame, column: str, value: float) -> float:
    """
    사용자 값이 데이터셋 내에서 몇 번째 백분위(하위 몇 %)에 해당하는지 계산.
    예) 결과가 70 -> 데이터셋의 70% 사람들보다 값이 크다(=상위 30%)
    """
    series = df[column]
    return float((series < value).mean() * 100)


def pct_diff(user_value: float, mean_value: float) -> float:
    """평균 대비 사용자 값의 차이를 퍼센트(%)로 반환. 음수면 평균보다 부족."""
    if mean_value == 0:
        return 0.0
    return (user_value - mean_value) / mean_value * 100


def get_weather_summary(df: pd.DataFrame) -> dict:
    """최근 날씨 데이터 요약 (평균 기온/습도/강수확률, 최다 하늘상태)"""
    return {
        "avg_temp": df["temp_c"].mean(),
        "avg_humidity": df["humidity_pct"].mean(),
        "avg_rain_prob": df["rain_prob_pct"].mean(),
        "most_common_sky": df["sky_desc"].mode().iloc[0],
        "date_start": df["date"].min(),
        "date_end": df["date"].max(),
    }


def get_hourly_weather_pattern(df: pd.DataFrame) -> dict:
    """
    시간대(0~23시)별 평균 기온·습도 패턴을 계산해서
    가장 건조한 시간대 / 가장 습한 시간대 / 가장 더운 시간대를 찾아준다.
    (weather_clean.csv 의 hour 컬럼 - 여러 날짜에 걸친 시간대별 평균값 - 을 사용)
    """
    hourly = df.groupby("hour")[["temp_c", "humidity_pct"]].mean().round(1)

    driest_hour = int(hourly["humidity_pct"].idxmin())
    most_humid_hour = int(hourly["humidity_pct"].idxmax())
    hottest_hour = int(hourly["temp_c"].idxmax())

    return {
        "hourly_df": hourly,
        "driest_hour": driest_hour,
        "driest_humidity": float(hourly.loc[driest_hour, "humidity_pct"]),
        "most_humid_hour": most_humid_hour,
        "most_humid_humidity": float(hourly.loc[most_humid_hour, "humidity_pct"]),
        "hottest_hour": hottest_hour,
        "hottest_temp": float(hourly.loc[hottest_hour, "temp_c"]),
    }


def format_hour(hour: int) -> str:
    """24시간제 정수를 '오전/오후 N시' 형태의 한국어 문자열로 변환"""
    if hour == 0:
        return "자정(0시)"
    if hour == 12:
        return "정오(12시)"
    if hour < 12:
        return f"오전 {hour}시"
    return f"오후 {hour - 12}시"


# ------------------------------------------------------------------
# 3. 추천(코멘트) 로직
# ------------------------------------------------------------------
IDEAL_HUMIDITY_LOW = 40
IDEAL_HUMIDITY_HIGH = 60
# RECOMMENDED_WATER_CUPS 는 파일 상단에서 WATER_GOAL_CUPS 와 함께 정의됨 (1컵 = 약 200ml 기준 하루 권장 섭취량)

CONCERN_TIPS = {
    "트러블/뾰루지": "저자극 클렌징으로 피지·노폐물을 제거하고, 손으로 얼굴을 만지는 습관을 줄여보세요.",
    "건조함/당김": "세라마이드·히알루론산 성분의 보습제를 아침저녁으로 충분히 발라주세요.",
    "유분과다": "과도한 클렌징은 오히려 피지 분비를 자극할 수 있어요. 산뜻한 제형의 수분크림을 사용해보세요.",
    "칙칙함/피로해보임": "각질 케어와 함께 비타민C 성분으로 톤을 밝혀보세요.",
    "다크서클": "충분한 수면과 냉찜질(눈가 마사지)이 도움이 됩니다.",
    "각질": "주 1~2회 순한 각질제거(필링)로 피부 결을 정돈해보세요.",
    "탄력저하": "충분한 수분 공급과 규칙적인 수면이 피부 탄력 유지에 중요해요.",
}


def build_recommendations(
    user: dict, sleep_bm: dict, weather_sm: dict, hourly: dict | None = None
) -> list[dict]:
    """
    사용자 진단 입력값 + 수면 데이터 기준값 + 날씨 요약을 바탕으로
    맞춤 추천 리스트를 생성한다.
    hourly(get_hourly_weather_pattern 결과)를 전달하면 시간대별 팁도 추가된다.
    각 항목: {"title": str, "message": str, "level": "good"|"warning"|"danger"}
    """
    tips = []

    # --- 수면 시간 비교 ---
    diff = pct_diff(user["sleep_hours"], sleep_bm["sleep_hours"])
    if diff <= -10:
        tips.append({
            "title": "😴 수면 시간 부족",
            "message": (
                f"현재 평균 수면시간은 {user['sleep_hours']:.1f}시간으로, "
                f"비교 데이터 평균({sleep_bm['sleep_hours']:.1f}시간)보다 "
                f"약 {abs(diff):.0f}% 부족해요. 수면 부족은 피부 재생·콜라겐 생성을 "
                "방해해 칙칙함과 다크서클을 유발할 수 있어요. 하루 7시간 이상 수면을 목표로 해보세요."
            ),
            "level": "danger",
        })
    elif diff < 0:
        tips.append({
            "title": "😴 수면 시간 약간 부족",
            "message": (
                f"수면시간이 평균보다 {abs(diff):.0f}% 적어요. "
                "취침 30분 전 스마트폰 사용을 줄이면 수면의 질 개선에 도움이 됩니다."
            ),
            "level": "warning",
        })
    else:
        tips.append({
            "title": "😴 수면 시간 양호",
            "message": f"수면시간이 평균보다 {diff:.0f}% 많아 양호한 편이에요. 지금 패턴을 유지해보세요.",
            "level": "good",
        })

    # --- 스트레스 비교 ---
    diff_stress = pct_diff(user["stress_level"], sleep_bm["stress_level"])
    if diff_stress >= 15:
        tips.append({
            "title": "😣 스트레스 지수 높음",
            "message": (
                f"스트레스 지수가 평균보다 {diff_stress:.0f}% 높아요. "
                "스트레스는 코르티솔 분비를 늘려 피지 분비 증가와 트러블의 원인이 될 수 있어요. "
                "시험기간에는 짧은 스트레칭이나 심호흡으로 틈틈이 긴장을 풀어주세요."
            ),
            "level": "danger",
        })
    elif diff_stress > 0:
        tips.append({
            "title": "😐 스트레스 지수 다소 높음",
            "message": f"스트레스 지수가 평균보다 {diff_stress:.0f}% 높은 편이에요. 규칙적인 휴식을 챙겨보세요.",
            "level": "warning",
        })
    else:
        tips.append({
            "title": "🙂 스트레스 지수 양호",
            "message": "스트레스 지수가 평균 이하로 양호해요. 좋은 컨디션을 유지해보세요.",
            "level": "good",
        })

    # --- 활동량 비교 ---
    diff_activity = pct_diff(user["activity_level"], sleep_bm["activity_level"])
    if diff_activity <= -20:
        tips.append({
            "title": "🚶 신체활동량 부족",
            "message": (
                f"하루 신체활동량이 평균보다 {abs(diff_activity):.0f}% 적어요. "
                "활동량 부족은 혈액순환 저하로 이어져 피부 톤이 칙칙해질 수 있어요. "
                "하루 10~15분 가벼운 스트레칭이나 산책을 추가해보세요."
            ),
            "level": "warning",
        })
    else:
        tips.append({
            "title": "🚶 신체활동량 양호",
            "message": "신체활동량이 평균 수준 이상으로 양호해요.",
            "level": "good",
        })

    # --- 수분 섭취 비교 ---
    water_diff_pct = pct_diff(user["water_cups"], RECOMMENDED_WATER_CUPS)
    if water_diff_pct < 0:
        tips.append({
            "title": "💧 수분 섭취 부족",
            "message": (
                f"하루 물 섭취량이 {user['water_cups']}컵으로, 권장량({RECOMMENDED_WATER_CUPS}컵)보다 "
                f"{abs(water_diff_pct):.0f}% 부족해요. 수분 섭취 부족은 피부 속 수분(내부 수분)을 "
                "감소시켜 당김·건조함을 유발할 수 있어요. 책상 위에 물병을 두고 자주 마시는 습관을 만들어보세요."
            ),
            "level": "danger" if water_diff_pct <= -30 else "warning",
        })
    else:
        tips.append({
            "title": "💧 수분 섭취 양호",
            "message": "물 섭취량이 권장량 이상으로 양호해요. 지금처럼 유지해보세요.",
            "level": "good",
        })

    # --- 날씨(습도) 기반 외부 환경 코멘트 ---
    humidity = weather_sm["avg_humidity"]
    if humidity > IDEAL_HUMIDITY_HIGH:
        over = humidity - IDEAL_HUMIDITY_HIGH
        tips.append({
            "title": "🌫️ 고습도 환경 주의",
            "message": (
                f"최근({weather_sm['date_start']}~{weather_sm['date_end']}) 평균 습도가 "
                f"{humidity:.0f}%로, 피부에 쾌적한 범위(40~60%)보다 {over:.0f}%p 높아요. "
                "고온다습한 환경에서는 피지·트러블이 늘어나기 쉬우니 가벼운 제형의 스킨케어와 "
                "꼼꼼한 클렌징을 추천해요."
            ),
            "level": "warning",
        })
    elif humidity < IDEAL_HUMIDITY_LOW:
        under = IDEAL_HUMIDITY_LOW - humidity
        tips.append({
            "title": "🍂 저습도 환경 주의",
            "message": (
                f"최근 평균 습도가 {humidity:.0f}%로 쾌적 범위보다 {under:.0f}%p 낮아요. "
                "건조한 환경에서는 피부 속 수분이 빠르게 증발할 수 있으니 보습 크림과 "
                "미스트로 수분을 자주 보충해주세요."
            ),
            "level": "warning",
        })
    else:
        tips.append({
            "title": "🌤️ 습도 환경 양호",
            "message": f"최근 평균 습도가 {humidity:.0f}%로 피부에 쾌적한 범위예요.",
            "level": "good",
        })

    # --- 시간대별 건조 시점 팁 ---
    if hourly is not None:
        driest = format_hour(hourly["driest_hour"])
        most_humid = format_hour(hourly["most_humid_hour"])
        tips.append({
            "title": "⏰ 시간대별 보습 타이밍",
            "message": (
                f"최근 데이터 기준으로 **{driest}경 습도가 {hourly['driest_humidity']:.0f}%로 "
                f"하루 중 가장 낮아요(건조).** 이 시간대에 수분 미스트나 핸드크림으로 "
                f"보습을 챙겨보세요. 반대로 {most_humid}경은 습도가 "
                f"{hourly['most_humid_humidity']:.0f}%로 가장 높으니, 이때는 피지·트러블 관리에 "
                "더 신경 써보세요."
            ),
            "level": "info",
        })

    # --- 사용자가 선택한 피부 고민 기반 팁 ---
    for concern in user.get("concerns", []):
        if concern in CONCERN_TIPS:
            tips.append({
                "title": f"✨ 고민 케어: {concern}",
                "message": CONCERN_TIPS[concern],
                "level": "info",
            })

    return tips


def compute_condition_score(user: dict, sleep_bm: dict, weather_sm: dict) -> int:
    """0~100 사이의 종합 피부 컨디션 점수 산출 (단순 가중 규칙 기반)"""
    score = 100.0

    diff = pct_diff(user["sleep_hours"], sleep_bm["sleep_hours"])
    if diff < 0:
        score -= min(abs(diff) * 0.6, 25)

    diff_stress = pct_diff(user["stress_level"], sleep_bm["stress_level"])
    if diff_stress > 0:
        score -= min(diff_stress * 0.4, 20)

    diff_activity = pct_diff(user["activity_level"], sleep_bm["activity_level"])
    if diff_activity < 0:
        score -= min(abs(diff_activity) * 0.2, 15)

    water_diff = pct_diff(user["water_cups"], RECOMMENDED_WATER_CUPS)
    if water_diff < 0:
        score -= min(abs(water_diff) * 0.3, 20)

    humidity = weather_sm["avg_humidity"]
    if humidity > IDEAL_HUMIDITY_HIGH or humidity < IDEAL_HUMIDITY_LOW:
        score -= 10

    score -= len(user.get("concerns", [])) * 2

    return max(0, min(100, round(score)))


# ------------------------------------------------------------------
# 4. 사이드바 레이아웃 (화면 하단 고정 내비게이션 바)
# ------------------------------------------------------------------
def apply_sidebar_css() -> None:
    """
    사이드바를 화면 왼쪽이 아니라 화면 '하단'에 가로로 고정된 내비게이션
    바처럼 보이게 만든다. 접기 버튼과 Streamlit이 자동으로 만들어주는
    페이지 목록은 숨기고, 대신 `render_bottom_nav()`가 그리는 커스텀
    버튼(홈/피부 진단/결과 분석)을 눌러서 화면을 전환한다.
    본문 내용이 하단 바에 가려지지 않도록 본문 아래쪽에 여백을 추가한다.
    모든 페이지(app.py, pages/*.py)의 st.set_page_config() 직후에 호출한다.
    """
    st.markdown(
        """
        <style>
        /* 접기 버튼/접힌 화살표 숨김 (하단 바는 항상 펼쳐진 상태 유지) */
        [data-testid="stSidebarCollapseButton"],
        [data-testid="stSidebarCollapsedControl"],
        div[data-testid="stSidebarCollapsed"] {
            display: none !important;
        }

        /* 자동 생성되는 페이지 이동 목록은 숨기고, 커스텀 하단 버튼만 사용 */
        div[data-testid="stSidebarNav"] {
            display: none !important;
        }

        /* 사이드바를 화면 하단에 고정된 가로 바로 재배치 */
        section[data-testid="stSidebar"] {
            position: fixed !important;
            top: auto !important;
            bottom: 0 !important;
            left: 0 !important;
            right: 0 !important;
            width: 100% !important;
            min-width: 100% !important;
            max-width: 100% !important;
            height: auto !important;
            max-height: 42vh;
            overflow-y: auto;
            transform: none !important;
            visibility: visible !important;
            z-index: 999999;
            border-top: 1px solid rgba(49, 51, 63, 0.2);
            box-shadow: 0 -2px 10px rgba(0, 0, 0, 0.08);
        }
        section[data-testid="stSidebar"] > div {
            width: 100% !important;
            padding-top: 0.75rem;
        }

        /* 본문이 하단 바에 가려지지 않도록 여백 확보 */
        .main .block-container {
            padding-bottom: 14rem;
        }
        </style>
        """,
        unsafe_allow_html=True,
    )


def render_bottom_nav() -> None:
    """
    화면 하단 내비게이션 바 맨 위에 홈 / 피부 진단 / 결과 분석 버튼을
    가로로 나란히 그린다. 버튼을 누르면 바로 해당 화면으로 이동한다.
    """
    with st.sidebar:
        st.markdown("**📍 바로가기**")
        col_home, col_diag, col_result = st.columns(3)
        if col_home.button("🏠 홈", key="bottom_nav_home", width="stretch"):
            st.switch_page("app.py")
        if col_diag.button("🩺 피부 진단", key="bottom_nav_diag", width="stretch"):
            st.switch_page("pages/1_피부_진단.py")
        if col_result.button("📊 결과 분석", key="bottom_nav_result", width="stretch"):
            st.switch_page("pages/2_결과_분석.py")
        st.divider()


# ------------------------------------------------------------------
# 5. 물마시기 스탬프 (매일 습관 트래커)
# ------------------------------------------------------------------
def _today_str() -> str:
    return date.today().isoformat()


def load_water_log() -> dict:
    """날짜별 물 섭취 스탬프 개수를 저장한 로그를 불러온다. {"2026-07-11": 5, ...}"""
    if not os.path.exists(WATER_LOG_PATH):
        return {}
    try:
        with open(WATER_LOG_PATH, "r", encoding="utf-8") as f:
            return json.load(f)
    except (json.JSONDecodeError, OSError):
        return {}


def save_water_log(log: dict) -> None:
    os.makedirs(DATA_DIR, exist_ok=True)
    with open(WATER_LOG_PATH, "w", encoding="utf-8") as f:
        json.dump(log, f, ensure_ascii=False, indent=2)


def compute_water_streak(log: dict, goal: int = WATER_GOAL_CUPS) -> int:
    """
    오늘(또는 오늘 목표를 아직 못 채웠다면 어제)부터 거꾸로 세어,
    목표 컵 수를 달성한 날이 며칠 연속인지 계산한다.
    """
    today = date.today()
    start = today if log.get(_today_str(), 0) >= goal else today - timedelta(days=1)

    streak = 0
    day = start
    while log.get(day.isoformat(), 0) >= goal:
        streak += 1
        day -= timedelta(days=1)
    return streak


def render_water_stamp_widget(container=None) -> None:
    """
    사이드바(기본값)에 '오늘의 물마시기 스탬프' 위젯을 그린다.
    컵 아이콘을 눌러서 오늘 마신 물의 컵 수를 기록하고,
    연속 달성일(스트릭)을 보여준다. data/water_log.json 에 날짜별로 저장되어
    매일 꾸준히 기록할 수 있다.
    """
    target = container if container is not None else st.sidebar

    log = load_water_log()
    today_key = _today_str()
    today_count = int(log.get(today_key, 0))

    target.markdown("💧 **오늘의 물마시기 스탬프**")

    cols = target.columns(WATER_GOAL_CUPS)
    for i in range(WATER_GOAL_CUPS):
        cup_no = i + 1
        filled = cup_no <= today_count
        if cols[i].button("💧" if filled else "🥛", key=f"water_stamp_cup_{cup_no}"):
            # 이미 채워진 컵을 다시 누르면 그 컵까지 취소, 아니면 그 컵까지 채움
            log[today_key] = cup_no - 1 if filled and cup_no == today_count else cup_no
            save_water_log(log)
            st.rerun()

    if today_count >= WATER_GOAL_CUPS:
        target.success(f"오늘 목표 {WATER_GOAL_CUPS}컵 달성! 🎉")
    else:
        target.caption(f"오늘 {today_count} / {WATER_GOAL_CUPS}컵 마셨어요")

    streak = compute_water_streak(log)
    if streak > 0:
        target.caption(f"🔥 {streak}일 연속 목표 달성 중!")

    if today_count > 0 and target.button("오늘 기록 초기화", key="water_stamp_reset"):
        log[today_key] = 0
        save_water_log(log)
        st.rerun()
