const { chromium } = require('playwright');

(async () => {

    // Launch Browser
    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    // Go to HAR login
    await page.goto('https://www.har.com/login');

    // Wait for user to login manually
    console.log("Please log into HAR manually...");
    await page.waitForTimeout(20000);

    // Navigate to saved search results page
    console.log("Navigating to saved search...");
    await page.goto('https://matrix.harmls.com/Matrix/Results.aspx?c=H4sIAAAAAAAEAItWsjSxsFTSUTIGYhBtaGBgYGxmaGGGys4rzckhl1AyNQAaZkCZIfQllAyp4FqltOjDUw*vQTcpFgC1S45VdAEAAA))'); // your real link

    // Wait for MLS table rows to load
    await page.waitForSelector('td a[data-mtx-track*="Results"]');

    // Get all MLS links
    const mlsLinks = await page.$$('td a[data-mtx-track*="Results"]');

    console.log("FOUND MLS LINKS:", mlsLinks.length);

    // Click the first MLS link
    await mlsLinks[0].click();

    // Wait for TAX tab to appear
    await page.waitForSelector('a:has-text("Tax")');
    await page.click('a:has-text("Tax")');

    // Scrape owner information section
    const taxContent = await page.locator('body').innerText();
    console.log("RAW TAX PAGE:", taxContent);

    // Close browser
    await browser.close();

})();
