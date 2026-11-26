import test, { expect } from "@playwright/test";
import path from "path";

test('Herokuapp File download test',async({page}) =>{
    await page.goto('https://the-internet.herokuapp.com/')
    expect(await page.title()).toContain('The Internet')
    
    await page.getByRole("link",{name:'File Download', exact: true }).click()
    await expect(page.getByRole('heading',{name:'File Download'})).toBeVisible()

    const downloadPromise =  page.waitForEvent('download');
    await page.getByRole('link',{name:'1-orange-circle.png' }).click()

    const download = await downloadPromise;
    const filename = download.suggestedFilename()
    const savepath = path.join(__dirname,'download',filename);
    await download.saveAs(savepath)
})