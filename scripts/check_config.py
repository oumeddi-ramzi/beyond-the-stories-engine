#!/usr/bin/env python3
"""Validate the channel configuration using only the Python standard library."""

import json
import sys
from pathlib import Path

CONFIG_PATH = Path(__file__).resolve().parents[1] / "config" / "channel.json"


def main() -> int:
    try:
        with CONFIG_PATH.open("r", encoding="utf-8") as config_file:
            config = json.load(config_file)
    except FileNotFoundError:
        print(f"ERROR: Configuration file not found: {CONFIG_PATH}")
        return 1
    except json.JSONDecodeError as error:
        print(f"ERROR: Invalid JSON at line {error.lineno}, column {error.colno}: {error.msg}")
        return 1

    required = ("channel_name", "language", "video_style", "publish_mode")
    missing = [key for key in required if not config.get(key)]
    if missing:
        print("ERROR: Missing required configuration keys: " + ", ".join(missing))
        return 1

    if config["publish_mode"] != "MANUAL_REVIEW":
        print("ERROR: Publishing must remain MANUAL_REVIEW.")
        return 1

    policy = config.get("content_policy", {})
    if policy.get("depict_prophets") is not False:
        print("ERROR: Prophet depiction must remain disabled.")
        return 1
    if policy.get("invented_prophetic_dialogue") is not False:
        print("ERROR: Invented prophetic dialogue must remain disabled.")
        return 1

    print("Configuration is valid.")
    print(f"Channel: {config['channel_name']}")
    print(f"Language: {config['language']}")
    print(f"Publishing: {config['publish_mode']}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
