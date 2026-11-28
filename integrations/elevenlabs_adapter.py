"""ElevenLabs adapter boundary.

No API client or network request is implemented in this setup phase.
"""
from __future__ import annotations

from integrations.provider_guard import require_provider_approval


def check_ready() -> dict:
    """Check local approval state only; does not contact ElevenLabs."""
    return require_provider_approval("narration")
