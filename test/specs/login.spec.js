const logInAction = require('../pageobjects/login/action');

describe('LogIn', () => {
    it("Verify 'Login to your account' is visible", async () => {
        await logInAction.clickLogIn();

    });

    it("Verify after Invalid Email Show error message ", async () => {
        await logInAction.invalid1LogIn();

    });
    it("Verify after Invalid Password Show error message ", async () => {
        await logInAction.invalid2LogIn();

    });

    it("Verify that Log In with valid credential ", async () => {
        await logInAction.validLogIn();
    });




});