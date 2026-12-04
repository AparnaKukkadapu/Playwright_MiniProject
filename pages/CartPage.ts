import { Page, Locator } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly allRemoveButtons: Locator;
  
  readonly checkoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.allRemoveButtons= this.page.getByRole('button',{name:"Remove"})
    
    this.checkoutButton = this.page.getByRole('button',{name:"Checkout"})
  }

  
  async clickRemoveButton(number:number): Promise<void> {
    await this.allRemoveButtons.nth(number-1).click();
  }

   async clickCheckoutButton(): Promise<void> {
    await this.checkoutButton.click();
  }

}