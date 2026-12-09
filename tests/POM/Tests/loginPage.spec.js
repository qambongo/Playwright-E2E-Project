const {test, expect} = require('@playwright/test')
const { loginPage } = require('../Pages/loginPage')
const data = JSON.parse(JSON.stringify(require('../Test-Data/loginData.json')))

// Opens the store and signs in with the credentials from Test-Data/loginData.json.
test('Login', async({page}) => {
    const LoginPage = new loginPage(page)

    await LoginPage.goTo()
    await LoginPage.validLogin(data.email, data.password)
    await LoginPage.loginBtn()
});