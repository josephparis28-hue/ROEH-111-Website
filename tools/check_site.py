#!/usr/bin/env python3
"""Check local links, anchor targets, navigation state, and quoted prices.

Run from any directory: python tools/check_site.py
No external dependencies are required.
"""

from collections import Counter
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit

ROOT = Path(__file__).resolve().parents[1]


class PageInspector(HTMLParser):
    def __init__(self):
        super().__init__()
        self.refs = []
        self.ids = []
        self.controls = []
        self.current_links = []

    def handle_starttag(self, tag, attrs):
        attributes = dict(attrs)
        if attributes.get("id"):
            self.ids.append(attributes["id"])
        if attributes.get("aria-controls"):
            self.controls.extend(attributes["aria-controls"].split())
        if tag == "a" and attributes.get("aria-current") == "page":
            self.current_links.append(attributes.get("href", ""))
        for attribute in ("href", "src"):
            if attributes.get(attribute):
                self.refs.append((attribute, attributes[attribute]))


def inspect(page):
    inspector = PageInspector()
    inspector.feed(page.read_text(encoding="utf-8"))
    return inspector


def check():
    issues = []
    pages = sorted(ROOT.glob("*.html"))
    inspected = {page: inspect(page) for page in pages}
    reference_count = 0

    for page, page_data in inspected.items():
        duplicates = [value for value, count in Counter(page_data.ids).items() if count > 1]
        if duplicates:
            issues.append(f"{page.name}: duplicate IDs: {', '.join(duplicates)}")

        if len(page_data.current_links) > 1:
            issues.append(f"{page.name}: multiple links marked as current page")
        for value in page_data.current_links:
            if urlsplit(value).path != page.name:
                issues.append(f"{page.name}: incorrect current-page link: {value}")

        for target in page_data.controls:
            if target not in page_data.ids:
                issues.append(f"{page.name}: aria-controls points to missing ID: {target}")

        for attribute, value in page_data.refs:
            if value.startswith(("http:", "https:", "mailto:", "tel:", "data:", "javascript:")):
                continue
            reference_count += 1
            parsed = urlsplit(value)
            location = unquote(parsed.path)
            if location.startswith("/ROEH-111-Website/"):
                location = location[len("/ROEH-111-Website/"):]
            elif location.startswith("/"):
                issues.append(f"{page.name}: unexpected root path {value}")
                continue
            destination = page.parent / location if location else page
            if not destination.is_file():
                issues.append(f"{page.name}: missing {value}")
                continue
            if attribute == "href" and parsed.fragment and destination.suffix.lower() == ".html":
                target_data = inspected.get(destination) or inspect(destination)
                if unquote(parsed.fragment) not in target_data.ids:
                    issues.append(f"{page.name}: missing anchor {value}")

    pricing = (ROOT / "pricing.html").read_text(encoding="utf-8")
    digital = (ROOT / "digital.html").read_text(encoding="utf-8")
    for price in ("$300", "$1,000", "$2,000"):
        if price not in pricing or price not in digital:
            issues.append(f"Digital package price mismatch: {price}")
    for outdated_price in ("$1,095", "$2,695", "$4,995"):
        if outdated_price in pricing or outdated_price in digital:
            issues.append(f"Outdated website package price: {outdated_price}")

    if issues:
        print("FAILED static checks:")
        for issue in issues:
            print(" -", issue)
        return 1

    print(f"PASS: {len(pages)} pages, {reference_count} local references checked.")
    print("PASS: links, anchors, IDs, navigation markers, ARIA targets, and Digital prices.")
    print("Note: this is not a live browser, screen reader, or Formspree delivery test.")
    return 0


if __name__ == "__main__":
    raise SystemExit(check())
