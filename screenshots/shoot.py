import os
from playwright.sync_api import sync_playwright

OUT = "/home/hatch/workspace/calm-down/screenshots"
os.makedirs(OUT, exist_ok=True)

with sync_playwright() as p:
    b = p.chromium.launch()
    # Desktop
    pg = b.new_page(viewport={"width": 1280, "height": 800})
    pg.goto("http://localhost:3000/", wait_until="networkidle")
    pg.wait_for_timeout(2000)
    pg.screenshot(path=f"{OUT}/calm-desktop.png")
    pg.close()
    # Charm 480x480, home view
    pg = b.new_page(viewport={"width": 480, "height": 480})
    pg.goto("http://localhost:3000/", wait_until="networkidle")
    pg.wait_for_timeout(2000)
    pg.screenshot(path=f"{OUT}/calm-charm.png")
    # Charm calm view, after tapping the big button
    try:
        pg.click("#calmBtn", timeout=5000)
        pg.wait_for_timeout(1200)
        pg.screenshot(path=f"{OUT}/calm-charm-calm.png")
    except Exception as e:
        print("calm shot skipped:", e)
    pg.close()
    b.close()
print("done:", sorted(os.listdir(OUT)))
