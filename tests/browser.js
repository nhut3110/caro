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
    if (e.type() === "error") errors.push(e.text().slice(0, 110));
  });
  await p.addInitScript(() => {
    window.fanfares = 0;
    const start = AudioBufferSourceNode.prototype.start;
    AudioBufferSourceNode.prototype.start = function (...args) {
      if (this.buffer?.duration > 3) window.fanfares++;
      return start.apply(this, args);
    };
  });
  return p;
}
const shot = async (p, name) => {
  await p.evaluate(() => document.fonts.ready);
  await p.screenshot({ path: "/tmp/caro-" + name + ".png" });
};
const at = (p, pos) => p.locator('#board [data-cell="' + pos + '"]');
const cell = (p, i) =>
  at(p, typeof i === "number" ? (i % 15) + "," + Math.floor(i / 15) : i);
const play = async (p, i) => {
  await cell(p, i).click();
  if (await p.locator("#bar-confirm").isVisible()) {
    await p.click("#confirm-move");
  }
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
  await a.click("#start-match");
  for (const i of [96, 82, 112, 128, 98, 97, 111, 113, 126, 110])
    await play(a, i);
  await shot(a, "play");
  await a.click("#undo");
  assert.equal(await a.locator("#board .mark").count(), 9);
  await a.click("#back");
  await a.click("#stay");
  await a.click("#back");
  await a.click("#exit");
  await b.tap("#bot");
  await b.waitForSelector('[data-bot-level="hard"]');
  await b.tap('[data-bot-level="hard"]');
  await b.tap("#start-match");
  // Verify mobile board fills viewport height and cells are touch-friendly (>= 32px)
  const mobileBoard = await b.locator("#board").boundingBox();
  const mobileCell = await cell(b, 112).boundingBox();
  console.log("mobile board", mobileBoard, "cell", mobileCell);
  assert.ok(mobileBoard.height > 540, "mobile board should fill screen height");
  assert.ok(mobileCell.width >= 32 && mobileCell.height >= 32, "mobile cells should be >= 32px");
  // First tap previews without placing (2-tap confirm enabled on touch by default)
  await cell(b, 112).tap();
  await b.waitForSelector("#board .pending");
  assert.equal(await b.locator("#board .mark:not(.preview)").count(), 0);
  await b.tap("#confirm-move");
  await b.waitForSelector("#board .o");
  await shot(b, "bot");
  // Test zoom in & out on mobile
  await b.tap("#zoom-in");
  const zoomedCell = await cell(b, 112).boundingBox();
  assert.ok(zoomedCell.width > mobileCell.width, "zoom-in should enlarge cells");
  await b.tap("#zoom-out");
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
  await a.click("#start-match");
  for (const i of [0, 15, 1, 16, 2, 17, 3, 18, 4]) await play(a, i);
  assert.equal(await a.locator(".won").count(), 5);
  await a.waitForSelector("dialog[open] #rematch");
  await a.waitForFunction(() => window.fanfares === 1);
  await a.waitForTimeout(470);
  await shot(a, "win");
  await a.click("#review");
  await a.click("#again");
  await a.click("#rematch");
  assert.equal(await a.locator("#board .mark").count(), 0);
  const box = await a.locator("#board").boundingBox();
  await a.mouse.move(box.x + 40, box.y + 80);
  await a.mouse.down();
  await a.mouse.move(box.x + box.width - 40, box.y + 80, { steps: 8 });
  await a.mouse.up();
  assert.equal(await a.locator("#board .mark").count(), 0);
  await a.click("#locate");
  for (const pos of [
    "0,0",
    "1,1",
    "-1,0",
    "-1,1",
    "-2,0",
    "-2,1",
    "-3,0",
    "-3,1",
    "-4,0",
  ])
    await play(a, pos);
  await a.click("#return");
  assert.equal(await a.evaluate(() => window.fanfares), 2);
  await a.click("#settings");
  await a.click("#set-music");
  await a.click("#dialog-close");
  await a.waitForSelector("dialog[open]", { state: "hidden" });
  await a.click("#local");
  await a.click("#start-match");
  await a.getByText("Lượt của X").waitFor();
  for (const i of [112, 97, 113, 98, 114, 99, 115, 100, 116]) await play(a, i);
  await a.waitForSelector("dialog[open] #rematch");
  assert.equal(await a.evaluate(() => window.fanfares), 2);
  await a.click("#return");
  await a.click("#settings");
  await a.click("#set-music");
  await a.click("#dialog-close");
  await a.waitForSelector("dialog[open]", { state: "hidden" });
  await a.context().setOffline(false);
  console.log("Offline reload, win, bot, undo OK");
  await a.click("#online");
  await a.click("#new");
  await a.waitForSelector("#roomcode");
  await a.waitForSelector("#invite-qr svg");
  const url = a.url();
  await b.goto(url);
  await b.waitForSelector("#match");
  await a.waitForSelector("#roomcode", { state: "hidden" });
  const times = [];
  for (const [k, i] of [
    "14,7",
    "14,6",
    "15,7",
    "15,6",
    "16,7",
    "16,6",
    "17,7",
    "17,6",
    "18,7",
  ].entries()) {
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
  await a.waitForSelector("dialog[open] #rematch");
  await b.waitForSelector("dialog[open] #rematch");
  await b.waitForTimeout(320);
  await shot(b, "lose");
  await size(b, 667, 375);
  assert.ok(
    await b
      .locator("dialog")
      .evaluate((el) => el.clientHeight >= el.scrollHeight),
  );
  await size(b, 390, 844);
  assert.equal(await a.evaluate(() => window.fanfares), 3);
  await a.click("#rematch");
  await b.getByText("Đối thủ muốn tái đấu").waitFor();
  assert.equal(await b.evaluate(() => window.fanfares), 0);
  await b.click("#rematch");
  await b.getByText("Đến lượt bạn").waitFor();
  await a.getByText("Lượt đối thủ").waitFor();
  assert.equal(await a.locator("dialog[open]").count(), 0);
  assert.equal(await b.locator("#board .mark").count(), 0);
  await play(b, 112);
  await a.waitForSelector("#board .last .x");
  await a.click("#locate");
  assert.equal(
    await a.locator("#board .last").getAttribute("data-cell"),
    "7,7",
  );
  await a.click("#back");
  await a.click("#exit");
  await b.getByText("Phòng đã đóng").waitFor();
  assert.deepEqual(errors, []);
  console.log("Online moves, reload, rematch and close OK");
} finally {
  console.log(errors);
  await browser.close();
}
