import { expect, test } from "@playwright/test";

test("navigate from the homepage to a project", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Jude Hosmer" })).toBeVisible();
  await page.getByRole("navigation").getByRole("link", { name: "Projects" }).click();
  await expect(page).toHaveURL("/projects");
  await page.getByRole("link", { name: /Atlas/ }).click();
  await expect(page).toHaveURL("/projects/atlas");
  await expect(page.getByRole("heading", { level: 1 })).toContainText("Atlas");
});

test("filter skills and display their icons", async ({ page }) => {
  await page.goto("/experience");
  const skills = page.locator("#skills-content");
  await expect(skills.locator("img")).toHaveCount(34);
  await page.getByRole("button", { name: "Backend & APIs" }).click();
  await expect(skills.locator("img")).toHaveCount(7);
  await expect(skills.getByText("OpenAI API", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "All", exact: true }).click();
  await expect(skills.locator("img")).toHaveCount(34);
});

test("contact fields show a single focus border", async ({ page }) => {
  await page.goto("/contact");
  for (const label of ["Name", "Email", "Message"]) {
    const field = page.getByLabel(label, { exact: true });
    await field.focus();
    await expect(field).toBeFocused();
    await expect(field).toHaveCSS("border-top-color", "rgb(154, 180, 245)");
    await expect(field).toHaveCSS("outline-style", "none");
  }
});
