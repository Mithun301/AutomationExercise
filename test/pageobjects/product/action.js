const productLocator = require ('../product/locator');
class ProductActions{
    async clickProductsButton(){
        await productLocator.productButton.click();
    }
    async addtoCartProduct(){
        await productLocator.addToCart.click();
        await productLocator.continueShopping.click();
        await productLocator.viewCart.click();
      

        
    }
}

    



module.exports = new ProductActions();
