import basepage from './basePage.js';

class CreateOrderPage extends basepage {
    constructor(page) {
        super(page);
    }
     
    get OrderDetailHeading(){
        return this.page.locator('//h2[contains(text(),"Order Details")]');
}

    get  TypeLabel(){
        return this.page.locator('//label[contains(text(),"Customer Type")]');
    }  

    get SelectButtonType(){
        return this.page.locator('//button[@id="customerType"]');

    }

}
export default CreateOrderPage;