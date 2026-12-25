import {test, expect} from '@playwright/test'


let baseURL ='https://leafground.com/input.xhtml'
test('assertions',async ({page}) => {

//Part 1: Navigate to the page
await page.goto (baseURL)

let txtdislocator = page.getByPlaceholder('Disabled')
let unamelocator = page.getByRole('textbox', {name:'Username'})
let srclocator = page.getByPlaceholder('Search').last()

//Part 2: Validate a Disabled Textbox
await expect(txtdislocator).toBeDisabled()

//Part 3: Validate an Enabled Textbox
await expect(unamelocator).toBeEnabled()
await expect(unamelocator).toBeEditable()
await unamelocator.fill('Kumar')

//Part 4: Soft Assertion Practice
await expect.soft(srclocator).toBeDisabled()

//Part 5: Fill Data
await unamelocator.fill('')
await unamelocator.fill('Playwright Learning')
await expect(unamelocator).toHaveValue('Playwright Learning')
   
})
