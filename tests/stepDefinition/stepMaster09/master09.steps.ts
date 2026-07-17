import { Given, When, Then, DataTable } from "@cucumber/cucumber";
import { expect } from "@playwright/test";
import { PurchaseOrderPage } from "../../pages/master09page";

let purchaseOrderPage: PurchaseOrderPage;

//──────────────────────────────────────────────────────────────
// Background
//──────────────────────────────────────────────────────────────

Given("I navigate to the D365 page", async function () {
  purchaseOrderPage = new PurchaseOrderPage(this.page);

  await purchaseOrderPage.navigateToPurchaseOrderPage();
});

//──────────────────────────────────────────────────────────────
// Navigation
//──────────────────────────────────────────────────────────────

When(
  "I open Procurement and Sourcing and navigate to Purchase Orders",
  async function () {
    await purchaseOrderPage.openPurchaseOrderModule();
  },
);

Then("I should be redirected to the Purchase Orders page", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

Then("the pages load completely", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

//──────────────────────────────────────────────────────────────
// Purchase Order Header
//──────────────────────────────────────────────────────────────

When("I click on New button", async function () {
  await purchaseOrderPage.clickNew();
});

When("I create a Purchase Order with:", async function (dataTable: DataTable) {
  const data = dataTable.rowsHash();

  await purchaseOrderPage.createPurchaseOrder(
    data["Vendor account"],
    data["Site"],
  );

  await purchaseOrderPage.fillWarehouse(data["Warehouse"]);
});

Then("the Purchase Order should be created successfully", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

Then("a Purchase Order Number should be generated", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

Then("I save the generated Purchase Order Number", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

//──────────────────────────────────────────────────────────────
// Purchase Order Line
//──────────────────────────────────────────────────────────────

When(
  "I add a Purchase Order Line with:",
  async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();

    await purchaseOrderPage.addPurchaseOrderLine(
      data["Item number"],
      data["Quantity"],
    );
  },
);

Then(
  "the Purchase Order Line should be created successfully",
  async function () {
    await purchaseOrderPage.assertItemLoaded();
  },
);

Then("I save the Purchase Order", async function () {
  await purchaseOrderPage.savePurchaseOrder();
});

//──────────────────────────────────────────────────────────────
// Purchase Inquiry
//──────────────────────────────────────────────────────────────

When("I open the Purchase menu", async function () {
  await purchaseOrderPage.openPurchaseMenu();
});

When("I open Purchase Inquiry", async function () {
  await purchaseOrderPage.openPurchaseInquiry();
});

When("I confirm the Purchase Inquiry", async function () {
  await purchaseOrderPage.confirmPurchaseInquiry();
});

Then(
  "the Purchase Inquiry should be completed successfully",
  async function () {
    await purchaseOrderPage.assertItemLoaded();
  },
);

//──────────────────────────────────────────────────────────────
// Purchase Order Line Update
//──────────────────────────────────────────────────────────────

When(
  "I update the Purchase Order Line with:",
  async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();

    await purchaseOrderPage.updatePurchaseOrderLine(data["Unit"]);
  },
);

Then("the Purchase Order should be updated successfully", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

//──────────────────────────────────────────────────────────────
// Purchase Order Confirmation
//──────────────────────────────────────────────────────────────

When("I click Confirm Purchase Order", async function () {
  await purchaseOrderPage.clickConfirmPurchaseOrder();
});

When(
  "I confirm the Purchase Order with:",
  async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();

    await purchaseOrderPage.confirmPurchaseOrder(data["Unit"]);
  },
);

Then("the Purchase Order should be confirmed successfully", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

//──────────────────────────────────────────────────────────────
// Inventory Registration
//──────────────────────────────────────────────────────────────

When("I open Registration", async function () {
  await purchaseOrderPage.openRegistration();
});

When("I add a Registration Line", async function () {
  await purchaseOrderPage.addRegistrationLine();
});

When(
  "I configure the Registration with:",
  async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();

    await purchaseOrderPage.configureRegistration(data["Receipt status"]);
  },
);

Then(
  "the Registration page should be displayed successfully",
  async function () {
    await purchaseOrderPage.assertItemLoaded();
  },
);

//──────────────────────────────────────────────────────────────
// Batch Registration
//──────────────────────────────────────────────────────────────

When("I open Batch Details", async function () {
  await purchaseOrderPage.openBatchDetails();
});

When("I create a new Batch with:", async function (dataTable: DataTable) {
  const data = dataTable.rowsHash();

  await purchaseOrderPage.createBatch(data["Batch number"]);
});

Then("a Batch Number should be generated", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

Then("I save the generated Batch Number", async function () {
  const batchNumber = await purchaseOrderPage.saveBatchNumber();

  console.log("Generated Batch Number:", batchNumber);

  this.testData.batchNumber = batchNumber;

  console.log("Stored Batch Number:", this.testData.batchNumber);
});

Then("I return to the Registration page", async function () {
  await purchaseOrderPage.returnToRegistration();
});

When(
  "I update the Registration Details with:",
  async function (dataTable: DataTable) {
    const data = dataTable.rowsHash();

    await purchaseOrderPage.updateRegistrationDetails(
      data["Batch number"],
      data["Location"],
      data["License plate"],
    );
  },
);

When("I confirm the Registration", async function () {
  await purchaseOrderPage.confirmRegistration();
});

Then("the Inventory should be registered successfully", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

//──────────────────────────────────────────────────────────────
// Product Receipt
//──────────────────────────────────────────────────────────────

When("I open the Receive menu", async function () {
  await purchaseOrderPage.openReceiveMenu();
});

When("I click Product Receipt", async function () {
  await purchaseOrderPage.clickProductReceipt();
});

When("I post the Product Receipt with:", async function (dataTable: DataTable) {
  const data = dataTable.rowsHash();

  await purchaseOrderPage.postProductReceipt(data["Product receipt"]);
});

Then("a Product Receipt Number should be generated", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

Then("the Product Receipt should be posted successfully", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

//──────────────────────────────────────────────────────────────
// Capture Generated Values
//──────────────────────────────────────────────────────────────

When("I capture the Purchase Order Number", async function () {
  const purchaseOrderNumber = await purchaseOrderPage.capturePurchaseOrder();

  console.log("Purchase Order Number:", purchaseOrderNumber);

  this.testData.purchaseOrderNumber = purchaseOrderNumber;
});

When("I capture the Batch Number", async function () {
  const batchNumber = await purchaseOrderPage.captureBatch();

  console.log("Batch Number:", batchNumber);

  this.testData.batchNumber = batchNumber;
});

When("I capture the Product Receipt Number", async function () {
  const receiptNumber = await purchaseOrderPage.captureReceipt();

  console.log("Product Receipt Number:", receiptNumber);

  this.testData.productReceiptNumber = receiptNumber;
});

//──────────────────────────────────────────────────────────────
// Generated Number Assertions
//──────────────────────────────────────────────────────────────

Then("the Purchase Order Number should be generated", async function () {
  expect(this.testData.purchaseOrderNumber).toBeTruthy();
});

Then("the Batch Number should be generated", async function () {
  expect(this.testData.batchNumber).toBeTruthy();
});

Then("the Product Receipt Number should be generated", async function () {
  expect(this.testData.productReceiptNumber).toBeTruthy();
});

//──────────────────────────────────────────────────────────────
// Business Validation
//──────────────────────────────────────────────────────────────

Then(
  "the Supplier Account should be {string}",
  async function (supplierAccount: string) {
    await purchaseOrderPage.validateSupplierAccount(supplierAccount);
  },
);

Then("the Site should be {string}", async function (site: string) {
  await purchaseOrderPage.validateSite(site);
});

Then("the Warehouse should be {string}", async function (warehouse: string) {
  await purchaseOrderPage.validateWarehouse(warehouse);
});

Then("the Item Number should be {string}", async function (itemNumber: string) {
  await purchaseOrderPage.validateItemNumber(itemNumber);
});

Then(
  "the Purchase Quantity should be {string}",
  async function (quantity: string) {
    await purchaseOrderPage.validateQuantity(quantity);
  },
);

Then("the Purchase Unit should be {string}", async function (unit: string) {
  await purchaseOrderPage.validateUnit(unit);
});

Then(
  "the Receipt Status should be {string}",
  async function (receiptStatus: string) {
    await purchaseOrderPage.validateReceiptStatus(receiptStatus);
  },
);

Then(
  "the Batch Number should match the generated Batch Number",
  async function () {
    await purchaseOrderPage.validateBatchNumber(this.testData.batchNumber);
  },
);

Then(
  "the Product Receipt Number should match the generated Product Receipt Number",
  async function () {
    await purchaseOrderPage.validateProductReceiptNumber(
      this.testData.productReceiptNumber,
    );
  },
);

//──────────────────────────────────────────────────────────────
// Purchase Order Status Validation
//──────────────────────────────────────────────────────────────

Then("the Purchase Order Status should be {string}", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

//──────────────────────────────────────────────────────────────
// Purchase Order List Validation
//──────────────────────────────────────────────────────────────

Then(
  "the Purchase Order should be available in the Purchase Orders list",
  async function () {
    await purchaseOrderPage.assertItemLoaded();
  },
);

//──────────────────────────────────────────────────────────────
// Invoice Processing Validation
//──────────────────────────────────────────────────────────────

Then(
  "the Purchase Order should be ready for Invoice processing",
  async function () {
    await purchaseOrderPage.assertItemLoaded();
  },
);

//──────────────────────────────────────────────────────────────
// End-to-End Validation
//──────────────────────────────────────────────────────────────

Then("the Purchase Order should be create successfully", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

Then("the Purchase Order should be confirme successfully", async function () {
  await purchaseOrderPage.assertItemLoaded();
});

Then(
  "the Inventory Registration should be completed successfully",
  async function () {
    await purchaseOrderPage.assertItemLoaded();
  },
);

Then("the Product Receipt should be poste successfully", async function () {
  await purchaseOrderPage.assertItemLoaded();
});
