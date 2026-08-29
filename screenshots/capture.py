import sys
from playwright.sync_api import sync_playwright

URL = "http://localhost:5174/"
OUT = "/home/claude/veloop-exchange-center/screenshots"

def block_fonts(route):
    route.abort()

def shot(page, name, width, height, full_page=True):
    page.set_viewport_size({"width": width, "height": height})
    page.wait_for_timeout(400)
    page.screenshot(path=f"{OUT}/{name}.png", full_page=full_page)
    print("saved", name)

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/opt/pw-browsers/chromium")
    context = browser.new_context()
    page = context.new_page()
    page.route("**://fonts.g*/**", block_fonts)
    page.goto(URL, wait_until="networkidle")
    page.wait_for_timeout(600)

    # Desktop 1920+
    shot(page, "01-desktop-1920", 1920, 1080)
    # Laptop
    shot(page, "02-laptop-1440", 1440, 900)
    # Tablet
    shot(page, "03-tablet-834", 834, 1194)
    # Mobile
    shot(page, "04-mobile-390", 390, 844)
    # Mobile 320px+ minimum
    shot(page, "05-mobile-320", 320, 700)

    # Exchange cards close-up (Available Conversions section)
    page.set_viewport_size({"width": 1440, "height": 900})
    page.wait_for_timeout(300)
    section = page.locator("section[aria-labelledby='available-conversions-heading']")
    section.scroll_into_view_if_needed()
    page.wait_for_timeout(300)
    section.screenshot(path=f"{OUT}/06-exchange-cards.png")
    print("saved 06-exchange-cards")

    # Confirmation modal
    convert_btn = page.get_by_role("button", name="Convert Rewards").first
    convert_btn.scroll_into_view_if_needed()
    convert_btn.click()
    page.wait_for_timeout(500)
    page.screenshot(path=f"{OUT}/07-confirmation-modal.png")
    print("saved 07-confirmation-modal")

    # Successful conversion
    confirm_btn = page.get_by_role("button", name="Confirm Conversion")
    confirm_btn.click()
    page.wait_for_timeout(1800)
    page.screenshot(path=f"{OUT}/08-successful-conversion.png")
    print("saved 08-successful-conversion")

    browser.close()
