const puppeteer = require('puppeteer');

let page;
let browser;

beforeAll(async () => {
  browser = await puppeteer.launch();
});

afterAll(async () => {
  await browser.close();
});

beforeEach(async () => {
  page = await browser.newPage();
});

afterEach(async () => {
  await page.close();
});

describe("Github page tests", () => {

  beforeEach(async () => {
  await page.goto("https://github.com/team", { timeout: 30000 });
});
  
  test("The h1 header content'", async () => {
    const firstLink = await page.$("header div div a");
    await firstLink.click();
    await page.waitForSelector('h1');
    const title2 = await page.title();
    expect(title2).toEqual('GitHub · Build and ship software on a single, collaborative platform · GitHub');
  }, 20000);

  test("The first link attribute", async () => {
    const actual = await page.$eval("a", link => link.getAttribute('href'));
    expect(actual).toEqual("#start-of-content");
  }, 5000);

  test("The page contains Sign in button", async () => {
    const btnSelector = ".btn-large-mktg.btn-mktg";
    await page.waitForSelector(btnSelector, {
      visible: true,
      timeout: 5000
    });
    const actual = await page.$eval(btnSelector, link => link.textContent);
    expect(actual).toContain("Get started with Team");
  }, 8000);
});

  describe("GitHub Other Pages Tests", () => {
  test("GitHub Pricing Page Title", async () => {
    await page.goto("https://github.com/pricing", { timeout: 30000 });
    const title = await page.title();
    expect(title).toContain("Pricing");
  }, 10000);

  test("GitHub Features Page Title", async () => {
    await page.goto("https://github.com/features", { timeout: 30000 });
    const title = await page.title();
    expect(title).toContain("Features");
  }, 10000);

  test("GitHub Blog Page Title", async () => {
    await page.goto("https://github.blog", { timeout: 30000 });
    const title = await page.title();
    expect(title).toContain("Blog");
  }, 10000);
});