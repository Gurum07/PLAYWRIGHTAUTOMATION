const {test, expect}=require('@playwright/test')

test('Valid credentials test',async({page})=>{
    // await page.goto('https://www.google.com/')
    // const title = await page.title();
    // await console.log("Title of Page: "+title);
    // await expect(page).toHaveTitle("Google");

    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')

    const title = await page.title();
    await console.log("Title of Page: "+title);

    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    await page.locator('#username').fill('rahulshettyacademy');
    await page.locator('#password').fill('Learning@830$3mK2');
    await page.locator('#terms').check();
    await page.locator('#signInBtn').click();
    await page.waitForSelector("//a[normalize-space()='Home']");
    await expect(page).toHaveTitle("ProtoCommerce");

    const alltext=await page.locator("//h4[@class='card-title']/a").allTextContents();
    console.log(alltext);
});

test.only('Invalid credentials test',async({page})=>{
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/')

    const title = await page.title();
    await console.log("Title of Page: "+title);

    await expect(page).toHaveTitle("LoginPage Practise | Rahul Shetty Academy");
    await page.locator('#username').fill('rahulshettyacademy1');
    await page.locator('#password').fill('learning');
    const dropDown= page.locator("//select[@class='form-control']");
    await dropDown.selectOption('consult');

    await page.locator("//input[@value='user']").check();
    await page.locator("#okayBtn").click();
    await expect(page.locator("//input[@value='user']")).toBeChecked();

    await page.locator('#terms').check();
    await expect(page.locator('#terms')).toBeChecked();
    await page.locator('#terms').uncheck();
     expect( await page.locator('#terms').isChecked()).toBeFalsy();

    await page.locator('#signInBtn').click();
    const errorMessage = await page.locator("//div[@style='display: block;']").textContent();
    console.log(errorMessage);

    const blinkText=page.locator("//a[contains(text(),'Free Access to')]");
    await expect(blinkText).toHaveAttribute('class','blinkingText');


});