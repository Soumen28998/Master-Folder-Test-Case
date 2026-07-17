import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { SalesAgreementPage } from '../../pages/master08page';

let salesAgreementPage: SalesAgreementPage;

//──────────────────────────────────────────────────────────────
// Navigation
//──────────────────────────────────────────────────────────────

Given('I navigate to the D365 Home page', async function () {

    salesAgreementPage = new SalesAgreementPage(this.page);

    await salesAgreementPage.navigateToSalesAgreementPage();

});

When(
    'I open Sales and Marketing and navigate to Sales Agreements',
    async function () {

        await salesAgreementPage.openSalesAgreementModule();

    }
);

Then(
    'I should be redirected to the Sales Agreements page',
    async function () {

        await salesAgreementPage.assertSalesAgreementPageLoaded();

    }
);

Then(
    'the page load completely',
    async function () {

        await salesAgreementPage.assertPageLoaded();

    }
);

//──────────────────────────────────────────────────────────────
// Create Sales Agreement Header
//──────────────────────────────────────────────────────────────

When(
    'I click the New button',
    async function () {

        await salesAgreementPage.clickNew();

    }
);

When(
    'I create a Sales Agreement with:',
    async function (dataTable: DataTable) {

        const data = dataTable.rowsHash();

        await salesAgreementPage.createSalesAgreement({

            'Customer account': data['Customer account'],

            'Customer reference': data['Customer reference'],

            'Sales agreement classification':
                data['Sales agreement classification']

        });

    }
);

Then(
    'the Sales Agreement header should be created successfully',
    async function () {

        await salesAgreementPage.assertSalesAgreementHeaderCreated();

    }
);

//──────────────────────────────────────────────────────────────
// General Tab
//──────────────────────────────────────────────────────────────

When(
    'I open the General tab',
    async function () {

        await salesAgreementPage.openGeneralTab();

    }
);

Then(
    'the Sales Agreement information should be displayed correctly',
    async function () {

        await salesAgreementPage.assertGeneralTabOpened();

    }
);

//──────────────────────────────────────────────────────────────
// General Information Validation
//──────────────────────────────────────────────────────────────

Then(
    'I verify the Customer Account',
    async function () {

        await salesAgreementPage.verifyCustomerAccount(
            this.testData.customerAccount
        );

    }
);

Then(
    'I verify the Customer Reference',
    async function () {

        await salesAgreementPage.verifyCustomerReference(
            this.testData.customerReference
        );

    }
);

Then(
    'I verify the Agreement Classification',
    async function () {

        await salesAgreementPage.verifyAgreementClassification(
            this.testData.classification
        );

    }
);

//──────────────────────────────────────────────────────────────
// Sales Agreement Line
//──────────────────────────────────────────────────────────────

When(
    'I click Add Line',
    async function () {

        await salesAgreementPage.clickAddLine();

    }
);

When(
    'I enter Sales Agreement Line Details:',
    async function (dataTable: DataTable) {

        const data = dataTable.rowsHash();

        // Store test data for later validation

        if (data['Item number']) {

            this.testData.itemNumber = data['Item number'];

        }

        if (data['Quantity']) {

            this.testData.quantity = data['Quantity'];

        }

        if (data['Unit']) {

            this.testData.unit = data['Unit'];

        }

        if (data['Unit price']) {

            this.testData.unitPrice = data['Unit price'];

        }

        await salesAgreementPage.fillSalesAgreementLine({

            'Item number': data['Item number'],

            'Quantity': data['Quantity'],

            'Unit': data['Unit'],

            'Unit price': data['Unit price']

        });

    }
);

Then(
    'the Sales Agreement Line should be created successfully',
    async function () {

        await salesAgreementPage.assertSalesAgreementLineCreated();

    }
);

//──────────────────────────────────────────────────────────────
// Agreement Expiration
//──────────────────────────────────────────────────────────────

When(
    'I update the Agreement Expiration with:',
    async function (dataTable: DataTable) {

        const data = dataTable.rowsHash();

        this.testData.expirationDate =
            data['Expiration date'];

        await salesAgreementPage.updateExpirationDate(
            data['Expiration date']
        );

    }
);

Then(
    'the Expiration Date should be updated successfully',
    async function () {

        await salesAgreementPage.assertExpirationDateUpdated();

    }
);

