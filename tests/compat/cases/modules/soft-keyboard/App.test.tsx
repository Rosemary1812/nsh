import { expect, open, test } from "nsh/test";

for (const platform of ["ios", "android"] as const) {
  test(`software keyboard typing, clearing and Return on ${platform}`, async () => {
    const app = await open("./App.tsx", { platform });
    await app.softKeyboard(true);
    expect(app.texts()).toContain("Frame: 300 / 250");
    await app.type("id:field", "hello");
    expect(app.texts()).toContain("Input: none");
    expect(app.texts()).toContain("Value: [hello]");

    await app.press("id:touch");
    await app.clear("id:field");
    expect(app.texts()).toContain("Value: []");
    expect(app.texts()).toContain("Shortcuts: 0");
    expect(app.texts()).toContain("Input: pointer");
    await app.submit("id:keep");
    expect(app.texts()).toContain("Frame: 300 / 250");
    await app.submit("id:field");
    expect(app.texts()).toContain("Submitted: 1");
    expect(app.texts()).toContain("Frame: 0 / 250");
    expect(app.texts()).toContain("Input: pointer");

    await app.type("id:field", "again");
    expect(app.texts()).toContain("Frame: 300 / 250");
    await app.keyboard.press("mod+a");
    expect(app.texts()).toContain("Shortcuts: 1");
    await app.keyboard.press("a");
    expect(app.texts()).toContain("Frame: 300 / 250");
    expect(app.texts()).toContain("Input: keyboard");
    await app.keyboard.press("enter");
    expect(app.texts()).toContain("Input: keyboard");
    expect(app.texts()).toContain("Submitted: 2");
    expect(app.texts()).toContain("Frame: 0 / 250");
  });
}

test("hiding the simulated keyboard restores hardware typing", async () => {
  const app = await open("./App.tsx", { platform: "ios" });
  await app.press("id:touch");
  await app.softKeyboard(true);
  await app.setViewport(320, 240);
  expect(app.texts()).toContain("Frame: 240 / 250");
  await app.press("id:dismiss");
  expect(app.texts()).toContain("Frame: 0 / 250");
  await app.type("id:field", "soft");
  expect(app.texts()).toContain("Frame: 240 / 250");
  await app.softKeyboard(false);
  expect(app.texts()).toContain("Frame: 0 / 250");
  await app.type("id:field", "hard");
  expect(app.texts()).toContain("Input: keyboard");
  expect(app.texts()).toContain("Frame: 0 / 250");
});


test("software Return blurs the field once and refocusing opens the keyboard", async () => {
  const app = await open("./App.tsx", { platform: "ios" });
  await app.softKeyboard(true);
  await app.type("id:field", "a");
  expect(app.texts()).toContain("Focus: 1 / 0");
  await app.submit("id:field");
  expect(app.texts()).toContain("Focus: 1 / 1");
  await app.type("id:field", "b");
  expect(app.texts()).toContain("Focus: 2 / 1");
  expect(app.texts()).toContain("Frame: 300 / 250");
});


test("changing a focused field's readonly state updates the keyboard", async () => {
  const app = await open("./App.tsx");
  await app.softKeyboard(true);
  await app.type("id:field", "editable");
  await app.press("id:readonly");
  expect(app.texts()).toContain("Frame: 0 / 250");
  expect(app.texts()).toContain("Focus: 1 / 0");
  await app.press("id:readonly");
  expect(app.texts()).toContain("Frame: 300 / 250");
  expect(app.texts()).toContain("Focus: 1 / 0");
});

test("a zero-height viewport preserves software keyboard visibility", async () => {
  const app = await open("./App.tsx");
  await app.softKeyboard(true);
  await app.setViewport(320, 0);
  await app.setViewport(320, 240);
  expect(app.texts()).toContain("Frame: 240 / 250");
  await app.softKeyboard(false);
  await app.setViewport(320, 0);
  await app.setViewport(320, 240);
  expect(app.texts()).toContain("Frame: 0 / 250");
});
