import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { Master17Page } from "../../pages/master17page";

let master17Page: Master17Page;

// ───────────────────────── NAVIGATION ─────────────────────────

Given("I navigate to the Orkla Trade Agreement dashboard", async function () {
  master17Page = new Master17Page(this.page);
  await master17Page.navigateToSalesOrderPage();
});

When("I open the Trade Agreement page", async function () {
  await master17Page.openSalesOrderModule();
});

// ───────────────────────── CREATE TRADE AGREEMENT ─────────────────────────

When(
  "I create a new Trade Agreement and save",
  async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();

    await master17Page.fillnameInput(data["Name"]);
    await master17Page.filldescriptionInput(data["Description"]);

    await master17Page.clickSave();
  },
);

// ───────────────────────── LINES ─────────────────────────

When("I click on Line button", async function () {
  await master17Page.clickLine();
});

// ───────────────────────── JOURNAL LINE ─────────────────────────

When("I fill Journal line with:", async function (dataTable: DataTable) {
  const data = dataTable.rowsHash();

  await master17Page.fillPartyCodeInput(data["Party Code Type"]);
  //await master17Page.fillAccountInput(data["Account Section"]);
  await master17Page.fillProductCodeInput(data["Product Code Type"]);
  await master17Page.fillItemRelationInput(data["Item Relation"]);
  await master17Page.fillAmountInput(data["Amount in Currency"]);
  await master17Page.fillCurrencyInput(data["Currency"]);
});

// ───────────────────────── DETAILS TAB ─────────────────────────

When(
  "I click on Details tab fill with:",
  async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();

    //await master17Page.clickDetailsTab();
    await master17Page.expandSection('Details');
    await master17Page.fillFromDateInput(data["From Date"]);
    await master17Page.fillToDateInput(data["To Date"]);
  },
);

// ───────────────────────── SAVE DETAILS ─────────────────────────

When("I save the Trade Agreement details", async function () {
  await master17Page.clickSave();
});

// ───────────────────────── POST ─────────────────────────

When("I click on Post button and then OK", async function () {
  await master17Page.clickPost();
  await master17Page.clickOK();
});

// ───────────────────────── SHOW LOOKUP ─────────────────────────

When("I click on Show lookup button", async function (dataTable: DataTable) {
  const data = dataTable.rowsHash();
  await master17Page.clickShow();
  await master17Page.fillPartyCodeInput(data["Show"]);
});

// ───────────────────────── PRICE DISCOUNT JOURNAL ─────────────────────────

When(
  "I click on price discount journal button and then click on Apply",
  async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();
    await master17Page.clickPriceDiscount();
    await master17Page.fillPriceDiscountInput(data["Price discount"]);
    await master17Page.clickApply();
  },
);

// ───────────────────────── ASSERTION ─────────────────────────

Then("the Trade Agreement should be processed successfully", async function () {
  await master17Page.assertProductLoaded();
});
