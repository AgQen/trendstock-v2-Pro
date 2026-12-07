"""Shared OpenAI Responses API adapter; no API key is stored in source."""
from collectors.token_logger import log_usage

DEFAULT_MODEL = "gpt-5.4-mini"


def request(model, system, user, category="daily_analysis", max_tokens=16000,
            note=None, json_object=True, client=None):
    if client is None:
        from openai import OpenAI
        client = OpenAI(timeout=150.0, max_retries=1)
    kwargs = dict(model=model, instructions=system, input=user,
                  max_output_tokens=max_tokens, store=False)
    if json_object:
        kwargs["text"] = {"format": {"type": "json_object"}}
        kwargs["instructions"] += "\nReturn a valid JSON object only."
    resp = client.responses.create(**kwargs)
    usage = resp.usage
    if usage:
        try:
            cached = getattr(getattr(usage, "input_tokens_details", None), "cached_tokens", 0) or 0
            cost = log_usage(category, model, usage.input_tokens, usage.output_tokens, cached, note)
            print(f"  [TOKEN] {category} in={usage.input_tokens} out={usage.output_tokens} estimated ${cost:.4f}")
        except Exception as exc:
            print(f"  [WARN] token log failed: {type(exc).__name__}")
    if resp.status != "completed" or not resp.output_text.strip():
        raise RuntimeError(f"OpenAI response not usable: {resp.status}")
    return resp
