"""Load the market holiday calendars of every year that has a file.

The configured path points at one year's file (market_holidays_2026.json). Every file named
market_holidays_YYYY.json in the same directory is read as well and the closures are merged per
market, so covering a new year only needs its file to be put next to the others.

A year without a file cannot be judged: every holiday in it would look like a missing trading day.
Callers check the returned set of years and report the missing calendar instead of listing gaps.
"""
import json
import re
from pathlib import Path

YEAR_FILE = re.compile(r"^market_holidays_(\d{4})\.json$")


def load(path):
    """Return (calendar, years). calendar = {market: {"closures": [...]}} merged over all year files."""
    configured = Path(path)
    files = {int(m.group(1)): f for f in configured.parent.iterdir() for m in [YEAR_FILE.match(f.name)] if m}
    sources = [files[year] for year in sorted(files)]
    if not YEAR_FILE.match(configured.name):
        sources.append(configured)  # a file with another name is still read; its years come from its dates
    calendar, years = {}, set(files)
    for source in sources:
        with open(source, encoding="utf-8") as f:
            data = json.load(f)
        for market, value in data.items():
            if not (isinstance(value, dict) and "closures" in value):
                continue
            calendar.setdefault(market, {"closures": []})["closures"].extend(value["closures"])
            if source == configured and not YEAR_FILE.match(configured.name):
                years.update(int(d[:4]) for c in value["closures"] for d in ([c["date"]] if "date" in c else c["range"]))
    if not calendar:
        raise FileNotFoundError(f"no holiday calendar found at {configured}")
    return calendar, years


def missing_message(year):
    return f"CALENDAR-MISSING {year} (add market_holidays_{year}.json next to the other years; gap check skipped)"
