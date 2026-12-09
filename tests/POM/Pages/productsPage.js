/**
 * Page Object for the product dashboard shown after login.
 * Covers finding a product, adding it to the cart, and moving on to checkout.
 */
class productsPage{
    constructor(page){
        this.cardBody = page.locator('.card-body')       // one card per product
        this.cartBtn = page.locator('[routerlink="/dashboard/cart"]')
        this.items = page.locator(".card-body b")         // product titles
        this.checkoutBtn = page.locator('text ="Checkout"')
    }

    /**
     * Finds the product card whose title exactly matches itemName
     * and clicks its "Add To Cart" button.
     * Does nothing if no product matches.
     */
    async searchProductAddToCart(itemName){
        // Products load asynchronously, so wait for the first card before counting.
        await this.cardBody.first().waitFor()
        const countProducts = await this.cardBody.count()
        console.log(countProducts);

        for (let i = 0; i < countProducts; ++i) {
            if (await this.cardBody.nth(i).locator('b').textContent() === itemName) {
                 await this.cardBody.nth(i).locator("text = Add To Cart").click()
                 break
            }
        }
    }

    /** Opens the cart from the top navigation bar. */
    async navigateToCart(){
        await this.cartBtn.click()
    }

    /** Clicks "Checkout" on the cart page. */
    async navigateToCheckout(){
        await this.checkoutBtn.click()
    }
}
module.exports = {productsPage}
