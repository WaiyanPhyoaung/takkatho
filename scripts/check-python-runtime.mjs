// Called from check-runtime.mjs on /python/module-1 with CHECK_PYTHON=1.
// The test intentionally makes one failed request, then downloads Pyodide from the CDN.
export async function checkPythonRuntime(page, assert) {
  const editor = page.getByRole("textbox", { name: "Python code editor" });
  const run = page.getByRole("button", { name: /Run Python/ });
  const answer = page.locator("details").filter({ hasText: "အဖြေနှင့် စစ်ဆေးချက်" });
  // Expressive Code renders each line separately, without newline characters.
  const source = (await answer.locator("pre .ec-line").allTextContents()).join("\n");
  assert(source.includes("delivery_fee"), "Found the published Python answer");

  await page.route("**/pyodide.mjs", (route) => route.abort(), { times: 1 });
  await editor.fill(source);
  await run.click();
  await page.getByText(/အင်တာနက်ချိတ်ဆက်မှုကို စစ်ပြီး Run Python/).waitFor({ timeout: 5000 });
  assert(await run.isEnabled(), "Python download failure allows a retry");

  await run.click();
  await page.getByText("2 / 2 အောင်မြင်ပါတယ်").waitFor({ timeout: 60000 });
  assert(
    await page.getByText("စုစုပေါင်း 5000 ကျပ်", { exact: true }).isVisible(),
    "Published Python answer prints 5000 and passes both checks after retry",
  );

  await editor.fill("print(1)");
  await run.click();
  await page.getByText("0 / 2 အောင်မြင်ပါတယ်").waitFor();
  assert(await page.getByText(/quantity = 3 လို့/).isVisible(), "No Python variables leak between attempts");

  await editor.fill("quantity = 3\ndelivery_fee = 0\ntotal = 5000");
  await run.click();
  await page.getByText("1 / 2 အောင်မြင်ပါတယ်").waitFor();
  assert(await page.getByText(/delivery_fee = 500 လို့/).isVisible(), "Python checks the delivery fee too");

  await editor.fill("print(2");
  await run.click();
  await page.getByText(/စာကြောင်း 1 · SyntaxError/).waitFor();
  assert(
    !(await page.getByText(/အင်တာနက်ချိတ်ဆက်မှုကို စစ်ပြီး Run Python/).isVisible()),
    "Python syntax errors show the source line without a network warning",
  );
}
