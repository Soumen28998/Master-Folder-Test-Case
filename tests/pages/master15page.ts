import { Page, Locator, expect } from "@playwright/test";
import { ENV } from "../config/env.config";
import { PageUtil } from "../utils/page.util";

export class Master15Page {
    constructor(private readonly page: Page) { }

    // ────────────────────────────────────────────────────────────────
    // Selectors
    // ────────────────────────────────────────────────────────────────

    private readonly SELECTORS = {
        // Navigation
        MODULE_ICON: ["#navPaneModuleID"],

        // Toolbar
        NEW_BUTTON: ['button[id^="PriceDiscAdmTable_"][id$="SystemDefinedNewButton"]'],
        SAVE_BUTTON: ['button[id^="PriceDiscAdmTable_"][id$="SystemDefinedSaveButton"]'],
        OK_BUTTON: ['button:has-text("OK")'],
        CLOSE_BUTTON: ['button:has-text("Close")'],
        LINE_BUTTON: ['button[id^="PriceDiscAdmTable_"][id$="PriceDiscAdm"]'],
        POST_BUTTON: ['button:has-text("Post")'],
        APPLY_BUTTON: ['button:has-text("Apply")'],
        PURCHASE_BUTTON: ['button:has-text("Purchase")'],
        CREATE_TRADE_AGREEMENT_BUTTON: ['button[id$="PurchasePriceDiscAdmTableCreateAction"]'],
        SHOW_LOOKUP_BUTTON: ['input[name="AllOpenPosted"]'],
        PRICE_DISCOUNT_BUTTON: [
            '[data-dyn-columnname="PriceDiscAdmTable_JournalNum"]',
        ],
        LOADER: ["#ShellBlockingDiv"],

        NAME_INPUT: ['input[id^="PriceDiscAdmTable_JournalName_"][id$="_input"]'],
        DESCRIPTION_INPUT: ['input[id^="PriceDiscAdmTable_Name_"][id$="_input"]'],
        PARTY_CODE_TYPE_INPUT: ['input[aria-label="Party code type"]'],
        ACCOUNT_SECTION: ['input[aria-label="Account selection"]'],
        ITEM_RELATION: ['input[aria-label="Item relation"]'],
        PRODUCT_CODE_TYPE_INPUT: ['input[aria-label="Product code type"]'],
        AMOUNT_IN_CURRENCY: ['input[aria-label="Amount in currency"]'],
        PRICE_DISCOUNT_BUTTON_AREALABLE: [
            'input[name="FilterField_PriceDiscAdmTable_JournalNum_JournalNum_Input_0"]',
        ],
        CURRENCY: ['input[aria-label="Currency"]'],
        DETAILS_TAB: ['button[aria-label="Details"]'],
        FROM_DATE: ['input[name="FromDate"]'],
        TO_DATE: ['input[name="ToDate"]'],
        ITEM_NUMBER: ['[data-dyn-columnname="InventTable_ItemIdGrid"]'],
        ITEM_NUMBER_AREA: ['input[name="FilterField_InventTable_ItemIdGrid_ItemId_Input_0"]'],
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

    private section(sectionName: string): Locator {
        return this.page.getByRole("button", {
            name: sectionName,
            exact: true,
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

    get purchaseButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.PURCHASE_BUTTON,
        );
    }

    get createTradeAgreementButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.CREATE_TRADE_AGREEMENT_BUTTON,
        );
    }

