import { test, expect } from '../../fixtures/sauceDemo.fixture';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';


test.describe('SauceDemo Application Tests @web', () => {


  test('TC07 remove single product from cart validation test', async ({ loggedInPage }) => {

    const productsPage = new ProductsPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);

  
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
    await test.step('click on cart icon',async()=>
    {
      await productsPage.clickCartLink();
    })
    await test.step('remove second product from cart',async()=>
    {
      await cartPage.clickRemoveButton(2);
    })  
    await test.step('click on checkout button on cart page',async()=>
    {
      await cartPage.clickCheckoutButton();
    })      
  });
 
});
