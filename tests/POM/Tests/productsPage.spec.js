const {test, expect} = require('@playwright/test')
const { loginPage } = require('../Pages/loginPage'); 
const { productsPage } = require ('../Pages/productsPage')
const loginData = JSON.parse(JSON.stringify(require('../Test-Data/loginData.json')))
const productData = JSON.parse(JSON.stringify(require('../Test-Data/productsPageData.json')))

// Signs in, adds the product from Test-Data/productsPageData.json to the cart,
// then opens the cart and goes to checkout.
test('Products Page', async({page}) => {
    const LoginPage = new loginPage(page)
    const ProductsPage = new productsPage(page)
    
    await LoginPage.goTo()
    await LoginPage.validLogin(loginData.email, loginData.password)
    await LoginPage.loginBtn()
    await ProductsPage.searchProductAddToCart(productData.productName)
    await ProductsPage.navigateToCart()
    await ProductsPage.navigateToCheckout()
});