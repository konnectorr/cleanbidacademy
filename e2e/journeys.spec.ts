import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

function localDemoPassword(email: string): string {
  const text = readFileSync(".data/demo-credentials.txt", "utf8");
  const line = text.split("\n").find((row) => row.startsWith(`${email} `));
  if (!line) throw new Error(`Missing local demo credentials for ${email}`);
  return line.slice(email.length + 1).trim();
}

test("homepage and free tools", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: /Start a cleaning business/i })).toBeVisible();
  await page.goto("/tools/commercial-bid-calculator");
  await expect(page.getByText(/Recommended monthly bid/i)).toBeVisible();
  await page.goto("/reviews");
  await expect(page.getByText(/No reviews have been published yet/i)).toBeVisible();
});

test("quiz recommends a course", async ({ page }) => {
  await page.goto("/course-quiz");
  await page.getByLabel("Still deciding").check();
  await page.getByLabel("First clients").check();
  await page.getByLabel("Evenings").check();
  await page.getByLabel("Free only").check();
  await page.getByRole("button", { name: /See my recommendation/i }).click();
  await expect(page.getByText(/Recommended:/i)).toBeVisible();
});

test("student can log in and open a starter lesson", async ({ page }) => {
  await page.goto("/");
  await page.goto("/login");
  await page.locator('input[name="email"]').fill("student@cleanbid.local");
  await page.locator('input[name="password"]').fill(localDemoPassword("student@cleanbid.local"));
  await page.getByRole("button", { name: "Log in" }).click();
  await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible({ timeout: 20000 });
  await page.goto("/dashboard/lessons");
  await expect(page.getByRole("heading", { name: "Lessons" })).toBeVisible();
});

test("certificate verification states", async ({ page }) => {
  await page.goto("/verify?id=CB-DEMOVALID");
  await expect(page.getByText(/This certificate is valid/i)).toBeVisible();
  await page.goto("/verify?id=CB-DEMOREVOKE");
  await expect(page.getByText("This certificate was revoked.")).toBeVisible();
  await page.goto("/verify?id=CB-NOTREAL");
  await expect(page.getByText(/No certificate matches/i)).toBeVisible();
});

test("sandbox checkout can be opened", async ({ page }) => {
  await page.goto("/checkout?product=essentials");
  await expect(page.getByRole("heading", { name: "Checkout" })).toBeVisible();
  await expect(page.getByRole("button", { name: "Continue to sandbox payment" })).toBeVisible();
});
