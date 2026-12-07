import unittest
from unittest.mock import Mock, patch
from types import SimpleNamespace
from llm.openai_client import request

class OpenAIClientTest(unittest.TestCase):
    def test_json_request_and_usage(self):
        client = Mock()
        client.responses.create.return_value = SimpleNamespace(status="completed", output_text='{"ok":true}', usage=SimpleNamespace(input_tokens=100, output_tokens=20, input_tokens_details=SimpleNamespace(cached_tokens=10)))
        with patch("llm.openai_client.log_usage", return_value=0.001) as log:
            response = request("gpt-5.4-mini", "system", "user", client=client)
        self.assertEqual(response.output_text, '{"ok":true}')
        kwargs = client.responses.create.call_args.kwargs
        self.assertEqual(kwargs["text"], {"format":{"type":"json_object"}})
        self.assertFalse(kwargs["store"])
        log.assert_called_once_with("daily_analysis", "gpt-5.4-mini", 100, 20, 10, None)

    def test_incomplete_rejected(self):
        client = Mock()
        client.responses.create.return_value = SimpleNamespace(status="incomplete", output_text="partial", usage=None)
        with self.assertRaises(RuntimeError):
            request("gpt-5.4-mini", "system", "user", client=client)
