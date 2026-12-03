import test, { expect } from "@playwright/test";
//import path from "path";

/*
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

test('Check for file upload',async({page}) => {
    await page.goto("https://the-internet.herokuapp.com/")
    expect(await page.title()).toContain('')
    await page.getByRole("link",{name:'File Upload'}).click()
    
    await page.getByRole("button",{name:'Choose File'}).setInputFiles('./src/data/bg1.jpg')
    await page.getByRole("button", {name:'Upload'}).click()

    await expect(page.getByText('File Uploaded!')).toBeVisible()
    await expect(page.locator('#uploaded-files')).toContainText('bg1.jpg')
})

test('check for Negative file uploads',async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/upload')
    await page.getByRole("button",{name:'Upload'}).click()
    
    //Empty File upload
    await expect(page.locator("#upload-error")).toHaveText('No file was chosen. Please choose a file to upload.')
    await expect(page.getByText('Internal Server Error')).toBeVisible()
    await page.getByRole("link",{name:'Back to the File Uploader'}).click()

    //File greater in size
    await page.getByRole("button",{name:"Choose File"}).setInputFiles('./src/data/animal_print.docx')
    await page.getByRole("button",{name:'upload'}).click()

    await expect(page.locator("#upload-error")).toHaveText('Files can be up to 2 MB.')
    await expect(page.getByText('File too large')).toBeVisible()
    
})*/

test('check for add delete elements',async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/add_remove_elements/')
    await page.getByRole("button",{name:'Add Element'}).click()
    await page.getByRole("button",{name:'Add Element'}).click()

    await expect(page.getByRole("button", {name:'Delete'})).toHaveCount(2)
})

test('check for dynamic control', async({page})=> {
    await page.goto('https://the-internet.herokuapp.com/dynamic_controls')
    await page.getByRole("checkbox").click()
    await expect(page.getByRole("checkbox")).toBeChecked()

    await page.getByRole("button",{name:"Remove"}).click()
    await expect(page.getByRole("checkbox")).toHaveCount(0)

    const enablebtn = page.getByRole("button",{name:"Enable"})
    if(await enablebtn.isDisabled()){
        await expect(page.getByRole("textbox")).toBeDisabled()
    } else{
        await page.getByRole("button",{name:"Enable"}).click()
        await expect(page.getByRole("textbox")).toBeEditable()
    }

})


test('Check for custom drop down handling', async({page})=> {
    await page.goto("https://the-internet.herokuapp.com/")
     expect(await page.title()).toContain('The Internet')

    await page.getByRole("link",{name:'Custom Dropdown'}).click()
    await expect(page.getByRole("heading",{name:'Custom Dropdown'})).toBeVisible()
    await page.getByRole("combobox",{name:'Fruit'}).click()
    await page.getByRole("option",{name:'Apple'}).click()
    await expect(page.locator("#result")).toHaveText("Selected: apple")

})