    get newButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.NEW_BUTTON,
        );
    }

    get itemNumber(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.ITEM_NUMBER,
        );
    }

    get itemNumberArea(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.ITEM_NUMBER_AREA,
        );
    }

    get lineButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.LINE_BUTTON,
        );
    }

    get postButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.POST_BUTTON,
        );
    }

    get applyButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.APPLY_BUTTON,
        );
    }

    get showButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.SHOW_LOOKUP_BUTTON,
        );
    }

    get priceDiscountButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.PRICE_DISCOUNT_BUTTON,
        );
    }

    get saveButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.SAVE_BUTTON,
        );
    }

    get nameInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.NAME_INPUT,
        );
    }

    get partycodeInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.PARTY_CODE_TYPE_INPUT,
        );
    }

    get accountSectionInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.ACCOUNT_SECTION,
        );
    }

    get itemRelationInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.ITEM_RELATION,
        );
    }

    get productCodeInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.PRODUCT_CODE_TYPE_INPUT,
        );
    }

    get amountInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.AMOUNT_IN_CURRENCY,
        );
    }

    get fromDateInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.FROM_DATE,
        );
    }

    get toDateInput(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.TO_DATE);
    }

    get PriceInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.PRICE_DISCOUNT_BUTTON_AREALABLE,
        );
    }

    get CurrencyInput(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.CURRENCY);
    }

    get DetailsTab(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.DETAILS_TAB,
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

    get descriptionInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.DESCRIPTION_INPUT,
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
            "Product information management",
            "Products",
            "Released products",
        );
    }

    // ────────────────────────────────────────────────────────────────
    // Toolbar
    // ────────────────────────────────────────────────────────────────

    async clickNew(): Promise<void> {
        await this.newButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickPurchase(): Promise<void> {
        await this.purchaseButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickCreateTradeAgreement(): Promise<void> {
        await this.createTradeAgreementButton.click();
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

    async clickLine(): Promise<void> {
        await this.lineButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickPost(): Promise<void> {
        await this.postButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickApply(): Promise<void> {
        await this.applyButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickShow(): Promise<void> {
        await this.showButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickPriceDiscount(): Promise<void> {
        await this.priceDiscountButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickDetailsTab(): Promise<void> {
        await this.DetailsTab.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async expandSection(sectionName: string): Promise<void> {
        const section = this.section(sectionName);
        await section.waitFor({ state: "visible" });
        if ((await section.getAttribute("aria-expanded")) !== "true") {
            await section.click();
            await expect(section).toHaveAttribute("aria-expanded", "true");
            await PageUtil.waitForD365Loading(this.waitForD365Loading);
        }
    }
    //--------------------------------METHODS---------------------------------

    async fillnameInput(value: string) {
        await this.nameInput.click();
        await this.nameInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillItemNumberInput(value: string) {
        await this.itemNumber.click();
        await this.itemNumberArea.click();
        await this.itemNumberArea.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async filldescriptionInput(value: string) {
        await this.descriptionInput.click();
        await this.descriptionInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillPartyCodeInput(value: string) {
        await this.partycodeInput.click();
        await this.partycodeInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillAccountInput(value: string) {
        await this.accountSectionInput.click();
        await this.accountSectionInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillItemRelationInput(value: string) {
        await this.itemRelationInput.click();
        await this.itemRelationInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillProductCodeInput(value: string) {
        await this.productCodeInput.click();
        await this.productCodeInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillAmountInput(value: string) {
        await this.amountInput.click();
        await this.amountInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillPriceDiscountInput(value: string) {
        await this.PriceInput.click();
        await this.PriceInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillCurrencyInput(value: string) {
        await this.CurrencyInput.click();
        await this.CurrencyInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillFromDateInput(value: string) {
        await this.fromDateInput.click();
        await this.fromDateInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async fillToDateInput(value: string) {
        await this.toDateInput.click();
        await this.toDateInput.fill(value);
        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async confirmSalesOrder(): Promise<void> {
        // Click the main OK button
        await this.okButton.click();
        await PageUtil.waitForD365Loading(this.waitForD365Loading);

        // Handle confirmation popup if it appears
        const dialogOk = this.page
            .locator('[role="dialog"]')
            .getByRole("button", { name: /^OK$/ });

        if (await dialogOk.isVisible({ timeout: 5000 }).catch(() => false)) {
            await dialogOk.click();
            await PageUtil.waitForD365Loading(this.waitForD365Loading);
        }
    }

    // ───────────────────────── ASSERTIONS ─────────────────────────

    async assertProductLoaded(): Promise<void> {
        await this.page.waitForLoadState("networkidle");
    }
}
