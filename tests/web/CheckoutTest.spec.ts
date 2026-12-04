import { test, expect } from '../../fixtures/sauceDemo.fixture';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../../pages/CheckoutOverviewPage';


test.describe('SauceDemo Application Tests @web', () => {


  test('TC08 checkout without mandatory fields test', async ({ loggedInPage }) => {

    const productsPage = new ProductsPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);

   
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

    await test.step('verify cart has one item', async () => {
  await expect(productsPage.cartBadge).toHaveText('1');
});
    await test.step('click on add to cart on the second product',async()=>
    {
      await productsPage.clickSecondAddToCartButton();
    })
  
    await test.step('verify cart has two items', async () => {
  await expect(productsPage.cartBadge).toHaveText('2');
});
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
     await test.step('click on continue button on checkout page',async()=>
    {
      await checkoutPage.clickContinueButton();
    })      
      await test.step('error message should be visible',async()=>
    {
      await expect(checkoutPage.errorMessage).toBeVisible();
    })      
  });
   test('TC09 checkout with mandatory fields test', async ({ loggedInPage }) => {

    const productsPage = new ProductsPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);

   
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
    
    await test.step('enter details in mandatory fields',async()=>
    {
      await checkoutPage.enterFirstName('admin')
      await checkoutPage.enterLastName('test')
      await checkoutPage.enterPostalCode('411057')
      await checkoutPage.clickContinueButton();
    })     
  });

test('TC10 verify order confirmation test', async ({ loggedInPage }) => {

    const productsPage = new ProductsPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);
    const checkoutoveriewPage = new CheckoutOverviewPage(loggedInPage);

 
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
    
    await test.step('enter details in mandatory fields',async()=>
    {
      await checkoutPage.enterFirstName('admin')
      await checkoutPage.enterLastName('test')
      await checkoutPage.enterPostalCode('411057')
      await checkoutPage.clickContinueButton();
    })     
       await test.step('click on finish button in checkout overview page',async()=>
    {
      await checkoutoveriewPage.clickFinishButton();
      await expect(checkoutoveriewPage.finalMessage).toBeVisible();
    })   
  });
});
