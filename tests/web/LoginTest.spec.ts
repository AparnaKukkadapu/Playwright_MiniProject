import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
import { validCredentials, invalidCredentials, lockedoutCredentials,wrongpasswordCredentials } from '../../utils/loginData';


test.describe('SauceDemo Application Tests @web', () => {

  test.beforeEach(async ({ page }) => {
  const loginPage = new LoginPage(page);
   await loginPage.goto();
  });

  test('TC01 valid login test', { tag: ['@regression', '@smoke'] }, async ({ page }) => {

    const loginPage = new LoginPage(page);

     await loginPage.enterUsername(validCredentials.username);
await loginPage.enterPassword(validCredentials.password);

    await test.step('click login button', async () => {
      await loginPage.clickLoginButton();
  });
    await test.step('verify url has inventory',async()=>
    {
     await expect(page).toHaveURL(/inventory/);
    })
        await test.step('verify products heading is displayed',async()=>
    {
      await expect(loginPage.productHeading).toHaveText('Products');
    })
  

  });

        test('TC02 invalid login test', { tag: ['@regression'] }, async ({ page }) => {

    const loginPage = new LoginPage(page);

  
     await test.step('enter username', async () => {
      await loginPage.enterUsername(invalidCredentials.username);
      await loginPage.enterPassword(invalidCredentials.password);
    });

   

    await test.step('click login button', async () => {
      await loginPage.clickLoginButton();
   });
   await test.step('verify error message is disaplyed',async()=>
  
 {
       await expect(loginPage.errorMessage).toBeVisible();
        });
 
await test.step('verify products heading is not displayed',async()=>
    {
      await expect(loginPage.productHeading).not.toBeVisible();
    })
    });

    
  test('TC03 locked out user login test', { tag: ['@regression'] }, async ({ page }) => {

    const loginPage = new LoginPage(page);

   

     await test.step('enter username', async () => {
      await loginPage.enterUsername(lockedoutCredentials.username);
       await loginPage.enterPassword(lockedoutCredentials.password);
    });

  

    await test.step('click login button', async () => {
      await loginPage.clickLoginButton();
  });

  await test.step('verify error message is displayed',async()=>
  {
    await expect(loginPage.errorMessage).toBeVisible();
   
  })
    await test.step('verify url does not have inventory',async()=>
    {
     await expect(page).not.toHaveURL(/inventory/);
    })
        await test.step('verify products heading is not displayed',async()=>
    {
      await expect(loginPage.productHeading).not.toBeVisible();
    })
  

  });
  test('TC11 valid username and invalid password test @web', { tag: ['@regression'] }, async ({ page }) => {

    const loginPage = new LoginPage(page);   

     await test.step('enter username and password', async () => {
      await loginPage.enterUsername(wrongpasswordCredentials.username);
       await loginPage.enterPassword(wrongpasswordCredentials.password);
    });

  

    await test.step('click login button', async () => {
      await loginPage.clickLoginButton();
  });

  await test.step('verify error message is displayed',async()=>
  {
    await expect(loginPage.errorMessage).toBeVisible();
   
  })
    await test.step('verify url does not have inventory',async()=>
    {
     await expect(page).not.toHaveURL(/inventory/);
    })
        await test.step('verify products heading is not displayed',async()=>
    {
      await expect(loginPage.productHeading).not.toBeVisible();
    })
  

  });

});
