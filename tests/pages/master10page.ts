import { Page, Locator, expect } from "@playwright/test";
import { ENV } from "../config/env.config";
import { PageUtil } from "../utils/page.util";

export class Master10Page {
    constructor(private readonly page: Page) { }

    // ────────────────────────────────────────────────────────────────
    // Selectors
    // ────────────────────────────────────────────────────────────────

    private readonly SELECTORS = {
        // Navigation
        MODULE_ICON: ["#navPaneModuleID"],

        // Toolbar
        NEW_BUTTON: [
            'button[id*="SystemDefinedNewButton"]',
            'button:has(span[id$="_SystemDefinedNewButton_label"])',
        ],
        SAVE_BUTTON: ['button:has-text("Save")'],
        OK_BUTTON: ['button:has-text("OK")'],
        CLOSE_BUTTON: ['button:has-text("Close")'],
        SELL_BUTTON: ['button[id$="Sell_button"]'],
        CONFIRM_SALES_ORDER_BUTTON: ['button[id$="buttonUpdateConfirmation"]'],
        TOGGLE_BUTTON: ['span[id$="DeliveryDate_toggle"]'],
        LOADER: ["#ShellBlockingDiv"],

        CUSTOMER_ACCOUNT: ['input[name="SalesTable_CustAccount"]'],
        SITE: ['input[id$="SalesTable_InventSiteId_input"]'],
        WAREHOUSE: ['input[name="SalesTable_InventLocationId"]'],
        CUSTOMER_REQUISITION: ['input[name="References_PurchOrderFormNum"]'],
        REQUESTED_RECEIPT_DATE: ['input[name="SalesTable_ReceiptDateRequested"]'],
        REQUESTED_SHIP_DATE: ['input[name="SalesTable_ShippingDateRequested"]'],
        SALES_AGREEMENT_ID: ['input[name="editSalesAgreementId"]'],
        ITEM_NUMBER: ['input[aria-label="Item number"]'],
        ORDERD_QUANTITY: ['input[aria-label="Quantity"]'],
        UNIT_PRICE: ['input[aria-label="Unit price"]'],
        CONFIRM_RECIPT_DATE: ['input[name="Delivery_ReceiptDateConfirmedHeader"]'],
        CONFIRM_SHIP_DATE: ['input[name="Delivery_ShippingDateConfirmedHeader"]'],
        PRINT: ['input[name="Print_Combo"]'],
        
    };

    // ────────────────────────────────────────────────────────────────
    // Generic Locators
    // ────────────────────────────────────────────────────────────────

    private treeItem(name: string): Locator {
        return this.page.getByRole("treeitem", {
            name,
        });
    }

    private menuItem(name: string): Locator {
        return this.page.getByRole("link", {
            name,
            exact: true,
        });
    }

    private button(name: string): Locator {
        return this.page.getByRole("button", {
            name: new RegExp(name, "i"),
        });
    }

    private menuLink(name: string): Locator {
        return this.page.getByRole("link", {
            name,
            exact: true,
        });
    }

    private async expandTreeItem(name: string, index: number = 0): Promise<void> {
        const item = this.treeItem(name).nth(index);

        await item.waitFor({
            state: "visible",
        });

        const expanded = await item.getAttribute("aria-expanded");

        if (expanded !== "true") {
            await item.click();
        }
    }

    // ────────────────────────────────────────────────────────────────
    // Common Getters
    // ────────────────────────────────────────────────────────────────

