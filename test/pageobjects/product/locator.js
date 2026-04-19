class   ProductLocators{
    get productButton (){
        return $('//i[@class="material-icons card_travel"]');
    }
    get viewProduct (){
        return $('//i[@class="fa fa-plus-square"]');
    }

    get addToCart (){
        return $("//a[@data-product-id='1']");
       // return $('//a[@class="btn btn-default add-to-cart"]');
    }

    get continueShopping (){
        return $('//button[@class="btn btn-success close-modal btn-block"]');
    }

    get viewCart(){
        return $('//a[contains(.,\'View Cart\')]');
    }
}         
module.exports = new ProductLocators();
