import { expect, open, test } from "nsh/test";

test("a list with quarter-viewport overscan scrolls to its last and first rows", async () => {
  const app = await open("./App.tsx");
  await app.waitFor("First prefetched: 8");
  expect(app.layout("text:Row 0")?.clipped).toBe(false);
  await app.scroll("text:Row 0", 4200);
  await app.waitFor("text:Row 99");
  expect(app.layout("text:Row 99")?.clipped).toBe(false);
  await app.scroll("text:Row 99", -4200);
  await app.waitFor("text:Row 0");
  expect(app.layout("text:Row 0")?.clipped).toBe(false);
});

test("clearing overscan expands the mounted list's prefetch boundary", async () => {
  const app = await open("./App.tsx");
  await app.waitFor("First prefetched: 8");
  await app.press("id:reset-overscan");
  await app.waitFor("First prefetched: 16");
  expect(app.layout("text:Row 0")?.clipped).toBe(false);
});
