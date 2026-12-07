import { test, expect } from '../../fixtures/sauceDemo.fixture';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../../pages/CheckoutOverviewPage';
import { expectInventoryToBeVisible } from '../../utils/inventoryAssertions';


test.describe('SauceDemo Application Tests @web', () => {


  test('TC08 checkout without mandatory fields test', { tag: ['@regression', '@sanity'] }, async ({ loggedInPage }) => {

    const productsPage = new ProductsPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);

   
    await test.step('verify inventory is visible', async () => {
      await expectInventoryToBeVisible(productsPage);
    });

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
   test('TC09 checkout with mandatory fields test', { tag: ['@regression', '@sanity'] }, async ({ loggedInPage }) => {

    const productsPage = new ProductsPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);

   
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
    
    await test.step('enter details in mandatory fields',async()=>
    {
      await checkoutPage.enterFirstName('admin')
      await checkoutPage.enterLastName('test')
      await checkoutPage.enterPostalCode('411057')
      await checkoutPage.clickContinueButton();
    })     
  });
    test('TC14 checkout without posstal code test', { tag: ['@regression', '@sanity'] }, async ({ loggedInPage }) => {

    const productsPage = new ProductsPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);

   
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
    
    await test.step('enter details in mandatory fields',async()=>
    {
      await checkoutPage.enterFirstName('admin')
      await checkoutPage.enterLastName('test')
      await checkoutPage.clickContinueButton();
       //expect( await checkoutPage.errorMessage.allInnerTexts()).toEqual('Error: Postal Code is required')
   await expect(checkoutPage.errorMessage).toHaveText('Error: Postal Code is required');
      })     
  });
    test('TC15 checkout price verification test', { tag: ['@regression', '@sanity'] }, async ({ loggedInPage }) => {

    const productsPage = new ProductsPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);
    const checkoutoverviewPage= new CheckoutOverviewPage(loggedInPage)
   
    await test.step('verify inventory is visible', async () => {
      await expectInventoryToBeVisible(productsPage);
    });

   
      const expectedproductprice=await productsPage.productsPriceList.first().innerText();
    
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

      
    const subtotalText = await checkoutoverviewPage.subtotalLabel.innerText();
const subtotal = subtotalText.replace('Item total:', '').trim();

console.log(subtotal);
const subtotalnumber = Math.round(Number(subtotal.replace('$', '').trim())*100); // "29.99"
const taxlabelText = await checkoutoverviewPage.taxLabel.innerText();
const taxnumber = Math.round(Number(taxlabelText.replace('Tax: $','').trim())*100);
const totalText = await checkoutoverviewPage.totalLabel.innerText();
const totalnumber = Math.round(Number(totalText.replace('Total: $','').trim())*100);
const actualprice=subtotalnumber+taxnumber;

    
    await test.step('compare prices',async()=>
    {
      expect(expectedproductprice).toEqual(subtotal)
      expect(actualprice).toEqual(totalnumber)
    })
  });

test('TC10 verify order confirmation test', { tag: ['@regression', '@smoke'] }, async ({ loggedInPage }) => {

    const productsPage = new ProductsPage(loggedInPage);
    const cartPage = new CartPage(loggedInPage);
    const checkoutPage = new CheckoutPage(loggedInPage);
    const checkoutoveriewPage = new CheckoutOverviewPage(loggedInPage);

 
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
