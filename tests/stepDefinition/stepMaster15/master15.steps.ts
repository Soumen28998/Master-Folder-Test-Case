import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { Master15Page } from "../../pages/master15page";

let master15Page: Master15Page;

// ───────────────────────── NAVIGATION ─────────────────────────

Given("I navigate to the Orkla Trade Agreement Supplier and EU Customer dashboard", async function () {
    master15Page = new Master15Page(this.page);
    await master15Page.navigateToSalesOrderPage();
});

When("I open the Trade Agreement Supplier and EU Customer page", async function () {
    await master15Page.openSalesOrderModule();
});

When("I fill Item Number and apply", async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();

    await master15Page.fillItemNumberInput(data["Item Number"]);
    await master15Page.clickApply();
    await master15Page.clickPurchase();
    await master15Page.clickCreateTradeAgreement();
});

When("I click on new button", async function () {
    await master15Page.clickNew();
});

When(
  "I create a new Trade Agreement",
  async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();

    await master15Page.fillnameInput(data["Name"]);
    await master15Page.filldescriptionInput(data["Description"]);

    await master15Page.clickSave();
  },
);

// ───────────────────────── LINES ─────────────────────────

When("I click On Line button", async function () {
  await master15Page.clickLine();
});

// ───────────────────────── JOURNAL LINE ─────────────────────────

When("I fill Journal line with", async function (dataTable: DataTable) {
  const data = dataTable.rowsHash();

  await master15Page.fillPartyCodeInput(data["Party Code Type"]);
  //await master15Page.fillAccountInput(data["Account Section"]);
  await master15Page.fillProductCodeInput(data["Product Code Type"]);
  await master15Page.fillItemRelationInput(data["Item Relation"]);
  await master15Page.fillAmountInput(data["Amount in Currency"]);
  await master15Page.fillCurrencyInput(data["Currency"]);
});

// ───────────────────────── DETAILS TAB ─────────────────────────

When(
  "I click on Details tab fill with",
  async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();

    //await master15Page.clickDetailsTab();
    await master15Page.expandSection('Details');
    await master15Page.fillFromDateInput(data["From Date"]);
    await master15Page.fillToDateInput(data["To Date"]);
  },
);

// ───────────────────────── SAVE DETAILS ─────────────────────────

When("I save the Trade Agreement detail", async function () {
  await master15Page.clickSave();
});

// ───────────────────────── POST ─────────────────────────

When("I click on Post button and OK", async function () {
  await master15Page.clickPost();
  await master15Page.clickOK();
});

// ───────────────────────── SHOW LOOKUP ─────────────────────────

When("I click on Show Lookup button", async function (dataTable: DataTable) {
  const data = dataTable.rowsHash();
  await master15Page.clickShow();
  await master15Page.fillPartyCodeInput(data["Show"]);
});

// ───────────────────────── PRICE DISCOUNT JOURNAL ─────────────────────────

When(
  "I click on price discount journal button and click on Apply",
  async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();
    await master15Page.clickPriceDiscount();
    await master15Page.fillPriceDiscountInput(data["Price discount"]);
    await master15Page.clickApply();
  },
);

// ───────────────────────── ASSERTION ─────────────────────────

Then("the Trade Agreement Supplier and EU Customer should be processed successfully", async function () {
  await master15Page.assertProductLoaded();
});
