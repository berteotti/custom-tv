"""Verify an exported backup report before creating a private local archive."""
import argparse
import base64
import hashlib
import json
import os
from pathlib import Path
import sys
import tempfile


def save_backup(report, expected_sha256, destination):
    commands = report.get("commands") if isinstance(report, dict) else None
    if not isinstance(commands, list) or len(commands) != 1 or not isinstance(commands[0], dict):
        raise ValueError("Expected one backup command result.")
    command = commands[0]
    if (command.get("exit_code") != 0 or command.get("timed_out") is not False
            or command.get("stderr") != ""):
        raise ValueError("Backup command failed, timed out or reported an error.")
    encoded = command.get("stdout")
    if not isinstance(encoded, str) or not encoded.strip():
        raise ValueError("Missing backup data.")
    data = base64.b64decode("".join(encoded.splitlines()), validate=True)
    if hashlib.sha256(data).hexdigest() != expected_sha256.lower():
        raise ValueError("Backup SHA-256 mismatch. The transfer may be incomplete.")

    # Publish only a complete file. Linking fails if the destination already exists.
    with tempfile.NamedTemporaryFile(dir=destination.parent) as temp:
        temp.write(data)
        temp.flush()
        os.link(temp.name, destination)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("sha256", help="SHA-256 printed when the backup was created")
    parser.add_argument("destination", type=Path)
    args = parser.parse_args()
    try:
        save_backup(json.load(sys.stdin), args.sha256, args.destination)
    except FileExistsError:
        parser.error(f"Refusing to overwrite {args.destination}.")
    except (ValueError, OSError) as exc:
        parser.error(str(exc))
    print(f"Verified and saved {args.destination}")


if __name__ == "__main__":
    main()
