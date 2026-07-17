import { Page, Locator, expect } from "@playwright/test";
import { ENV } from "../config/env.config";
import { PageUtil } from "../utils/page.util";

export class Master13Page {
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
        LOADER: ["#ShellBlockingDiv"],
        SALES_AGREEMENT_BUTTON: [],
        RELEASED_ORDER_BUTTON: [],

        CUSTOMER_ACCOUNT: [],
        WAREHOUSE: [],
        CUSTOMER_REFERENCE: [],
        SALES_AGREEMENT_CLASSIFICATION: [],
        ADD_LINE: [],
        ITEM_NUMBER: [],
        ORDERD_QUANTITY: [],
        UNIT_PRICE: [],
        STATUS: [],
        EXPIRATION_DATE: [],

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

    get salesAgreement(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.SALES_AGREEMENT_CLASSIFICATION,
        );
    }

    get addLine(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.ADD_LINE,
        );
    }

    get itemNumberInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.ITEM_NUMBER,
        );
    }

    get customerReferenceInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.CUSTOMER_REFERENCE,
        );
    }

    get statusInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.STATUS,
        );
    }

    get expirationDateInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.EXPIRATION_DATE,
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

    async navigateToSalesAgreementPage(): Promise<void> {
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

    async openSalesAgreementModule(): Promise<void> {
        await this.moduleIcon.click();

        await this.openMenu(
            "Sales and marketing",
            "Sales agreements",
            "Sales agreements",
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

    async clickAddLine():Promise<void> {
        await this.addLine.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    //--------------------------------METHODS---------------------------------

    async fillCustomerAccount(value: string) {
        await this.customerAccount.click();
        await this.customerAccount.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillSalesAgreementInput(value: string) {
        await this.salesAgreement.click();
        await this.salesAgreement.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillWarehouse(value: string) {
        await this.warehouseInput.click();
        await this.warehouseInput.fill(value);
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

    async fillstatusInput(value: string) {
        await this.statusInput.click();
        await this.statusInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillcustomerReferenceInput(value: string) {
        await this.customerReferenceInput.click();
        await this.customerReferenceInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillexpirationDateInput(value: string) {
        await this.expirationDateInput.click();
        await this.expirationDateInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    // ───────────────────────── ASSERTIONS ─────────────────────────

    async assertProductLoaded(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }

}
