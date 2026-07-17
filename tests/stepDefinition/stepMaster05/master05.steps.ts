import { Given, When, Then } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { master05Page } from "../../pages/master05page";

let productPage: master05Page;

// ───────────────────────── BACKGROUND ─────────────────────────

Given("I navigate to the Orkla dashboard", async function () {
  productPage = new master05Page(this.page);

  await productPage.navigateToProductPage();
});

// ───────────────────────── NAVIGATION ─────────────────────────

When("I click on module icon", async function () {
  await productPage.clickModuleIcon();
});

When("I click on Product information management", async function () {
  await productPage.openProductInformationManagement();
});

When("I click on products", async function () {
  await productPage.openProducts();
});

Then(
  "I should be redirected to the Orkla UAT2 Product Management page",
  async function () {
    await productPage.assertItemLoaded();
  },
);

Then("the product page loads completely", async function () {
  await productPage.assertItemLoaded();
});

// ───────────────────────── PRODUCT CREATION ─────────────────────────

When("I click the New button to create a new product", async function () {
  await productPage.clickNew();
});

When(
  "I fill in the Product Creation section with:",
  async function (dataTable) {
    const data = dataTable.rowsHash();

    await productPage.fillProductCreation(data);
  },
);

When("I click OK to create the product", async function () {
  await productPage.clickOK();
});

// ───────────────────────── PRODUCT DETAILS ─────────────────────────

When("I fill in the Product Details section with:", async function (dataTable) {
  const data = dataTable.rowsHash();

  await productPage.fillProductDetails(data);
  await productPage.fillgloballifeCycleStateInput(data.ProductLifecycle);
});

When("I save the product record", async function () {
  await productPage.saveProduct();
});

Then("the product is created successfully", async function () {
  await productPage.assertItemLoaded();
});

// ───────────────────────── RELEASE PRODUCT ─────────────────────────

When("I click Release Products", async function () {
  await productPage.clickReleaseProducts();
});

When("I search for the product using:", async function (dataTable) {
  const data = dataTable.rowsHash();

  await productPage.searchItemNumber(data.ItemNumber);
});

When("I select the product for release:", async function (dataTable) {
  const data = dataTable.rowsHash();

  //await productPage.selectProductForRelease(data.ItemNumber);
});

When("I filter the company with:", async function (dataTable) {
  const data = dataTable.rowsHash();
  await productPage.filterCompany(data.Company);
});

When("I confirm the product release", async function () {
  await productPage.finishRelease();
});

Then(
  "the product is released successfully to the selected company",
  async function () {
    await productPage.assertItemLoaded();
  },
);

// ───────────────────────── PRODUCT TEMPLATE ─────────────────────────

When("I open the Product tab", async function (dataTable) {
    const data = dataTable.rowsHash();

  await productPage.openProductTab();
  await productPage.selectProductForRelease(data.ItemNumber);
});

When("I click Apply template", async function () {
  await productPage.clickApplyTemplate();
});

When("I select product template:", async function (dataTable) {
  const data = dataTable.rowsHash();
  await productPage.selectProductTemplate(data.TemplateName);
});

When("I confirm the template", async function () {
  await productPage.confirmTemplate();
});

Then("the template is applied successfully", async function () {
  await productPage.assertItemLoaded();
});

// ───────────────────────── SALES TAX CONFIGURATION ─────────────────────────

When("I enable edit mode", async function () {
  await productPage.enableEditMode();
});

When("I configure Item Sales Tax Group:", async function (dataTable) {
  const data = dataTable.rowsHash();

  await productPage.configureSalesTaxGroup(data.ItemSalesTaxGroup);
});

Then("sales tax group should be updated", async function () {
  await productPage.assertItemLoaded();
});

// ───────────────────────── PURCHASE SETUP ─────────────────────────

When("I open Purchase Setup", async function () {
  await productPage.openPurchaseSetup();
});

When("I add Approved Vendor:", async function (dataTable) {
  const data = dataTable.rowsHash();

  await productPage.addApprovedVendor(data.Vendor);
});

When("I save the purchase setup", async function () {
  await productPage.savePurchaseSetup();
});

Then("vendor should be added successfully", async function () {
  await productPage.assertItemLoaded();
});

// ───────────────────────── PURCHASE PARAMETERS ─────────────────────────

When("I configure purchase parameters:", async function (dataTable) {
  const data = dataTable.rowsHash();

  await productPage.configurePurchaseParameters(data);
});

When("I save the changes", async function () {
  await productPage.saveChanges();
});

Then("purchase configuration should be saved", async function () {
  await productPage.assertItemLoaded();
});

// ───────────────────────── UNIT CONVERSION ─────────────────────────

When("I open Unit Conversion", async function () {
  await productPage.openUnitConversion();
});

When("I create unit conversion:", async function (dataTable) {
  const data = dataTable.rowsHash();

  await productPage.createUnitConversion(data);
});

Then("unit conversion should be created", async function () {
  await productPage.assertItemLoaded();
});

// ───────────────────────── PURCHASE PRICE ─────────────────────────

When("I update Purchase Price:", async function (dataTable) {
  const data = dataTable.rowsHash();

  await productPage.updatePurchasePrice(data.Price);
});

// ───────────────────────── COST PRICE ─────────────────────────

When("I update Cost Price:", async function (dataTable) {
  const data = dataTable.rowsHash();

  await productPage.updateCostPrice(data.Price);
});

When("I save the record", async function () {
  await productPage.savePricing();
});

Then("pricing should be saved successfully", async function () {
  await productPage.assertItemLoaded();
});

