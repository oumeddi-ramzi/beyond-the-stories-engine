"""Local tests for provider activation guards; no network is used."""
from __future__ import annotations

import unittest
from unittest.mock import patch

from integrations.provider_guard import ProviderDisabledError, require_provider_approval


class ProviderGuardTests(unittest.TestCase):
    def test_default_configuration_blocks_calls(self) -> None:
        with patch.dict("os.environ", {"ALLOW_PROVIDER_API_CALLS": "YES"}, clear=True):
            with self.assertRaises(ProviderDisabledError):
                require_provider_approval("narration")

    def test_missing_explicit_environment_approval_blocks(self) -> None:
        with patch.dict("os.environ", {}, clear=True):
            with self.assertRaises(ProviderDisabledError):
                require_provider_approval("captions")


if __name__ == "__main__":
    unittest.main()
