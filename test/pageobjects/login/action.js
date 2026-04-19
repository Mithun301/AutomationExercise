const loginData = require ('../../testData/loginData')
const logInLocator = require ('../login/locator');
const registerAction = require ('../regiester/action');
class LogInAction{
    async clickLogIn(){
        await logInLocator.login.click();
        const text = await  logInLocator.logintext;
        expect(text).toHaveText('Login to your account');
    }
    async validLogIn(){
        await logInLocator.email.setValue(loginData.valid.Email);
        await logInLocator.password.setValue(loginData.valid.Password);
        await logInLocator.loginButton.click();
        await registerAction.verifyUser();
    }
    async invalid1LogIn(){
        await logInLocator.email.setValue(loginData.invalid1.Email);
        await logInLocator.password.setValue(loginData.invalid1.Password);
        await logInLocator.loginButton.click();
        const text = await logInLocator.errorMessage;
        expect(text).toHaveText('Your email or password is incorrect!');
    }
    async invalid2LogIn(){
        await logInLocator.email.setValue(loginData.invalid2.Email);
        await logInLocator.password.setValue(loginData.invalid2.Password);
        await logInLocator.loginButton.click();
        const text = await logInLocator.errorMessage;
        expect(text).toHaveText('Your email or password is incorrect!');

    }

}
module.exports = new LogInAction();