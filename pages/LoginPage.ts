import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly productHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username= this.page.getByPlaceholder('Username')
    this.password= this.page.getByPlaceholder('Password')
    this.loginButton= this.page.locator('#login-button')
    this.errorMessage= this.page.locator('[data-test="error"]')
    this.productHeading= this.page.locator('.title')
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
  }

  async enterUsername(username:string): Promise<void> {
    await this.username.fill(username);
  }

  
  async enterPassword(password:string): Promise<void> {
    await this.password.fill(password);
  }

  async clickLoginButton(): Promise<void> {
    await this.loginButton.click();
  }
 
}