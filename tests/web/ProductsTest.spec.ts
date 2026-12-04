import { test, expect } from '../../fixtures/sauceDemo.fixture';
import { ProductsPage } from '../../pages/ProductsPage';



test('TC04 products validation test @web', async ({ loggedInPage }) => {
  const productsPage = new ProductsPage(loggedInPage);

  await test.step('verify products heading is displayed', async () => {
    await expect(productsPage.productsHeading).toBeVisible();
  });

  await test.step('verify product names are displayed', async () => {
    await expect(productsPage.productsNamesList).toHaveCount(6);
    for (const name of await productsPage.productsNamesList.all()) {
      await expect(name).toBeVisible();
    }
  });

  await test.step('verify product prices are displayed', async () => {
    await expect(productsPage.productsPriceList).toHaveCount(6);
    for (const price of await productsPage.productsPriceList.all()) {
      await expect(price).toBeVisible();
    }
  });
});

test('TC05 add one product to cart validation test @web', async ({ loggedInPage }) => {
  const productsPage = new ProductsPage(loggedInPage);

  await test.step('verify products heading is displayed',async()=>
  {
    await expect(productsPage.productsHeading).toBeVisible();
  })
  await test.step('verify products names list is displayed',async()=>
  {
    await expect(productsPage.productsNamesList).toHaveCount(6);
    for(const products of await productsPage.productsNamesList.all())
    {
      await expect(products).toBeVisible();
    }
  })
  await test.step('verify products price list is displayed',async()=>
  {
    await expect(productsPage.productsPriceList).toHaveCount(6);
    for(const prices of await productsPage.productsPriceList.all())
    {
      await expect(prices).toBeVisible();
    }
  })
  await test.step('click on add to cart on the first product',async()=>
  {
    await productsPage.clickFirstAddToCartButton();
  })

  await test.step('cart with one item is displayed',async()=>
  {
    await expect(productsPage.cartLink).toBeVisible();
  })
});
  test('TC06 add multiple product to cart validation test @web', async ({ loggedInPage }) => {
  const productsPage = new ProductsPage(loggedInPage);

  await test.step('verify products heading is displayed',async()=>
  {
    await expect(productsPage.productsHeading).toBeVisible();
  })
  await test.step('verify products names list is displayed',async()=>
  {
    await expect(productsPage.productsNamesList).toHaveCount(6);
    for(const products of await productsPage.productsNamesList.all())
    {
      await expect(products).toBeVisible();
    }
  })
  await test.step('verify products price list is displayed',async()=>
  {
    await expect(productsPage.productsPriceList).toHaveCount(6);
    for(const prices of await productsPage.productsPriceList.all())
    {
      await expect(prices).toBeVisible();
    }
  })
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
