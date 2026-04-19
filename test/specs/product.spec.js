const logInAction = require('../pageobjects/login/action');
const productActions = require('../pageobjects/product/action');

describe('LogIn', () => {
    it("Verify 'Login to your account' is visible", async () => {
        //await logInAction.clickLogIn();
       // await logInAction.validLogIn();
        await productActions.clickProductsButton();
        await productActions.addtoCartProduct();

    });
});