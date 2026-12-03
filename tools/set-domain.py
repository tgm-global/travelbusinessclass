#!/usr/bin/env python3
"""Replace the placeholder domain and brand name in static SEO text
(canonical URLs, sitemap.xml, robots.txt, llms.txt, <title>, meta tags).

Usage:  python3 tools/set-domain.py https://www.yourdomain.com "Your Company Name"

Everything else (phone, WhatsApp, email, address, logo, social, affiliate link,
form key) is controlled live from config.js - no script needed.
"""
import sys, os, glob
if len(sys.argv) < 2:
    sys.exit(__doc__)
new_domain = sys.argv[1].rstrip("/")
new_brand = sys.argv[2] if len(sys.argv) > 2 else None
OLD_DOMAIN, OLD_BRAND = "https://www.example.com", "SkyClass Travels"
root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
files = glob.glob(os.path.join(root, "*.html")) + [os.path.join(root, f) for f in ("sitemap.xml", "robots.txt", "llms.txt")]
for f in files:
    s = open(f, encoding="utf-8").read()
    s = s.replace(OLD_DOMAIN, new_domain)
    if new_brand: s = s.replace(OLD_BRAND, new_brand)
    open(f, "w", encoding="utf-8").write(s)
print("Updated", len(files), "files.")
if new_brand:
    print("Also set company in config.js and, in assets/js/main.js, change STATIC_BRAND to:", repr(new_brand))
