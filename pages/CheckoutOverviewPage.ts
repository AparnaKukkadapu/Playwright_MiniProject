import { Page, Locator } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly finishButton: Locator;
  readonly finalMessage: Locator;
 

  constructor(page: Page) {
    this.page = page;
    this.finishButton= this.page.getByRole('button',{name:"Finish"})
    this.finalMessage= this.page.getByRole('heading',{name:"Thank you for your order!"})
  }

  async clickFinishButton(): Promise<void> {
    await this.finishButton.click();
  }

}