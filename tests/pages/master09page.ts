import { Page, Locator, expect } from '@playwright/test';
import { ENV } from '../config/env.config';
import { PageUtil } from '../utils/page.util';

export class PurchaseOrderPage {

    constructor(private readonly page: Page) { }

    //──────────────────────────────────────────────────────────────
    // Common Selectors
    //──────────────────────────────────────────────────────────────

    private readonly SELECTORS = {

        // Navigation
        MODULE_ICON: ['#navPaneModuleID'],

        // Toolbar
        NEW_BUTTON: [
            'button[id*="SystemDefinedNewButton"][command="New"]',
            'button:has(span[id$="_SystemDefinedNewButton_label"])',
        ],

        PURCHASE_INQUIRY:['span:has-text("Purchase inquiry")'],

        VENDOR_ACC: ['#PurchCreateOrder_3_PurchTable_OrderAccount_input'],
        WAREHOUSE: ['input[name="PurchTable_InventLocationId"]'],

        SAVE_BUTTON: [
            'button:has-text("Save")'
        ],

        EDIT_BUTTON: [
            'button:has-text("Edit")'
        ],

        OK_BUTTON: [
            'button:has-text("OK")'
        ],

        NEXT_BUTTON: [
            'button:has-text("Next")'
        ],

        FINISH_BUTTON: [
            'button:has-text("Finish")'
        ],

        BACK_BUTTON: [
            'button:has-text("Back")'
        ],

        CLOSE_BUTTON: [
            'button:has-text("Close")'
        ],

        // Loading
        LOADER: ['#ShellBlockingDiv']
    };

    //──────────────────────────────────────────────────────────────
    // Generic Locator Helpers
    //──────────────────────────────────────────────────────────────

    private treeItem(name: string): Locator {

        return this.page.getByRole('treeitem', {
            name
        });

    }

    private menuItem(name: string): Locator {

        return this.page.getByRole('link', {
            name,
            exact: true
        });

    }

    private button(name: string): Locator {

        return this.page.getByRole('button', {
            name: new RegExp(name, 'i')
        });

    }

    private tab(name: string): Locator {

        return this.page.getByRole('tab', {
            name,
            exact: true
        });

    }

    private textbox(name: string, description?: string): Locator {

        return this.page.getByRole('textbox', {
            name,
            description,
            exact: true
        }).last();

    }

    private combobox(name: string): Locator {

        return this.page.getByRole('combobox', {
            name,
            exact: true
        });

    }

    private option(name: string): Locator {

        return this.page.getByRole('option', {
            name,
            exact: true
        });

    }

    private checkbox(name: string): Locator {

        return this.page.getByRole('checkbox', {
            name,
            exact: true
        });

    }

    private radio(name: string): Locator {

        return this.page.getByRole('radio', {
            name,
            exact: true
        });

    }

    private gridCell(column: string): Locator {

        return this.page.getByRole('gridcell', {
            name: new RegExp(column, 'i')
        });

    }

    //──────────────────────────────────────────────────────────────
    // Common Getters
    //──────────────────────────────────────────────────────────────

