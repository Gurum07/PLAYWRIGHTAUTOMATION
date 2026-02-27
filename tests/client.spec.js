const {test,expect}=require('@playwright/test')

test('Client App test',async({page})=>{

    await page.goto('https://rahulshettyacademy.com/client/')
    const title = await page.title();
    await console.log("Title of Page: "+title);
    await expect(page).toHaveTitle("Let's Shop");

    await page.locator("#userEmail").fill('gurum@gmail.com');
    await page.locator("#userPassword").fill('Guru@123');
    await page.locator("#login").click();
    // await page.waitForSelector("//button[normalize-space()='HOME']");
    // await expect(page).toHaveTitle("Let's Shop");

    // await page.waitForLoadState('networkidle');
    await page.locator("//div[@class='card-body']//b").first().waitFor();
    const alltext=await page.locator("//div[@class='card-body']//b").allTextContents();
    console.log(alltext);
});