/*import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { ProductPage } from '../../pages/productpage';

let productPage: ProductPage;

// ───────────────────────── BACKGROUND ─────────────────────────

Given('I navigate to the Orkla dashboard', async function () {
    productPage = new ProductPage(this.page);
    await productPage.navigateToProductpage();
});

// ───────────────────────── NAVIGATION ─────────────────────────

When('I click on module icon', async function () {
    await productPage.moduleIcon.click();
});

When('I click on Product information management', async function () {
    await productPage.pimText.click();
});

When('I click on products', async function () {
    await productPage.productsMenu.first().click();
});

Then('I should be redirected to the Orkla UAT2 Product Management page', async function () {
    await productPage.assertProductLoaded();
});

Then('the product page loads completely', async function () {
    await productPage.assertProductLoaded();
});

// ───────────────────────── PRODUCT CREATION ─────────────────────────

When('I click the New button to create a new product', async function () {
    await productPage.clickNew();
});

When('I fill in the Product Creation section with:', async function (dataTable) {
    const data = dataTable.rowsHash();

    await productPage.selectProductType(data.ProductType);
    await productPage.fillProductName(data.ProductName);
    await productPage.fillSearchName(data.SearchName);
    await productPage.fillselectLanguage(data.Language);
    await productPage.fillselectUnit(data.Unit);
});

When('I click OK to create the product', async function () {
    await productPage.clickOK();
});

// ───────────────────────── PRODUCT DETAILS ─────────────────────────

When('I fill in the Product Details section with:', async function (dataTable) {
    const data = dataTable.rowsHash();

    await productPage.selectProductScope(data.ProductScope);
    await productPage.selectOwnerLegalEntity(data.OwnerLegalEntity);
    await productPage.selectOwnerGroup(data.ProductOwnerGroup);
    await productPage.selectLifecycleState(data.ProductLifecycle);
});

When('I save the product record', async function () {
    await productPage.clickSave();
});

Then('the product is created successfully', async function () {
    await productPage.assertProductLoaded();
});

// ───────────────────────── RELEASE FLOW ─────────────────────────

When('I click Release Products', async function () {
    await productPage.releaseProduct();
});

When('I search for the product using:', async function (dataTable) {
    const data = dataTable.rowsHash();
    await productPage.searchItemNumber(data.ItemNumber);
    await productPage.clickNext();
});

When('I filter the company with:', async function (dataTable) {
    const data = dataTable.rowsHash();
    await productPage.selectCompany(data.Company);
    await productPage.selectCompanyvalue(data.company);
    await productPage.clickNext();
    await productPage.finishRelease();
    await productPage.clickBack();
});

When('I select the product for release', async function (dataTable) {
    const data = dataTable.rowsHash();
    await productPage.moduleIcon.click();
    await productPage.ReleasedProduct();
    await productPage.selectProductForRelease(data.ItemNumber);
});

When('I confirm the product release', async function () {
    await productPage.selectName();
});

Then('the product is released successfully to the selected company', async function () {
    await productPage.assertProductLoaded();
});*/