const { Module } = require("module")

/**
 * Page Object for the checkout page.
 * Covers choosing the shipping country and placing the order.
 */
class checkoutPage{
    constructor(page){
        this.page = page
        this.selectCountry = page.locator("input[placeholder = 'Select Country']")
        this.countryDrpDwn = page.locator(".ta-results")  // autocomplete suggestion list
        this.placeOrderBtn = page.locator('.btnn')
    }

    /**
     * Types into the country field and picks a suggestion from the dropdown.
     *
     * The text is typed one key at a time (pressSequentially) because the
     * autocomplete only opens on real key presses; fill() would not trigger it.
     *
     * Note: the option to select is hardcoded to ' Ghana' (the site adds a
     * leading space to each option). The `country` argument is only the
     * search text that is typed in, e.g. "Gha".
     */
    async country(country){
        await this.selectCountry.pressSequentially(country)
        await this.countryDrpDwn.waitFor()
        const dropDownCount = await this.countryDrpDwn.locator('button').count()
        // console.log(dropDownCount);

        for (let i = 0; i < dropDownCount; ++i) {
            if (await this.countryDrpDwn.locator('button').nth(i).textContent()===' Ghana') {
                await this.countryDrpDwn.locator('button').nth(i).click()
                break
            }
            
        }
    }

    /** Submits the order. The site then shows the thank-you page. */
    async clickPlaceOrder(){
        await this.placeOrderBtn.click()
    }
}
module.exports = {checkoutPage}
