"""Optional OpenAI optimization utilities (not used by daily workflow).
Caching is automatic when eligible; actual savings are not guaranteed.
"""
from llm.openai_client import request, DEFAULT_MODEL


def stage1_filter(client, snapshot_text: str) -> str:
    return request(DEFAULT_MODEL,
                   "Return only a JSON array of up to 8 themes with theme, evidence, tickers.",
                   snapshot_text, max_tokens=2000, json_object=False,
                   note="stage1_filter", client=client).output_text


def stage2_deepdive(client, system_prompt: str, full_context: str) -> str:
    return request(DEFAULT_MODEL, system_prompt, full_context,
                   max_tokens=16000, note="stage2_deepdive", client=client).output_text


def compress_price_movements(moves: list[dict], threshold_pct: float = 2.0) -> list[dict]:
    """1d 변동이 |threshold| 이상인 종목만 LLM 입력에 포함.

    200 종목 → 약 30~50 종목으로 압축 (토큰 75% 감소).
    """
    return [m for m in moves
            if abs(m.get("change_1d_pct") or 0) >= threshold_pct]


def compress_sector_summary(sectors: list[dict], top_n: int = 12) -> list[dict]:
    """1d 평균 기준 상위/하위 N개 섹터만 전달."""
    sorted_secs = sorted(sectors,
                         key=lambda s: abs(s.get("avg_1d_pct") or 0),
                         reverse=True)
    return sorted_secs[:top_n]


