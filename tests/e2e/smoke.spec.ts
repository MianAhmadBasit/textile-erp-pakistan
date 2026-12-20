import { test, expect } from "@playwright/test";
import { loadEnvConfig } from "@next/env";
import { getSupabaseEnv } from "../../src/lib/supabase/env";

// Load the same .env files the Next dev server uses, so tests match its mode.
loadEnvConfig(process.cwd());
const supabaseConfigured = getSupabaseEnv().configured;

test("landing page shows Textile ERP brand", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Textile ERP" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Sign in" })).toBeVisible();
});

test("unauthenticated visitor is sent to sign in", async ({ page, context }) => {
  test.skip(!supabaseConfigured, "Supabase not configured: shell is open by design");
  // A forged Supabase-looking cookie must not bypass the login redirect.
  await context.addCookies([{ name: "sb-forged-auth-token", value: "x", url: "http://127.0.0.1:3000" }]);
  await page.goto("/dashboard");
  await expect(page).toHaveURL(/\/login\?next=%2Fdashboard/);
  await expect(page.getByRole("button", { name: "Sign in" })).toBeVisible();
});

test("dashboard shell loads without fake KPI numbers", async ({ page }) => {
  test.skip(supabaseConfigured, "Requires sign-in when Supabase is configured");
  await page.goto("/dashboard");
  await expect(page.getByRole("heading", { name: "Executive dashboard" })).toBeVisible();
  await expect(page.getByText("No data yet").first()).toBeVisible();
});

test("health endpoint responds", async ({ request }) => {
  const response = await request.get("/api/health");
  expect(response.ok()).toBeTruthy();
  const body = await response.json();
  expect(body.ok).toBe(true);
  expect(body.currency).toBe("PKR");
});

test("sign-in and sign-up pages link to each other", async ({ page }) => {
  await page.goto("/login");
  await page.getByRole("link", { name: "Create an account" }).click();
  await expect(page).toHaveURL(/\/signup$/);
  await expect(page.getByRole("button", { name: "Create account" })).toBeVisible();
  await page.getByRole("link", { name: "Sign in" }).click();
  await expect(page).toHaveURL(/\/login$/);
});

test("sign-up shows validation errors before contacting the server", async ({ page }) => {
  await page.goto("/signup");
  await page.getByLabel("Full name").fill("Ahmed Raza");
  await page.getByLabel("Email").fill("ahmed@example.com");
  await page.getByLabel("Password", { exact: true }).fill("strongpass1");
  await page.getByLabel("Confirm password").fill("different1");
  await page.getByRole("button", { name: "Create account" }).click();
  await expect(page.getByRole("alert").filter({ hasText: "Passwords do not match" })).toBeVisible();
  await expect(page).toHaveURL(/\/signup$/);
});

test("sign-in shows the account-created message after sign-up", async ({ page }) => {
  await page.goto("/login?registered=confirm");
  await expect(page.getByRole("status")).toContainText("Check your email");
});
