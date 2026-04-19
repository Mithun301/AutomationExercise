class Utility{
    async randomString(length){
        const chars = "abcdefghijklmnopqrstuvwxyz";
        let result = "";
        for (let i = 0; i < length; i++) {
          result += chars.charAt(Math.floor(Math.random() * chars.length));
        }
        return result;
        
    }

     async randomNumber(lenght){
        const number = "0123456789";
        let result1 = "";
        for (let i=0;i <lenght;i++){
            result1 += number.charAt (Math.floor(Math.random() * number.length ));
        }
        return result1;
    }

    async selectdate(){
    const dayDropdown = await $('#days');
    const options = await dayDropdown.$$('//option[@value!=""]');
    const randomIndex = Math.floor(Math.random() * options.length);
    const randomValue = await options[randomIndex].getAttribute('value');
    await dayDropdown.selectByAttribute('value', randomValue);

 }
 async selectMonth(){
    const dayDropdown = await $('#months');
    const options = await dayDropdown.$$('//option[@value!=""]');
    const randomIndex = Math.floor(Math.random() * options.length);
    const randomValue = await options[randomIndex].getAttribute('value');
    await dayDropdown.selectByAttribute('value', randomValue);
 }
 async selectYear(){
   const dayDropdown = await $('#years');
   const options = await dayDropdown.$$('//option[@value!=""]');
   const randomIndex = Math.floor(Math.random() * options.length);
   const randomValue = await options[randomIndex].getAttribute('value');
   await dayDropdown.selectByAttribute('value', randomValue);

 }

}
module.exports = new Utility();