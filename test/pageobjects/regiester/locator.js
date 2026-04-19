class RegisterLocators{
    get signup(){
        return $('//i[@class="fa fa-lock"]');
    }
    get signuptext(){
        return $("//h2[text()='New User Signup!']");
    }
    get name(){
        return $('//input[@placeholder="Name"]');
    }
    get email(){
        return $('//input[@data-qa="signup-email"]');
    }
    get signupButton(){
        return $('//button[@data-qa="signup-button"]');
    }
    get informationText(){
        return $("//h2[normalize-space()='Enter Account Information']");
    }
    get gender(){
        return $('//input[@id="id_gender1"]');
    }
    get password(){
        return $('//input[@id="password"]');
    }
    get newsletter(){
        return $('//input[@name="newsletter"]');
    }
    get days (){
        return $("//select[@id='days']");
    }
    get months (){
        return $("//select[@id='months']");
    }
    get years (){
        return $("//select[@id='years']");
    }
    get firstName(){
        return $('//input[@name="first_name"]');
    }
    get lastName (){
        return $('//input[@name="last_name"]');
    }
    get company(){
        return $('//input[@name="company"]');
    }
    get address1(){
        return $('//input[@name="address1"]');
    }
    get address2(){
        return $('//input[@name="address2"]');
    }
    get country (){
        return $("//select[@id='country']");
    }
    get state(){
        return $('//input[@id="state"]');
    }
    get city(){
        return $('//input[@id="city"]');
    }
    get zipcode(){
        return $('//input[@id="zipcode"]');
    }
    get mobile(){
        return $('//input[@id="mobile_number"]');
    }
    get createAccountButton(){
        return $('//button[@data-qa="create-account"]');
    }
    get accountCreated (){
        return $('//h2[@data-qa="account-created"]');
    }
    get continue(){
        return $('//a[@data-qa="continue-button"]');
    }
    get delete(){
        return $("//a[contains(text(), 'Delete Account')]");
    }


}
module.exports = new RegisterLocators();