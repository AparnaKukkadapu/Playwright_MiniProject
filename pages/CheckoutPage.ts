import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly continueButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstName= this.page.getByPlaceholder('First Name')
    this.lastName= this.page.getByPlaceholder('Last Name')
    this.postalCode = this.page.getByPlaceholder('Zip/Postal Code')
    this.continueButton = this.page.getByRole('button',{name:"Continue"})
    this.errorMessage = this.page.locator('[data-test="error"]')
  }

  
  async enterFirstName(firstname:string): Promise<void> {
    await this.firstName.fill(firstname);
  }

  async enterLastName(lastname:string): Promise<void> {
    await this.lastName.fill(lastname);
  }

  async enterPostalCode(postalcode:string): Promise<void> {
    await this.postalCode.fill(postalcode);
  }

  async clickContinueButton(): Promise<void> {
    await this.continueButton.click();
  }

}