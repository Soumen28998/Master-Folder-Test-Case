import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { Master13Page } from '../../pages/master13page';

let salesAgreementPage: Master13Page;

// ───────────────────────── NAVIGATION ─────────────────────────

Given('I navigate to the Orkla Sales Agreement dashboard', async function () {
    salesAgreementPage = new Master13Page(this.page);
    await salesAgreementPage.navigateToSalesAgreementPage();

});

When('I open the Sales Agreement page', async function () {
    await salesAgreementPage.openSalesAgreementModule();
});

// ───────────────────────── CREATE SALES AGREEMENT ─────────────────────────

When('I create a new sales Agreement with:', async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();
    await salesAgreementPage.fillCustomerAccount(data['Customer account']);
    await salesAgreementPage.fillSalesAgreementInput(data['Sales agreement classification']);
    await salesAgreementPage.fillcustomerReferenceInput(data['Customer reference']);
    await salesAgreementPage.clickOK();

});

// ───────────────────────── STATUS ─────────────────────────

When('I click on Status button', async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();
    await salesAgreementPage.fillstatusInput(data['Status']);
});

// ───────────────────────── ADD LINE ─────────────────────────

When('I click on Add Line', async function () {
    await salesAgreementPage.clickAddLine();
});

When('I add a sales Agreement line with:', async function (dataTable: DataTable) {

    const data = dataTable.rowsHash();
    await salesAgreementPage.fillItemnumberInput(data['Item number']);
    await salesAgreementPage.fillOrderQuantity(data['Ordered quantity']);
    await salesAgreementPage.fillunitpriceInput(data['Unit price']);
    await salesAgreementPage.fillWarehouse(data['Warehouse']);
    await salesAgreementPage.fillexpirationDateInput(data['Expiration date']);

});

// ───────────────────────── SAVE ─────────────────────────

When('I Save the Agreement', async function () {
    await salesAgreementPage.clickSave();
});

// ───────────────────────── RELEASE ORDER ─────────────────────────

When('I create release order', async function () {
    //await salesAgreementPage.createReleaseOrder();
});

// ───────────────────────── ASSERTION ─────────────────────────

Then('I Successfully Released Sales Agreement', async function () {
    //await salesAgreementPage.assertSalesAgreementReleased();
});