    get moduleIcon(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.MODULE_ICON,
        );
    }

    get customerAccount(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.CUSTOMER_ACCOUNT,
        );
    }

    get salesAgreementId(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.SALES_AGREEMENT_ID,
        );
    }

    get itemNumberInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.ITEM_NUMBER,
        );
    }

    get printInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.PRINT,
        );
    }

    get quantityInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.ORDERD_QUANTITY,
        );
    }

    get unitPriceInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.UNIT_PRICE,
        );
    }

    get toggleButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.TOGGLE_BUTTON,
        );
    }

    get confirmShipDateInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.CONFIRM_SHIP_DATE,
        );
    }

    get confirmReceiptdateInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.CONFIRM_RECIPT_DATE,
        );
    }

    get siteInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.SITE,
        );
    }

    get customerRequisitionInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.CUSTOMER_REQUISITION,
        );
    }

    get requestReceiptdateInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.REQUESTED_RECEIPT_DATE,
        );
    }

    get requestShipdateInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.REQUESTED_SHIP_DATE,
        );
    }

    get warehouseInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.WAREHOUSE,
        );
    }

    get newButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.NEW_BUTTON,
        );
    }

     get sellButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.SELL_BUTTON,
        );
    }

     get confirmSalesOrderButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.CONFIRM_SALES_ORDER_BUTTON,
        );
    }

    get saveButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.SAVE_BUTTON,
        );
    }

    get loader(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.LOADER);
    }

    get okButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.OK_BUTTON,
        );
    }

    get closeButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.CLOSE_BUTTON,
        );
    }

    get waitForD365Loading(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.LOADER);
    }

    // ────────────────────────────────────────────────────────────────
    // Navigation
    // ────────────────────────────────────────────────────────────────

    async navigateToSalesOrderPage(): Promise<void> {
        await this.page.goto(ENV.MASTER_URL);
        await this.page.waitForLoadState("domcontentloaded");
    }

    async openMenu(module: string, parent: string, menu: string): Promise<void> {
        await this.expandTreeItem(module);
        await this.expandTreeItem(parent);
        const menuItem = this.menuLink(menu);
        await menuItem.waitFor({ state: "visible" });
        await menuItem.click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    async openSalesOrderModule(): Promise<void> {
        await this.moduleIcon.click();

        await this.openMenu(
            "Sales and marketing",
            "Sales orders",
            "All sales orders",
        );

        await this.newButton.click();
    }


    // ────────────────────────────────────────────────────────────────
    // Toolbar
    // ────────────────────────────────────────────────────────────────

    async clickNew(): Promise<void> {
        await this.newButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickSell(): Promise<void> {
        await this.sellButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickConfirmSalesOrder(): Promise<void> {
        await this.confirmSalesOrderButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickSave(): Promise<void> {
        await this.saveButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickOK(): Promise<void> {
        await this.okButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickClose(): Promise<void> {
        await this.closeButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickToggle(): Promise<void> {
        await this.toggleButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }
    //--------------------------------METHODS---------------------------------

    async fillCustomerAccount(value: string) {
        await this.customerAccount.click();
        await this.customerAccount.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillSite(value: string) {
        await this.siteInput.click();
        await this.siteInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillSalesAgreementIdInput(value: string) {
        await this.salesAgreementId.click();
        await this.salesAgreementId.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillWarehouse(value: string) {
        await this.warehouseInput.click();
        await this.warehouseInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillCustomerRequisition(value: string) {
        await this.customerRequisitionInput.click();
        await this.customerRequisitionInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillRequestReceiptdate(value: string) {
        await this.requestReceiptdateInput.click();
        await this.requestReceiptdateInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillRequestShipdate(value: string) {
        await this.requestShipdateInput.click();
        await this.requestShipdateInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillItemnumberInput(value: string) {
        await this.itemNumberInput.click();
        await this.itemNumberInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillOrderQuantity(value: string) {
        await this.quantityInput.click();
        await this.quantityInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillunitpriceInput(value: string) {
        await this.unitPriceInput.click();
        await this.unitPriceInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillconfirmShipdateInput(value: string) {
        await this.confirmShipDateInput.click();
        await this.confirmShipDateInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillconfirmReceiptdateInput(value: string) {
        await this.confirmReceiptdateInput.click();
        await this.confirmReceiptdateInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillprintInput(value: string) {
        await this.printInput.click();
        await this.printInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async confirmSalesOrder(): Promise<void> {

    // Click the main OK button
    await this.okButton.click();
    await PageUtil.waitForD365Loading(this.waitForD365Loading);

    // Handle confirmation popup if it appears
    const dialogOk = this.page
        .locator('[role="dialog"]')
        .getByRole('button', { name: /^OK$/ });

    if (await dialogOk.isVisible({ timeout: 5000 }).catch(() => false)) {
        await dialogOk.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }
}

    // ───────────────────────── ASSERTIONS ─────────────────────────

    async assertProductLoaded(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }

}
