const registerLocator = require ('./locator');
const utility = require ('../../utilities/utility');
class RegisterAction{

 async selectSignup(){
    await registerLocator.signup.click();
    const text = await  registerLocator.signuptext; 
    expect(text).toHaveText('New User Signup!');
 }


 async clickSignupButton(){
    
    const Name = await utility.randomString(5);
    await registerLocator.name.setValue(Name);
    const Email = Name + "@xy.com" ;
    
    await registerLocator.email.setValue(Email);
    await registerLocator.signupButton.click();
    const text = await registerLocator.informationText;
    expect(text).toHaveText('Enter Account Information');
 }


 async enterInforfation(){
    await registerLocator.gender.click();
    const Password = await utility.randomString(8);
    await registerLocator.password.setValue(Password);
    await utility.selectdate();
    await utility.selectMonth();
    await utility.selectYear();
    await registerLocator.newsletter.click();
    const FirstName = await utility.randomString(5);
    const LastName = await utility.randomString(3);
    const zip  = await utility.randomNumber(4);
    const mobile = await utility.randomNumber(10);
    await registerLocator.firstName.setValue(FirstName);
    await registerLocator.lastName.setValue(LastName);
    await registerLocator.company.setValue(FirstName);
    await registerLocator.address1.setValue(FirstName);
    await registerLocator.address2.setValue(LastName);
    await registerLocator.country.selectByAttribute('value', 'New Zealand');
    await registerLocator.state.setValue(FirstName);
    await registerLocator.city.setValue(FirstName);
    await registerLocator.zipcode.setValue(zip);
    await registerLocator.mobile.setValue(mobile);
    await registerLocator.createAccountButton.click();
    await this.verifyAccountCreate();
    await registerLocator.continue.click();
    
 }


 async verifyAccountCreate(){
    const text = await registerLocator.accountCreated;
    expect(text).toHaveText("Account Created!");
 }


 async verifyUser(){
    const loggedInMsg = await $("//a[i[contains(@class, 'fa-user')] and contains(., 'Logged in as')]");

     expect(loggedInMsg).toBeDisplayed();


 }
 async verifyDeleteAccount(){
    await registerLocator.delete.click();
    const deleteMessage = await $('//h2[@data-qa="account-deleted"]');
    expect(deleteMessage).toBeDisplayed();
    await registerLocator.continue.click();
 }


}
 module.exports = new RegisterAction();