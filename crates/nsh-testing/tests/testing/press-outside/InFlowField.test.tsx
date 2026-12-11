import { expect, open, test } from "nsh/test";

test("a secondary click on a field notifies the view and leaves the field's menu to AppKit", async () => {
  const app = await open("./InFlow.tsx", { platform: "macos" });
  await app.rightClick("id:field");
  expect(app.shows("Outside presses: 1")).toBe(true);
  expect(app.shows("Parent menus: 0")).toBe(true);
});

test("a secondary click on a field inside the observer stays inside", async () => {
  const app = await open("./InFlow.tsx", { platform: "macos" });
  await app.rightClick("id:inside-field");
  expect(app.shows("Outside presses: 0")).toBe(true);
});
