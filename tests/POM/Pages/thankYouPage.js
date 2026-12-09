/**
 * Page Object for the order confirmation ("Thank you for the order") page.
 */
class thankYouPage{
    constructor(page){
        this.orders = page.locator("button[routerlink*='/dashboard/myorders']")
        this.thankYou = page.locator('.hero-primary')                   // confirmation heading
        this.orderId = page.locator("label[class='ng-star-inserted']")  // the new order's ID
    }

    /**
     * Returns the order ID text as shown on the page.
     * The site wraps it in " | " characters, e.g. " | 65b1c... | ".
     */
    async getOrderId(){
        return this.orderId.textContent()
    }

    /** Opens the "Orders" (order history) page. */
    async clickOrders(){
        await this.orders.click()
    }
}
module.exports = {thankYouPage}
