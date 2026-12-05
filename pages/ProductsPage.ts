import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productsHeading: Locator;
  readonly productsNamesList: Locator;
   readonly productsPriceList: Locator;
   readonly addToCartButton : Locator;
   readonly cartLink: Locator;
   readonly cartBadge: Locator;
   readonly sortButton: Locator;
   
  

  constructor(page: Page) {
    this.page = page;
    this.productsHeading= this.page.locator('.title')
    this.productsNamesList=this.page.locator('div.inventory_item_name')
    this.productsPriceList=this.page.locator('div.inventory_item_price')
    this.addToCartButton = this.page.getByRole('button', { name: 'Add to cart' });
    this.cartLink=this.page.locator('a.shopping_cart_link')
    this.cartBadge = this.page.locator('.shopping_cart_badge');
    this.sortButton= this.page.locator('.product_sort_container')
  }

  
  async clickFirstAddToCartButton(): Promise<void> {
    await this.addToCartButton.nth(0).click();
  }
  async clickSecondAddToCartButton(): Promise<void> {
    await this.addToCartButton.nth(1).click();
  }
   async clickCartLink(): Promise<void> {
    await this.cartLink.click();
   } 
    async clickSortButton(): Promise<void> {
    //await this.sortButton.click();
    await this.sortButton.selectOption('Price (low to high)')
   } 

}