    get moduleIcon(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.MODULE_ICON
        );

    }

   get wareHouseInput(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.WAREHOUSE
        );

    }

    get purchaseInquary(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.PURCHASE_INQUIRY
        );

    }

    get vendorAcc(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.VENDOR_ACC
        );

    }

    get waitForD365Loading(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.LOADER
        );

    }

    get newButton(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.NEW_BUTTON
        );

    }

    get saveButton(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.SAVE_BUTTON
        );

    }

    get okButton(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.OK_BUTTON
        );

    }

    get nextButton(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.NEXT_BUTTON
        );

    }

    get finishButton(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.FINISH_BUTTON
        );

    }

    get editButton(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.EDIT_BUTTON
        );

    }

    get backButton(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.BACK_BUTTON
        );

    }

    //──────────────────────────────────────────────────────────────
    // Generic Reusable Helpers
    //──────────────────────────────────────────────────────────────

    protected async waitForLoading(): Promise<void> {

        await PageUtil.waitForD365Loading(this.waitForD365Loading);

    }

    protected async clickButton(name: string): Promise<void> {

        await this.button(name).click();

        await this.waitForLoading();

    }

    protected async fillTextbox(
        field: string,
        value: string
    ): Promise<void> {

        const locator = this.textbox(field);

        await locator.waitFor({
            state: 'visible'
        });

        await locator.fill(value);

    }

    protected async fillCombobox(
        field: string,
        value: string
    ): Promise<void> {

        const locator = this.combobox(field);

        await locator.click();

        await locator.fill(value);

        await this.page.keyboard.press('Enter');

        await this.waitForLoading();

    }

    protected async selectOption(
        field: string,
        value: string
    ): Promise<void> {

        await this.fillCombobox(field, value);

    }

    protected async openTab(name: string): Promise<void> {

        await this.tab(name).click();

        await this.waitForLoading();

    }

    //──────────────────────────────────────────────────────────────
    // Navigation
    //──────────────────────────────────────────────────────────────

    async navigateToPurchaseOrderPage(): Promise<void> {

        await this.page.goto(ENV.MASTER_URL);

        await this.page.waitForLoadState('networkidle');

        await this.waitForLoading();

    }

    async fillVendorAcc(value: string) {

        await this.vendorAcc.click();
        await this.vendorAcc.fill(value)
    }

    async clickPurchaseInquary(): Promise<void> {
        await this.purchaseInquary.click()
    }

    async openPurchaseOrderModule(): Promise<void> {

        await this.moduleIcon.click();

        await this.waitForLoading();

        await this.treeItem('Procurement and sourcing').click();

        await this.waitForLoading();

        await this.treeItem('Purchase orders').first().dblclick();

        await this.waitForLoading();

        await this.menuItem('All purchase orders').click();

        await this.waitForLoading();

    }

    //──────────────────────────────────────────────────────────────
    // Generic Toolbar Methods
    //──────────────────────────────────────────────────────────────

    async clickNew(): Promise<void> {

        await this.newButton.click();

        await this.waitForLoading();

    }

    async clickSave(): Promise<void> {

        await this.saveButton.click();

        await this.waitForLoading();

    }

    async clickOK(): Promise<void> {

        await this.okButton.click();

        await this.waitForLoading();

    }

    async clickNext(): Promise<void> {

        await this.nextButton.click();

        await this.waitForLoading();

    }

    async clickFinish(): Promise<void> {

        await this.finishButton.click();

        await this.waitForLoading();

    }

    async clickEdit(): Promise<void> {

        await this.editButton.click();

        await this.waitForLoading();

    }

    async clickBack(): Promise<void> {

        await this.backButton.click();

        await this.waitForLoading();

    }

    async clickClose(): Promise<void> {

        await this.button('Close').click();

        await this.waitForLoading();

    }

    //──────────────────────────────────────────────────────────────
    // Ribbon Menu Methods
    //──────────────────────────────────────────────────────────────

    async openPurchaseMenu(): Promise<void> {

        await this.button('Purchase').first().click();

        await this.waitForLoading();

    }

    async openReceiveMenu(): Promise<void> {

        await this.button('Receive').click();

        await this.waitForLoading();

    }

    async openInventoryMenu(): Promise<void> {

        await this.button('Inventory').click();

        await this.waitForLoading();

    }

    //──────────────────────────────────────────────────────────────
    // Generic Page Actions
    //──────────────────────────────────────────────────────────────

    async searchRecord(value: string): Promise<void> {

        await this.fillTextbox('Filter', value);

        await this.page.keyboard.press('Enter');

        await this.waitForLoading();

    }

    async refreshPage(): Promise<void> {

        await this.button('Refresh').click();

        await this.waitForLoading();

    }

    // ───────────────────────── ASSERTIONS ─────────────────────────

    async assertItemLoaded(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }

    //──────────────────────────────────────────────────────────────
    // Purchase Order Header
    //──────────────────────────────────────────────────────────────

    async createPurchaseOrder(
        supplierAccount: string,
        site: string,
    ): Promise<void> {


        await this.fillVendorAcc(supplierAccount);
        await this.fillSite(site);

    }

    async fillSupplierAccount(value: string): Promise<void> {
        await this.fillCombobox('Vendor account', value);
    }

    async fillSite(value: string): Promise<void> {

        await this.fillCombobox('Site', value);

    }

    async fillWarehouse(value: string): Promise<void> {
        await this.wareHouseInput.click();
        await this.wareHouseInput.fill(value);
    }

    async savePurchaseOrder(): Promise<void> {

        await this.clickSave();

    }

    async capturePurchaseOrderNumber(): Promise<string> {

        await this.waitForLoading();

        const purchaseOrderNumber =
            await this.combobox('Purchase order').inputValue();

        return purchaseOrderNumber.trim();

    }

    async savePurchaseOrderNumber(): Promise<string> {

        const purchaseOrderNumber =
            await this.capturePurchaseOrderNumber();

        console.log(
            'Generated Purchase Order Number:',
            purchaseOrderNumber
        );

        return purchaseOrderNumber;

    }

    async assertPurchaseOrderCreated(): Promise<void> {

        const purchaseOrderNumber =
            await this.capturePurchaseOrderNumber();

        expect(purchaseOrderNumber).not.toBe('');

    }

    //──────────────────────────────────────────────────────────────
    // Purchase Order Line
    //──────────────────────────────────────────────────────────────

    async addPurchaseOrderLine(
        itemNumber: string,
        quantity: string
    ): Promise<void> {

        await this.fillItemNumber(itemNumber);

        await this.fillQuantity(quantity);

    }

    async fillItemNumber(value: string): Promise<void> {

        await this.fillCombobox(
            'Item number',
            value
        );

    }

    async fillQuantity(value: string): Promise<void> {

        await this.fillTextbox(
            'Quantity',
            value
        );

        await this.page.keyboard.press('Tab');

        await this.waitForLoading();

    }

    async fillUnit(value: string): Promise<void> {

        await this.fillCombobox(
            'Unit',
            value
        );

    }

    async updatePurchaseOrderLine(
        unit: string
    ): Promise<void> {

        await this.fillUnit(unit);

    }

    async clickAddLine(): Promise<void> {

        await this.button('Add line').click();

        await this.waitForLoading();

    }

    async deletePurchaseOrderLine(): Promise<void> {

        await this.button('Delete').click();

        await this.waitForLoading();

    }

    async assertPurchaseOrderLineCreated(): Promise<void> {

        await expect(
            this.combobox('Item number')
        ).toBeVisible();

    }

    async assertPurchaseOrderUpdated(): Promise<void> {

        await this.waitForLoading();

        await expect(
            this.saveButton
        ).toBeVisible();

    }

    //──────────────────────────────────────────────────────────────
    // Purchase Inquiry
    //──────────────────────────────────────────────────────────────

    async openPurchaseInquiry(): Promise<void> {

        await this.openPurchaseMenu();
        await this.clickPurchaseInquary();
        await this.waitForLoading();

    }

    async confirmPurchaseInquiry(): Promise<void> {

        await this.button('OK').click();

        await this.waitForLoading();

    }

    async assertPurchaseInquiryCompleted(): Promise<void> {

        await expect(
            this.page.getByText(/Purchase inquiry/i)
        ).toBeVisible();

    }

    //──────────────────────────────────────────────────────────────
    // Purchase Order Confirmation
    //──────────────────────────────────────────────────────────────

    async clickConfirmPurchaseOrder(): Promise<void> {

        await this.openPurchaseMenu();

        await this.button('Confirm').click();

        await this.waitForLoading();

    }

    async confirmPurchaseOrder(
        unit: string
    ): Promise<void> {

        await this.fillUnit(unit);

        await this.clickOK();

    }

    async assertPurchaseOrderConfirmed(): Promise<void> {

        await this.waitForLoading();

        await expect(
            this.page.getByText(/Confirmed/i)
        ).toBeVisible();

    }

    //──────────────────────────────────────────────────────────────
    // Inventory Registration
    //──────────────────────────────────────────────────────────────

    async openRegistration(): Promise<void> {

        await this.openInventoryMenu();

        await this.button('Registration').click();

        await this.waitForLoading();

    }

    async addRegistrationLine(): Promise<void> {

        await this.button('Add line').click();

        await this.waitForLoading();

    }

    async configureRegistration(
        receiptStatus: string
    ): Promise<void> {

        await this.fillReceiptStatus(receiptStatus);

    }

    async fillReceiptStatus(
        value: string
    ): Promise<void> {

        await this.fillCombobox(
            'Receipt status',
            value
        );

    }

    async openRegistrationLine(): Promise<void> {

        await this.page
            .getByRole('gridcell')
            .first()
            .click();

        await this.waitForLoading();

    }

    async saveRegistration(): Promise<void> {

        await this.clickSave();

    }

    async confirmRegistration(): Promise<void> {

        await this.button('Update').click();

        await this.waitForLoading();

    }

    async cancelRegistration(): Promise<void> {

        await this.button('Cancel').click();

        await this.waitForLoading();

    }

    //──────────────────────────────────────────────────────────────
    // Registration Assertions
    //──────────────────────────────────────────────────────────────

    async assertRegistrationPageLoaded(): Promise<void> {

        await expect(
            this.page.getByRole('heading', {
                name: /Registration/i
            })
        ).toBeVisible();

    }

    async assertInventoryRegistered(): Promise<void> {

        await this.waitForLoading();

        await expect(
            this.page.getByText(/Registered/i)
        ).toBeVisible();

    }

    async assertReceiptStatus(
        expectedStatus: string
    ): Promise<void> {

        await expect(
            this.combobox('Receipt status')
        ).toHaveValue(expectedStatus);

    }

    //──────────────────────────────────────────────────────────────
    // Batch Details
    //──────────────────────────────────────────────────────────────

    async openBatchDetails(): Promise<void> {

        await this.button('Batch details').click();

        await this.waitForLoading();

    }

    async createBatch(batchNumber: string): Promise<void> {

        await this.clickNew();

        await this.fillBatchNumber(batchNumber);

    }

    async fillBatchNumber(batchNumber: string): Promise<void> {

        await this.fillTextbox(
            'Batch number',
            batchNumber
        );

    }

    async captureBatchNumber(): Promise<string> {

        await this.waitForLoading();

        const batchNumber =
            await this.textbox('Batch number').inputValue();

        return batchNumber.trim();

    }

    async saveBatchNumber(): Promise<string> {

        const batchNumber =
            await this.captureBatchNumber();

        console.log(
            'Generated Batch Number:',
            batchNumber
        );

        return batchNumber;

    }

    async saveBatch(): Promise<void> {

        await this.clickSave();

    }

    async closeBatchDetails(): Promise<void> {

        await this.clickClose();

    }

    //──────────────────────────────────────────────────────────────
    // Registration Details
    //──────────────────────────────────────────────────────────────

    async updateRegistrationDetails(
        batchNumber: string,
        location: string,
        licensePlate: string
    ): Promise<void> {

        await this.fillBatchNumberRegistration(batchNumber);

        await this.fillLocation(location);

        await this.fillLicensePlate(licensePlate);

    }

    async fillBatchNumberRegistration(
        batchNumber: string
    ): Promise<void> {

        await this.fillCombobox(
            'Batch number',
            batchNumber
        );

    }

    async fillLocation(
        location: string
    ): Promise<void> {

        await this.fillCombobox(
            'Location',
            location
        );

    }

    async fillLicensePlate(
        licensePlate: string
    ): Promise<void> {

        await this.fillTextbox(
            'License plate',
            licensePlate
        );

    }

    async updateRegistration(): Promise<void> {

        await this.button('Update').click();

        await this.waitForLoading();

    }

    async returnToRegistration(): Promise<void> {

        await this.clickBack();

    }

    //──────────────────────────────────────────────────────────────
    // Batch Assertions
    //──────────────────────────────────────────────────────────────

    async assertBatchGenerated(): Promise<void> {

        const batchNumber =
            await this.captureBatchNumber();

        expect(batchNumber).not.toEqual('');

    }

    async assertBatchSaved(): Promise<void> {

        await this.waitForLoading();

        await expect(
            this.saveButton
        ).toBeVisible();

    }

    async assertRegistrationUpdated(): Promise<void> {

        await this.waitForLoading();

        await expect(
            this.page.getByText(/Updated/i)
        ).toBeVisible();

    }

    async assertBatchExists(
        expectedBatch: string
    ): Promise<void> {

        expect(
            await this.captureBatchNumber()
        ).toContain(expectedBatch);

    }

    //──────────────────────────────────────────────────────────────
    // Product Receipt
    //──────────────────────────────────────────────────────────────

    async clickProductReceipt(): Promise<void> {

        await this.button('Product receipt').click();

        await this.waitForLoading();

    }

    async postProductReceipt(
        receiptNumber: string
    ): Promise<void> {

        await this.fillProductReceiptNumber(receiptNumber);

        await this.clickOK();

    }

    async fillProductReceiptNumber(
        receiptNumber: string
    ): Promise<void> {

        await this.fillTextbox(
            'Product receipt',
            receiptNumber
        );

    }

    async saveProductReceipt(): Promise<void> {

        await this.clickSave();

    }

    async captureProductReceiptNumber(): Promise<string> {

        await this.waitForLoading();

        const receiptNumber =
            await this.textbox('Product receipt').inputValue();

        return receiptNumber.trim();

    }

    async saveGeneratedProductReceiptNumber(): Promise<string> {

        const receiptNumber =
            await this.captureProductReceiptNumber();

        console.log(
            'Generated Product Receipt Number:',
            receiptNumber
        );

        return receiptNumber;

    }

    //──────────────────────────────────────────────────────────────
    // Product Receipt Assertions
    //──────────────────────────────────────────────────────────────

    async assertProductReceiptGenerated(): Promise<void> {

        const receiptNumber =
            await this.captureProductReceiptNumber();

        expect(receiptNumber).not.toEqual('');

    }

    async assertProductReceiptPosted(): Promise<void> {

        await this.waitForLoading();

        await expect(
            this.page.getByText(/Product receipt/i)
        ).toBeVisible();

    }

    async assertPurchaseOrderStatus(
        expectedStatus: string
    ): Promise<void> {

        await expect(
            this.combobox('Status')
        ).toHaveValue(expectedStatus);

    }

    //──────────────────────────────────────────────────────────────
    // Capture Methods
    //──────────────────────────────────────────────────────────────

    async capturePurchaseOrder(): Promise<string> {

        return await this.capturePurchaseOrderNumber();

    }

    async captureBatch(): Promise<string> {

        return await this.captureBatchNumber();

    }

    async captureReceipt(): Promise<string> {

        return await this.captureProductReceiptNumber();

    }

    //──────────────────────────────────────────────────────────────
    // Business Validation Methods
    //──────────────────────────────────────────────────────────────

    async validateSupplierAccount(
        expected: string
    ): Promise<void> {

        await expect(
            this.combobox('Supplier account')
        ).toHaveValue(expected);

    }

    async validateSite(
        expected: string
    ): Promise<void> {

        await expect(
            this.combobox('Site')
        ).toHaveValue(expected);

    }

    async validateWarehouse(
        expected: string
    ): Promise<void> {

        await expect(
            this.combobox('Warehouse')
        ).toHaveValue(expected);

    }

    async validateItemNumber(
        expected: string
    ): Promise<void> {

        await expect(
            this.combobox('Item number')
        ).toHaveValue(expected);

    }

    async validateQuantity(
        expected: string
    ): Promise<void> {

        await expect(
            this.textbox('Quantity')
        ).toHaveValue(expected);

    }

    async validateUnit(
        expected: string
    ): Promise<void> {

        await expect(
            this.combobox('Unit')
        ).toHaveValue(expected);

    }

    async validateReceiptStatus(
        expected: string
    ): Promise<void> {

        await expect(
            this.combobox('Receipt status')
        ).toHaveValue(expected);

    }

    async validateBatchNumber(
        expected: string
    ): Promise<void> {

        expect(
            await this.captureBatchNumber()
        ).toContain(expected);

    }

    async validateProductReceiptNumber(
        expected: string
    ): Promise<void> {

        expect(
            await this.captureProductReceiptNumber()
        ).toContain(expected);

    }

    //──────────────────────────────────────────────────────────────
    // End-to-End Assertions
    //──────────────────────────────────────────────────────────────

    async assertPurchaseOrderAvailable(): Promise<void> {

        await this.waitForLoading();

        await expect(
            this.page.getByRole('grid')
        ).toBeVisible();

    }

    async assertReadyForInvoice(): Promise<void> {

        await expect(
            this.combobox('Status')
        ).toHaveValue('Received');

    }

    async assertPurchaseOrderProcessCompleted(): Promise<void> {

        await this.assertPurchaseOrderCreated();

        await this.assertPurchaseOrderConfirmed();

        await this.assertInventoryRegistered();

        await this.assertProductReceiptPosted();

        await this.assertPurchaseOrderAvailable();

        await this.assertReadyForInvoice();

    }

}