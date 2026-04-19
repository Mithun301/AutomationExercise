class LogInlocator{

    get logintext(){
        return $("//h2[text()='Login to your account']");
    }
    get login(){
        return $('//i[@class="fa fa-lock"]');
    }
    get email(){
        return $('//input[@data-qa="login-email"]');
    }
    get password(){
        return $('//input[@data-qa="login-password"]');
    }
    get loginButton(){
        return $('//button[@data-qa="login-button"]');
    }
    get errorMessage (){
        return $("//p[text()='Your email or password is incorrect!']")
    }

}
module.exports = new LogInlocator();