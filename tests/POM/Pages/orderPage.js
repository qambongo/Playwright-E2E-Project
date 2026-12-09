const { log } = require("console");

/**
 * Page Object for the "Your Orders" (order history) page.
 */
class orderPage{
    constructor(page){
        this.page = page
        this.ordersHeader = page.locator("h1[class='ng-star-inserted']")
        this.orderIdTableRow = page.locator('tbody tr')  // one row per order
    }

    /** Returns the page heading text. */
    async getOrdersHeader(page) {
        // await page.waitForLoadState('domcontentloaded')
        return this.ordersHeader.textContent();
    }

    /**
     * Finds the row for the given order and clicks its "View" button.
     *
     * Uses includes() rather than an exact match because the ID taken from
     * the thank-you page is wrapped in extra characters (" | id | "),
     * while each row's <th> holds the bare ID.
     */
    async searchAndClickOrderView(orderId){
        // The table loads asynchronously, so wait for the first row before counting.
        await this.orderIdTableRow.first().waitFor();
        const orderRowCount = await this.orderIdTableRow.count()
        for (let i = 0; i < orderRowCount; ++i) {
            const rowOrderId = await this.orderIdTableRow.nth(i).locator('th').textContent()
            console.log(rowOrderId);
            if (orderId.includes(rowOrderId)) {
                await this.orderIdTableRow.nth(i).locator('.btn-primary').click()
                break
            }
        }
    }
}
module.exports = {orderPage}
