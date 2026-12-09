/**
 * Page Object for the order summary page, which opens after clicking
 * "View" on an order in the order history.
 */
class orderSummaryPage {
    constructor(page) {
        this.orderSummary = page.locator('.email-container')
    }

    /** Returns all the text in the order summary panel. */
    async getOrderSummaryText() {
        return this.orderSummary.textContent()
    }
}
module.exports = { orderSummaryPage }