//──────────────────────────────────────────────────────────────
// Agreement Status
//──────────────────────────────────────────────────────────────

When(
    'I update the Agreement Status with:',
    async function (dataTable: DataTable) {

        const data = dataTable.rowsHash();

        this.testData.status = data['Status'];

        await salesAgreementPage.updateAgreementStatus(
            data['Status']
        );

    }
);

Then(
    'the Agreement Status should be updated successfully',
    async function () {

        await salesAgreementPage.assertAgreementStatusUpdated();

    }
);

//──────────────────────────────────────────────────────────────
// Save Sales Agreement
//──────────────────────────────────────────────────────────────

When(
    'I save the Sales Agreement',
    async function () {

        await salesAgreementPage.saveSalesAgreement();

    }
);

Then(
    'the Sales Agreement should be saved successfully',
    async function () {

        await salesAgreementPage.assertSalesAgreementSaved();

    }
);

//──────────────────────────────────────────────────────────────
// Capture Values
//──────────────────────────────────────────────────────────────

When(
    'I capture the Sales Agreement Number',
    async function () {

        const agreementNumber =
            await salesAgreementPage.captureSalesAgreementNumber();

        console.log(
            'Sales Agreement Number:',
            agreementNumber
        );

        this.testData.salesAgreementNumber =
            agreementNumber;

    }
);

When(
    'I capture the Agreement Status',
    async function () {

        const status =
            await salesAgreementPage.captureAgreementStatus();

        console.log(
            'Agreement Status:',
            status
        );

        this.testData.capturedStatus =
            status;

    }
);

//──────────────────────────────────────────────────────────────
// Generated Value Validations
//──────────────────────────────────────────────────────────────

Then(
    'the Sales Agreement Number should be generated',
    async function () {

        await salesAgreementPage.assertSalesAgreementNumberGenerated();

    }
);

Then(
    'the Agreement Status should be {string}',
    async function (status: string) {

        await salesAgreementPage.assertAgreementStatus(
            status
        );

    }
);

//──────────────────────────────────────────────────────────────
// Business Validations
//──────────────────────────────────────────────────────────────

Then(
    'the Customer Account should be {string}',
    async function (customerAccount: string) {

        await salesAgreementPage.validateCustomerAccount(
            customerAccount
        );

    }
);

Then(
    'the Customer Reference should be {string}',
    async function (customerReference: string) {

        await salesAgreementPage.validateCustomerReference(
            customerReference
        );

    }
);

Then(
    'the Sales Agreement Classification should be {string}',
    async function (classification: string) {

        await salesAgreementPage.validateAgreementClassification(
            classification
        );

    }
);

Then(
    'the Item Number should be {string}',
    async function (itemNumber: string) {

        await salesAgreementPage.validateItemNumber(
            itemNumber
        );

    }
);

Then(
    'the Agreement Quantity should be {string}',
    async function (quantity: string) {

        await salesAgreementPage.validateQuantity(
            quantity
        );

    }
);

Then(
    'the Agreement Unit should be {string}',
    async function (unit: string) {

        await salesAgreementPage.validateUnit(
            unit
        );

    }
);

Then(
    'the Agreement Unit Price should be {string}',
    async function (price: string) {

        await salesAgreementPage.validateUnitPrice(
            price
        );

    }
);

Then(
    'the Agreement Expiration Date should be {string}',
    async function (expirationDate: string) {

        await salesAgreementPage.validateExpirationDate(
            expirationDate
        );

    }
);

Then(
    'the Sales Agreement Status should be {string}',
    async function (status: string) {

        await salesAgreementPage.validateAgreementStatus(
            status
        );

    }
);

//──────────────────────────────────────────────────────────────
// End-to-End Validations
//──────────────────────────────────────────────────────────────

Then(
    'the Sales Agreement should be created successfully',
    async function () {

        await salesAgreementPage.assertSalesAgreementCreated();

    }
);

Then(
    'the Sales Agreement should be available in the Sales Agreements list',
    async function () {

        await salesAgreementPage.assertSalesAgreementAvailable();

    }
);

Then(
    'the Sales Agreement should be ready for Sales Order processing',
    async function () {

        await salesAgreementPage.assertReadyForSalesOrder();

    }
);

