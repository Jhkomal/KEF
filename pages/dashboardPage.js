import basePage from './basePage.js';
class DashboardPage extends basePage{
    constructor(page){
        super(page);
    }

    get OrdersTab(){
        return this.page.locator('("//button//span[contains(text(),"Order")]")');
    }

    get CreateOrderTab(){
        return this.page.locator('("//a//span[contains(text(),"Create Order")]")');
}
}

export default DashboardPage;