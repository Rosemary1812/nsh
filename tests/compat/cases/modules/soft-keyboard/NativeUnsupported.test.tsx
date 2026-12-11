import { expect, open, test } from "nsh/test";

test("real targets report unsupported for simulated keyboards", async () => {
  const app = await open("./App.tsx");
  await expect(() => app.softKeyboard(true)).rejects.toMatchObject({ code: "ERR_NSH_TEST_UNSUPPORTED" });
});
