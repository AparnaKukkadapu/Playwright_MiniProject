import { test, expect } from '../../fixtures/sauceDemo.fixture';
import { ProductsPage } from '../../pages/ProductsPage';
import { expectInventoryToBeVisible } from '../../utils/inventoryAssertions';



test('TC04 products validation test @web', { tag: ['@regression'] }, async ({ loggedInPage }) => {
  const productsPage = new ProductsPage(loggedInPage);

  await test.step('verify inventory is visible', async () => {
    await expectInventoryToBeVisible(productsPage);
  });
});

test('TC05 add one product to cart validation test @web', { tag: ['@regression', '@smoke'] }, async ({ loggedInPage }) => {
  const productsPage = new ProductsPage(loggedInPage);

  await test.step('verify inventory is visible', async () => {
    await expectInventoryToBeVisible(productsPage);
  });

  await test.step('click on add to cart on the first product',async()=>
  {
    await productsPage.clickFirstAddToCartButton();
  })

  await test.step('cart with one item is displayed',async()=>
  {
    await expect(productsPage.cartLink).toBeVisible();
  })
});
  test('TC06 add multiple product to cart validation test @web', { tag: ['@regression'] }, async ({ loggedInPage }) => {
  const productsPage = new ProductsPage(loggedInPage);

  await test.step('verify inventory is visible', async () => {
    await expectInventoryToBeVisible(productsPage);
  });

  await test.step('click on add to cart on the first product',async()=>
  {
    await productsPage.clickFirstAddToCartButton();
  })

  await test.step('cart with one item is displayed',async()=>
  {
   
    await expect(productsPage.cartBadge).toHaveText('1');
  })
  await test.step('click on add to cart on the second product',async()=>
  {
    await productsPage.clickSecondAddToCartButton();
  })
  await test.step('cart with two item is displayed',async()=>
  {
    await expect(productsPage.cartBadge).toHaveText('2');
  })
  
});
test('TC12 sort products by price low to high @web', { tag: ['@regression'] }, async ({ loggedInPage }) => {
  const productsPage = new ProductsPage(loggedInPage);

  await test.step('click on sort button for price low to high',async({})=>
  {
   await productsPage.clickSortButton();
   const afterSortPrice = await productsPage.productsPriceList.allInnerTexts();
   const prices = afterSortPrice.map(text => Number(text.replace('$', '')));

for (let i = 1; i < prices.length; i++) {
  expect(prices[i]).toBeGreaterThanOrEqual(prices[i - 1]);
}

  })
});