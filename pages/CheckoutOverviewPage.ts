import { Page, Locator } from '@playwright/test';

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly finishButton: Locator;
  readonly finalMessage: Locator;
  readonly subtotalLabel:Locator;
  readonly taxLabel: Locator;
  readonly totalLabel: Locator;
 

  constructor(page: Page) {
    this.page = page;
    this.finishButton= this.page.getByRole('button',{name:"Finish"})
    this.finalMessage= this.page.getByRole('heading',{name:"Thank you for your order!"})
    this.subtotalLabel= this.page.locator('.summary_subtotal_label')
    this.taxLabel= this.page.locator('.summary_tax_label')
    this.totalLabel= this.page.locator('.summary_total_label')
  }

  async clickFinishButton(): Promise<void> {
    await this.finishButton.click();
  }

}