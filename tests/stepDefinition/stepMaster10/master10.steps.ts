import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { Master10Page } from '../../pages/master10page';

let master10Page: Master10Page;

// ───────────────────────── NAVIGATION ─────────────────────────

Given('I navigate to the Orkla USMF dashboard', async function () {

    master10Page = new Master10Page(this.page);

    await master10Page.navigateToSalesOrderPage();

});

When('I open the Sales Order page', async function () {

    await master10Page.openSalesOrderModule();

});

// ───────────────────────── CREATE SALES ORDER ─────────────────────────

When('I create a new sales order with:', async function (dataTable: DataTable) {

    const data = dataTable.rowsHash();

    await master10Page.fillCustomerAccount(data['Customer account']);
    await master10Page.fillSite(data['Site']);
    await master10Page.fillWarehouse(data['Warehouse']);
    await master10Page.fillCustomerRequisition(data['Customer requisition']);
    await master10Page.fillRequestReceiptdate(data['Requested receipt date']);
    await master10Page.fillRequestShipdate(data['Requested ship date']);
    await master10Page.fillSalesAgreementIdInput(data['Sales agreement ID']);
    await master10Page.clickOK();

});

// ───────────────────────── SALES ORDER LINE ─────────────────────────

When('I add a sales order line with:', async function (dataTable: DataTable) {

    const data = dataTable.rowsHash();
    await master10Page.fillItemnumberInput(data['Item number']);
    await master10Page.fillOrderQuantity(data['Ordered quantity']);
    await master10Page.fillunitpriceInput(data['Unit price']);

});

// ───────────────────────── SAVE ─────────────────────────

When('I save the sales order', async function () {

    await master10Page.clickSave();

});

// ───────────────────────── CONFIRMATION DATES ─────────────────────────

When('I confirm the sales order', async function (dataTable: DataTable) {

    const data = dataTable.rowsHash();
    await master10Page.fillconfirmShipdateInput(data['Confirmed ship date']);
    await master10Page.fillconfirmReceiptdateInput(data['Confirmed receipt date']);

});

// ───────────────────────── SELL MENU ─────────────────────────

When('I click on Sell then click on Confirm sales order', async function () {

    await master10Page.clickSell();
    await master10Page.clickConfirmSalesOrder();

});

// ───────────────────────── TOGGLE ─────────────────────────

When('I Set toggle value and click OK', async function () {
    await master10Page.clickToggle();
    await master10Page.clickOK();
});

// ───────────────────────── PRINT LOOKUP ─────────────────────────

When('I Click Print lookup button under Parameters', async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();
    await master10Page.fillprintInput(data['Print']);
});

// ───────────────────────── OK BUTTON ─────────────────────────

When('I click on OK button', async function () {
    await master10Page.confirmSalesOrder();
});

// ───────────────────────── ASSERTION ─────────────────────────

Then('the sales order should be processed successfully', async function () {
     await master10Page.assertProductLoaded();

});
