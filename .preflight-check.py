import re
from playwright.sync_api import sync_playwright, expect

BASE_URL = "http://127.0.0.1:3000"
CHINESE = re.compile(r"[\u4e00-\u9fff]")
USD = re.compile(r"^\$\d+\.\d{2}$")


def open_english_page(page, path):
    page.goto(f"{BASE_URL}{path}", wait_until="networkidle")
    visible_text = page.locator("body").inner_text()
    assert not CHINESE.search(visible_text), f"Visible Chinese found at {path}"
    return visible_text


with sync_playwright() as playwright:
    browser = playwright.chromium.launch(headless=True)
    context = browser.new_context(viewport={"width": 1440, "height": 1000})
    page = context.new_page()
    errors = []
    page.on("console", lambda message: errors.append(f"console: {message.text}") if message.type == "error" else None)
    page.on("pageerror", lambda error: errors.append(f"pageerror: {error}"))

    home_text = open_english_page(page, "/")
    assert page.locator("html").get_attribute("lang") == "en"
    assert "Jewelry for Everyday Rituals" in page.title()
    description = page.locator('meta[name="description"]').get_attribute("content") or ""
    assert description and not CHINESE.search(description)
    for label in ["All Jewelry", "Necklaces", "Earrings", "Gifts", "Story"]:
        expect(page.get_by_role("link", name=label).first).to_be_attached()
    for label in ["New Arrivals", "Gifts with Meaning"]:
        assert label in home_text
    assert "FAQ" in home_text
    assert not CHINESE.search(page.locator("footer").inner_text())

    context.clear_cookies()
    page.evaluate("localStorage.clear()")
    page.reload(wait_until="networkidle")
    page.get_by_role("button", name=re.compile(r"Cart, 0 items")).click()
    expect(page.get_by_text("Your cart is empty", exact=True)).to_be_visible()
    page.get_by_role("button", name="Close cart").last.click()

    catalog_text = open_english_page(page, "/products")
    for label in ["All Jewelry", "Necklaces", "Earrings", "Rings", "Bracelets", "Sort by"]:
        assert label in catalog_text
    price_texts = page.locator(".product-price strong").all_inner_texts()
    assert price_texts and all(USD.match(price) for price in price_texts), price_texts
    product_paths = page.locator('.product-card h3 a').evaluate_all(
        "links => [...new Set(links.map(link => new URL(link.href).pathname))]"
    )
    assert len(product_paths) == 6, product_paths

    for path in product_paths:
        detail_text = open_english_page(page, path)
        for label in ["Why You’ll Love It", "Materials & Craft", "Size & Fit", "Styling Notes", "Care Instructions", "Shipping & Returns", "Add to Cart"]:
            assert label in detail_text, f"Missing {label} at {path}"
        assert page.get_by_text(USD).count() > 0, f"Missing USD price at {path}"

    open_english_page(page, product_paths[0])
    page.get_by_role("button", name="Add to Cart").click()
    expect(page.get_by_role("status")).to_contain_text("added to your cart")
    page.get_by_role("button", name="View Cart").click()
    cart = page.get_by_role("dialog", name="Shopping cart")
    expect(cart).to_be_visible()
    assert not CHINESE.search(cart.inner_text())
    expect(cart.get_by_text("Subtotal", exact=True)).to_be_visible()
    assert USD.match(page.locator(".subtotal strong").inner_text())
    cart.get_by_role("button", name="Checkout", exact=True).click()
    expect(cart.get_by_role("status")).to_contain_text("Shopify or Stripe")

    mobile = browser.new_context(viewport={"width": 390, "height": 844})
    mobile_page = mobile.new_page()
    mobile_errors = []
    mobile_page.on("console", lambda message: mobile_errors.append(f"console: {message.text}") if message.type == "error" else None)
    mobile_page.on("pageerror", lambda error: mobile_errors.append(f"pageerror: {error}"))
    open_english_page(mobile_page, "/")
    mobile_page.get_by_role("button", name="Open menu").click()
    expect(mobile_page.locator(".menu-panel")).to_be_visible()
    assert not CHINESE.search(mobile_page.locator(".menu-panel").inner_text())
    assert mobile_page.evaluate("document.documentElement.scrollWidth <= window.innerWidth + 1")

    assert not errors, "Desktop browser errors: " + " | ".join(errors)
    assert not mobile_errors, "Mobile browser errors: " + " | ".join(mobile_errors)
    mobile.close()
    context.close()
    browser.close()

print("PASS: English pages, USD prices, metadata, cart, footer, navigation, FAQ, product details, and mobile menu.")
