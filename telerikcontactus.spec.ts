import {test, expect} from '@playwright/test'

let baseURL = 'https://www.telerik.com/contact'

test('Handle Dropdown Selections on the Telerik Contact Page', async ({page}) => {
    await page.goto(baseURL)
    await page.locator('#Dropdown-1').selectOption({value:'General Inquiries'})
    await expect(page.locator('#Dropdown-1')).toHaveValue('General Inquiries') 

    await page.locator("#Dropdown-2").selectOption({label:'DevCraft'})
    await expect(page.locator('#Dropdown-2')).toHaveValue('DevCraft') 

    await page.locator('#Country-1').selectOption({index:2})
    await expect(page.locator('#Country-1')).toHaveValue('Afghanistan') 
})