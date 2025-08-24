import { test, expect } from "@playwright/test"
import { el } from "date-fns/locale/el"

test.describe("Onboarding Form", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/")
  })

  test("should display all form fields", async ({ page }) => {
    await expect(page.getByLabel("First Name *")).toBeVisible()
    await expect(page.getByLabel("Last Name *")).toBeVisible()
    await expect(page.getByLabel("Email Address *")).toBeVisible()
    await expect(page.getByLabel("Phone Number *")).toBeVisible()
    await expect(page.getByText("State *")).toBeVisible()
    await expect(page.getByText("Gender *")).toBeVisible()
    await expect(page.getByLabel("Date of Birth *")).toBeVisible()
    await expect(page.getByLabel("Company (Optional)")).toBeVisible()
    await expect(page.getByRole("button", { name: "Complete Profile" })).toBeVisible()
  })

  test("should show error when First Name is empty", async({page}) => {
    await expect(page.getByLabel("First Name *")).toBeVisible()
    const firstName = page.getByLabel("First Name *")
    await firstName.click()
    await firstName.fill("")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("First name is required")).toBeVisible()
  })

  test("should show error when First Name is too short", async({page}) => {
    await expect(page.getByLabel("First Name *")).toBeVisible()
    const firstName = page.getByLabel("First Name *")
    await firstName.click()
    await firstName.fill("A")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("First name must be at least 2 characters")).toBeVisible()
  })

  test("should show no error when First Name is valid", async({page}) => {
    await expect(page.getByLabel("First Name *")).toBeVisible()
    const firstName = page.getByLabel("First Name *")
    await firstName.click()
    await firstName.fill("Ab")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("First name is required")).not.toBeVisible()
  })

  test("should show error when Last Name is empty", async ({ page }) => {
    await expect(page.getByLabel("Last Name *")).toBeVisible()
    const lastName = page.getByLabel("Last Name *")
    await lastName.click()
    await lastName.fill("")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Last name is required")).toBeVisible()
  })

  test("should show error when Last Name is too short", async ({ page }) => {
    await expect(page.getByLabel("Last Name *")).toBeVisible()
    const lastName = page.getByLabel("Last Name *")
    await lastName.click()
    await lastName.fill("A")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Last name must be at least 2 characters")).toBeVisible()
  })

  test("should show no error Last Name is valid", async ({ page }) => {
    await expect(page.getByLabel("Last Name *")).toBeVisible()
    const lastName = page.getByLabel("Last Name *")
    await lastName.click()
    await lastName.fill("Ab")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Last name is required")).not.toBeVisible()
  })

  test("should show error when Email Address is empty", async ({ page }) => {
    await expect(page.getByLabel("Email Address *")).toBeVisible()
    const email = page.getByLabel("Email Address *")
    await email.click()
    await email.fill("")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Email is required")).toBeVisible()
  })

  test("should show error when Email Address is invalid", async ({ page }, testInfo) => {
    await expect(page.getByLabel("Email Address *")).toBeVisible()
    const email = page.getByLabel("Email Address *")
    await email.click()
    await email.fill("notvalidemail")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    const validationMessage = await email.evaluate(el => el.validationMessage)
    if(testInfo.project.name === "chromium"){
      await expect(validationMessage).toContain("Please include an '@' in the email address.")
    } else if(testInfo.project.name == "firefox"){
      await expect(validationMessage).toContain("Please enter an email address.")
    }else if (testInfo.project.name === "webkit"){
      await expect(validationMessage).toContain("Enter an email address")
    }
  })

  test("should show no error when Email Address is valid", async ({ page }) => {
    await expect(page.getByLabel("Email Address *")).toBeVisible()
    const email = page.getByLabel("Email Address *")
    await email.click()
    await email.fill("email@email.com")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Email is required")).not.toBeVisible()
  })

  test("should show error when phone number is empty", async ({ page }) => {
    await expect(page.getByLabel("Phone Number *")).toBeVisible()
    const phone = page.getByLabel("Phone Number *")
    await phone.click()
    await phone.fill("")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Phone number is required")).toBeVisible()
  })

  test("should show error when phone number is invalid", async ({ page }) => {
    await test.step('check invalid phone number with digits', async() =>{
      await expect(page.getByLabel("Phone Number *")).toBeVisible()
      const phone = page.getByLabel("Phone Number *")
      await phone.click()
      await phone.fill("1234567890")
      await page.getByRole("button", { name: "Complete Profile"}).click()
      await expect(page.getByText("Please enter a valid Australian phone number")).toBeVisible()
    })
    await test.step('check invalid phone number with letters', async() =>{
      await expect(page.getByLabel("Phone Number *")).toBeVisible()
      const phone = page.getByLabel("Phone Number *")
      await phone.click()
      await phone.fill("0400 XXX XXX")
      await page.getByRole("button", { name: "Complete Profile"}).click()
      await expect(page.getByText("Please enter a valid Australian phone number")).toBeVisible()
    })
  })
  
  test("should show no error when phone number is valid", async ({ page }) => {
    await test.step('check valid phone number with 04 format', async() =>{
    await expect(page.getByLabel("Phone Number *")).toBeVisible()
    const phone = page.getByLabel("Phone Number *")
    await phone.click()
    await phone.fill("0400 000 000")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Please enter a valid Australian phone number")).not.toBeVisible()
    })

    await test.step('check valid phone number with +61 format', async() =>{
    await expect(page.getByLabel("Phone Number *")).toBeVisible()
    const phone = page.getByLabel("Phone Number *")
    await phone.click()
    await phone.fill("+61 400 000 000")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Please enter a valid Australian phone number")).not.toBeVisible()
  })
  })

  test("should show error when Date of Birth is empty", async ({ page }) => {
    await expect(page.getByLabel("Date of Birth *")).toBeVisible()
    const dob = page.getByLabel("Date of Birth *")
    await dob.click()
    await dob.fill("")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Date of Birth is required")).toBeVisible()
  })

  test("should show error when Date of Birth is invalid", async ({ page }) => {
    await test.step('check date of birth in the future', async () => {
    await expect(page.getByLabel("Date of Birth *")).toBeVisible()
    const dob = page.getByLabel("Date of Birth *")
    await dob.click()
    await dob.fill("2026-01-01")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Date of Birth cannot be in the future")).toBeVisible()
  })

    await test.step('check minimum age', async () => {
    await expect(page.getByLabel("Date of Birth *")).toBeVisible()
    const dob = page.getByLabel("Date of Birth *")
    await dob.click()
    await dob.fill("2015-01-01")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("You must be at least 13 years old")).toBeVisible()
  })

    await test.step('check maximum age', async () => {
    await expect(page.getByLabel("Date of Birth *")).toBeVisible()
    const dob = page.getByLabel("Date of Birth *")
    await dob.click()
    await dob.fill("1900-01-01")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Please enter a valid date of birth")).toBeVisible()
  })
  })

  test("should show no error when Date of Birth is valid", async ({ page }) => {
    await expect(page.getByLabel("Date of Birth *")).toBeVisible()
    const dob = page.getByLabel("Date of Birth *")
    await dob.click()
    await dob.fill("1990-01-01")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Please enter a valid date of birth")).not.toBeVisible()
  })

  test("should show error when State is not selected", async ({ page }) => {
    await expect(page.getByText("State *")).toBeVisible()
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Please select your state")).toBeVisible()
  })

  test("should display all state options", async ({ page }) => {
    await expect(page.getByText("State *")).toBeVisible()
    const state = page.locator('label:has-text("State *") + button')
    await state.waitFor({ state: "visible" })
    await state.click()
    await expect(page.getByRole("option", { name: "Victoria" })).toBeVisible()
    await expect(page.getByRole("option", { name: "Australian Capital Territory" })).toBeVisible()
    await expect(page.getByRole("option", { name: "New South Wales" })).toBeVisible()
    await expect(page.getByRole("option", { name: "Northern Territory" })).toBeVisible()
    await expect(page.getByRole("option", { name: "Western Australia" })).toBeVisible()
    await expect(page.getByRole("option", { name: "South Australia" })).toBeVisible()
    await expect(page.getByRole("option", { name: "Tasmania" })).toBeVisible()
    await expect(page.getByRole("option", { name: "Queensland" })).toBeVisible()
  })

  test("should show no error when valid state is selected", async ({ page }) => {
    await expect(page.getByText("State *")).toBeVisible()
    const state = page.locator('label:has-text("State *") + button')
    await state.waitFor({ state: "visible" })
    await state.click()
    const option = page.getByRole("option", { name: "New South Wales" })
    await option.waitFor({ state: "visible" })
    await option.click()
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Please select your state")).not.toBeVisible()
  })

  test("should show error when Gender is not selected", async ({ page }) => {
    await expect(page.getByText("Gender *")).toBeVisible()
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Please select your state")).toBeVisible()
  })

  test("should show all gender options", async ({ page }) => {
    await expect(page.getByText("Gender *")).toBeVisible()
    const gender = page.locator('label:has-text("Gender *") + button')
    await gender.waitFor({ state: "visible" })
    await gender.click()
    await expect(page.getByRole("option", { name: "Male", exact: true })).toBeVisible()
    await expect(page.getByRole("option", { name: "Female" })).toBeVisible()
    await expect(page.getByRole("option", { name: "Non-binary" })).toBeVisible()
    await expect(page.getByRole("option", { name: "Prefer not to say" })).toBeVisible()
    await expect(page.getByRole("option", { name: "Other" })).toBeVisible()
  })

  test("should show no error when gender is selected", async ({ page }) => {
    await expect(page.getByText("Gender *")).toBeVisible()
    const gender = page.locator('label:has-text("Gender *") + button')
    await gender.waitFor({ state: "visible" })
    await gender.click()
    const option = page.getByRole("option", { name: "Male", exact: true })
    await option.waitFor({ state: "visible" })
    await option.click()
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Please select your Gender")).not.toBeVisible()
  })

  test("should show no error when Company name is empty", async ({ page }) => {
    const company = page.getByLabel("Company (Optional)")
    await company.click()
    await company.fill("")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Company name is required")).not.toBeVisible()
  })

  test("should show error when Company name is too short", async ({ page }) => {
    await expect(page.getByLabel("Company (Optional)")).toBeVisible()
    const company = page.getByLabel("Company (Optional)")
    await company.click()
    await company.fill("A")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Company name must be at least 2 characters")).toBeVisible()
  })

  test("should show no error when Company name is valid", async ({ page }) => {
    await expect(page.getByLabel("Company (Optional)")).toBeVisible()
    const company = page.getByLabel("Company (Optional)")
    await company.click()
    await company.fill("AB")
    await page.getByRole("button", { name: "Complete Profile"}).click()
    await expect(page.getByText("Company name must be at least 2 characters")).not.toBeVisible()
  })

  test("should submit successfully with valid inputs", async ({ page }) => {
    await expect(page.getByLabel("First Name *")).toBeVisible()
    await page.getByLabel("First Name *").fill("First")
    await page.getByLabel("Last Name *").fill("Last")
    await page.getByLabel("Email Address *").fill("first.last@example.com")
    await page.getByLabel("Phone Number *").fill("0400 000 000")
    await page.getByLabel("Date of Birth *").fill("1990-01-01")
    const state = page.locator('label:has-text("State *") + button')
    await state.waitFor({ state: "visible" })
    state.click()
    const stateOption = page.getByRole("option", { name: "New South Wales" })
    await stateOption.waitFor({ state: "visible" })
    stateOption.click()
    const gender = page.locator('label:has-text("Gender *") + button')
    await gender.waitFor({ state: "visible" })
    await gender.click()
    const genderOption = page.getByRole("option", { name: "Male", exact: true })
    await genderOption.waitFor({ state: "visible" })
    genderOption.click()
    await page.getByLabel("Company (Optional)").fill("Company Name")
    await page.getByRole("button", { name: "Complete Profile" }).click()
    await expect(page.getByText("Welcome!")).toBeVisible()
  })
})
