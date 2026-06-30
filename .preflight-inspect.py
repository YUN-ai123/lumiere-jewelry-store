from playwright.sync_api import sync_playwright

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    page = browser.new_page()
    response = page.goto("http://127.0.0.1:3000/", wait_until="networkidle")
    print(f"status={response.status if response else None}")
    print(f"url={page.url}")
    print(f"title={page.title()!r}")
    print(f"lang={page.locator('html').get_attribute('lang')!r}")
    print(f"body_start={page.locator('body').inner_text()[:300]!r}")
    browser.close()
