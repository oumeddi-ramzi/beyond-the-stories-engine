"""AssemblyAI adapter boundary.

No upload, transcription, API client, or network request is implemented here.
"""
from __future__ import annotations

from integrations.provider_guard import require_provider_approval


def check_ready() -> dict:
    """Check local approval state only; does not contact AssemblyAI."""
    return require_provider_approval("captions")
