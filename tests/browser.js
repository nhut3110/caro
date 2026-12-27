import { chromium } from "playwright-core";
import assert from "node:assert/strict";
const origin = process.env.URL || "http://127.0.0.1:4191";
const browser = await chromium.launch({ channel: "chrome", headless: true });
const errors = [];
async function page(mobile = false) {
  const p = await browser.newPage({
    viewport: mobile
      ? { width: 390, height: 844 }
      : { width: 1280, height: 800 },
    hasTouch: mobile,
    isMobile: mobile,
  });
  p.setDefaultTimeout(10000);
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (e) => {
    if (e.type() === "error") console.error(e.text().slice(0, 110));
  });
  return p;
}
const shot = async (p, name) => {
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: "/tmp/caro-" + name + ".png" });
};
const cell = (p, i) => p.locator("#board button").nth(i);
const play = async (p, i) => {
  await cell(p, i).click();
};
async function size(p, width, height) {
  await p.setViewportSize({ width, height });
  const [w, h] = await p.evaluate(() => [
    document.documentElement.scrollWidth,
    document.documentElement.scrollHeight,
  ]);
  console.log(width, height, "=>", w, h);
  assert.ok(w <= width && h <= height);
}
try {
  const a = await page(),
    b = await page(true);
  await Promise.all([a.goto(origin), b.goto(origin)]);
  await shot(a, "desk");
  await shot(b, "mobile");
  await a.click("#local");
  for (const i of [96, 82, 112, 128, 98, 97, 111, 113, 126, 110])
    await play(a, i);
  await shot(a, "play");
  await a.click("#undo");
  assert.equal(await a.locator("#board .mark").count(), 9);
  await a.click("#back");
  await a.click("#exit");
  await b.tap("#bot");
  await cell(b, 112).tap();
  await b.waitForSelector("#board .o");
  await shot(b, "bot");
  await b.tap("#undo");
  assert.equal(await b.locator("#board .mark").count(), 0);
  for (const pair of [
    [320, 568],
    [375, 667],
    [844, 390],
    [667, 375],
    [768, 1024],
  ])
    await size(b, ...pair);
  await b.click("#back");
  for (const pair of [
    [320, 568],
    [375, 667],
    [844, 390],
    [667, 375],
    [768, 1024],
    [390, 844],
  ])
    await size(b, ...pair);
  await a.evaluate(() => navigator.serviceWorker.ready.then(() => true));
  await a.context().setOffline(true);
  await a.reload();
  await a.click("#local");
  for (const i of [0, 15, 1, 16, 2, 17, 3, 18, 4]) await play(a, i);
  assert.equal(await a.locator(".won").count(), 5);
  await a.click("#again");
  await a.click("#back");
  await a.context().setOffline(false);
  console.log("Offline reload, win, bot, undo OK");
  await a.click("#online");
  await a.click("#new");
  await a.waitForSelector("#roomcode");
  const url = a.url();
  await b.goto(url);
  await b.waitForSelector("#match");
  await a.waitForSelector("#roomcode", { state: "hidden" });
  const times = [];
  for (const [k, i] of [112, 97, 113, 98, 114, 99, 115, 100, 116].entries()) {
    const [p, q] = k % 2 ? [b, a] : [a, b];
    const t = Date.now();
    await play(p, i);
    await cell(q, i).locator(".mark").waitFor();
    times.push(Date.now() - t);
    if (k === 2) {
      await b.reload();
      await b.waitForSelector("#board .x");
      assert.equal(await b.locator("#board .mark").count(), 3);
    }
  }
  console.log("peer latency ms", times);
  await a.click("#again");
  await b.getByText("Đối thủ muốn tái đấu").waitFor();
  await b.click("#again");
  await b.getByText("Đến lượt bạn").waitFor();
  await a.getByText("Lượt đối thủ").waitFor();
  await a.click("#back");
  await a.click("#exit");
  await b.getByText("Phòng đã đóng").waitFor();
  assert.deepEqual(errors, []);
  console.log("Online moves, reload, rematch and close OK");
} finally {
  console.log(errors);
  await browser.close();
}
