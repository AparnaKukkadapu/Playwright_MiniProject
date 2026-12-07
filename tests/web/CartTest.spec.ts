import { test, expect } from '../../fixtures/sauceDemo.fixture';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { expectInventoryToBeVisible } from '../../utils/inventoryAssertions';


test.describe('SauceDemo Application Tests @web', () => {


  test('TC07 remove single product from cart validation test', { tag: ['@regression'] }, async ({ loggedInPage }) => {

    const productsPage = new ProductsPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);

  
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
  test('TC13 cart is empty after removing the last item', { tag: ['@regression'] }, async ({ loggedInPage }) => {
  // Add the test steps here.

  const productsPage = new ProductsPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);

  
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

    await test.step('click on cart icon',async()=>
    {
      await productsPage.clickCartLink();
    })
    await test.step('remove one product from cart',async()=>
    {
      await cartPage.clickRemoveButton(1);
    })  
     await test.step('cart should be empty',async()=>
    {
      await expect(cartPage.allRemoveButtons).toHaveCount(0);
await expect(productsPage.cartBadge).toHaveCount(0);
    })
   
});
 
});
