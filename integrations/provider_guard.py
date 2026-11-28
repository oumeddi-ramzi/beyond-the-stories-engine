"""Fail-closed activation checks for external media providers.

This module performs local configuration checks only. It never sends requests.
A future provider client must call require_provider_approval() immediately
before constructing or sending any network request.
"""
from __future__ import annotations

import json
import os
from pathlib import Path
from typing import Mapping

ROOT = Path(__file__).resolve().parents[1]
PROVIDER_CONFIG = ROOT / "config" / "providers.json"


class ProviderDisabledError(RuntimeError):
    """Raised when a provider is not explicitly authorized."""


def _load_config() -> dict:
    try:
        return json.loads(PROVIDER_CONFIG.read_text(encoding="utf-8"))
    except (OSError, json.JSONDecodeError) as exc:
        raise ProviderDisabledError("Provider configuration unavailable; refusing to proceed.") from exc


def require_provider_approval(
    provider_key: str,
    environ: Mapping[str, str] | None = None,
) -> dict:
    """Validate local opt-ins and return provider config; never performs I/O."""
    env = os.environ if environ is None else environ
    config = _load_config()

    if config.get("mode") != "API_ENABLED":
        raise ProviderDisabledError("Configuration-only mode: provider API calls are disabled.")
    if config.get("api_calls_enabled") is not True:
        raise ProviderDisabledError("Global provider API switch is disabled.")
    if env.get("ALLOW_PROVIDER_API_CALLS") != "YES":
        raise ProviderDisabledError(
            "No API call was made. Explicitly approve provider API usage before setting "
            "ALLOW_PROVIDER_API_CALLS=YES for an authorized run."
        )

    provider = config.get("providers", {}).get(provider_key)
    if not isinstance(provider, dict) or provider.get("enabled") is not True:
        raise ProviderDisabledError(f"Provider '{provider_key}' is not enabled in config.")

    return provider
