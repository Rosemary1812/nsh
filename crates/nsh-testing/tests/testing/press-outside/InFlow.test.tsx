import { expect, open, test } from "nsh/test";

test("a click inside reaches its button and a click outside notifies the view once", async () => {
  const app = await open("./InFlow.tsx");
  await app.press("id:inside");
  expect(app.shows("Button presses: 1")).toBe(true);
  expect(app.shows("Outside presses: 0")).toBe(true);
  await app.press("id:outside");
  expect(app.shows("Button presses: 2")).toBe(true);
  expect(app.shows("Outside presses: 1")).toBe(true);
  await app.press("id:inside");
  expect(app.shows("Button presses: 3")).toBe(true);
  expect(app.shows("Outside presses: 1")).toBe(true);
});
