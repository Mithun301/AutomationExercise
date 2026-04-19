const registerAction = require('../pageobjects/regiester/action');

describe('Register User', () => {
    it("Verify 'New User Signup!' is visible", async () => {
       await registerAction.selectSignup();
       
    });
    it("Verify that 'ENTER ACCOUNT INFORMATION' is visible", async () => {
        await registerAction.clickSignupButton();
       
    });
    it("Verify that 'ACCOUNT CREATED!' is visible", async () => {
        await registerAction.enterInforfation();
        await browser.pause(5000);
  
});

    it("Verify that 'Logged in as username' is visible", async () => {
        await registerAction.verifyUser();

    });

    it("Verify that 'ACCOUNT DELETED!' is visible", async () => {
        await registerAction.verifyDeleteAccount();
        
        

    });




});

