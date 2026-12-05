import { expect } from '@playwright/test';
import type { ProductsPage } from '../pages/ProductsPage';

export async function expectInventoryToBeVisible(productsPage: ProductsPage): Promise<void> {
  await expect(productsPage.productsHeading).toBeVisible();

  await expect(productsPage.productsNamesList).toHaveCount(6);
  for (const name of await productsPage.productsNamesList.all()) {
    await expect(name).toBeVisible();
  }

  await expect(productsPage.productsPriceList).toHaveCount(6);
  for (const price of await productsPage.productsPriceList.all()) {
    await expect(price).toBeVisible();
  }
}
