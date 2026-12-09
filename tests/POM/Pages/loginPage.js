/**
 * Page Object for the login screen of the Rahul Shetty Academy demo store.
 * Holds the login form locators and the actions a test needs to sign in.
 */
class loginPage{
    constructor(page){
        this.page = page
        this.signInButton = page.locator('#login')
        this.userEmail = page.locator('#userEmail')
        this.userPassword = page.locator('#userPassword')
    }

    /** Opens the store's login page. */
    async goTo(){
            await this.page.goto("https://rahulshettyacademy.com/client/")
        }

    /**
     * Fills in the email and password fields.
     * Does not submit the form; call loginBtn() afterwards.
     */
    async validLogin(username, password){
        await this.userEmail.fill(username)
        await this.userPassword.fill(password)
    }

    /** Submits the login form. */
    async loginBtn(){
        await this.signInButton.click()
    }
}
module.exports = {loginPage}
