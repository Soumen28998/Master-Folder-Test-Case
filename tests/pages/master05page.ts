import { Page, Locator, expect } from "@playwright/test";
import { ENV } from "../config/env.config";
import { PageUtil } from "../utils/page.util";

export class master05Page {
    constructor(private readonly page: Page) { }

    // ─────────────────────────────────────────────────────────────
    // SELECTORS
    // ─────────────────────────────────────────────────────────────

    private readonly SELECTORS = {
        // Navigation

        MODULE_ICON: ["#navPaneModuleID"],
        PIM_TEXT: ["text=Product information management"],
        PRODUCTS_MENU: [".modulesFlyout-linkText"],

        // Toolbar

        NEW_BUTTON: [
            'button[id*="SystemDefinedNewButton"][command="New"]',
            'button:has(span[id$="_SystemDefinedNewButton_label"])',
        ],
        OK_BUTTON: ['button:has-text("OK")'],
        SAVE_BUTTON: ['button:has-text("Save")'],

        // Product Creation
        PRODUCT_TYPE_LOOKUP: ['label:has-text("Product type")'],
        PRODUCT_NAME: ['#EcoResProductCreate_3_Identification_Name_input'],
        SEARCH_NAME: ['textbox[name="Search name"]'],
        LANGUAGE: ['combobox[name="Language"]'],
        UNIT: ['combobox[name="Unit"]'],

        // Product Details

        PRODUCT_SCOPE: ['combobox[name="Product scope"]'],
        LEGAL_ENTITY: ['combobox[name="Legal entity"]'],
        OWNER_GROUP: ['combobox[name="Product owner group"]'],
        LIFECYCLE_STATE: ['input[id$="EcoResProduct_OFIGlobalProductLifecycleState_input"]'],

        // Release Product

        RELEASE_PRODUCTS: ['div[role="link"][aria-label="Released products"]'],
        ITEM_NUMBER: ['textbox[name="Item Number"]'],
        COMPANY_FILTER: ['[data-dyn-columnname="CompanyInfo_DataAreaGrid"]'],
        COMPANY_FILTER_INPUT: ['input[aria-label*="Filter field: Company"]'],
        ITEM_FILTER_INPUT: ['input[aria-label*="Filter field: Item number"]'],
        NEXT_BUTTON: ['button:has-text("Next")'],
        FINISH_BUTTON: ['button:has-text("Finish")'],
        BACK_BUTTON: ['button:has-text("Back")'],
        ITEM_FILTER: ['div[data-dyn-controlname="InventTable_ItemIdGrid"]:has-text("Item number")'],

        // Product Template 

        PRODUCT_TAB: ['button:has-text("Product")'],
        APPLY_TEMPLATE: ['button:has-text("Apply template")'],

        // Loader

        LOADER: ["#ShellBlockingDiv"],
    };

    // ─────────────────────────────────────────────────────────────
    // COMMON REUSABLE LOCATORS
    // ─────────────────────────────────────────────────────────────

    private textBox(fieldName: string, description?: string): Locator {
        return this.page
            .getByRole("textbox", {
                name: fieldName,
                description,
                exact: true,
            })
            .last();
    }

    private comboBox(fieldName: string): Locator {
        return this.page
            .getByRole("combobox", {
                name: fieldName,
                exact: true,
            })
            .last();
    }

    private button(buttonName: string): Locator {
        return this.page.getByRole('button', {
            name: buttonName,
            exact: true
        }).first();
    }

    private row(rowName: string): Locator {
        return this.page.getByRole('row', {
            name: new RegExp(rowName, 'i')
        });
    }

    private rowCheckBox(
        rowName: string,
        checkBoxLabel: string = 'Is Default'
    ): Locator {
        return this.row(rowName).getByLabel(checkBoxLabel);
    }

    private option(optionName: string): Locator {
        return this.page.getByRole("option", {
            name: optionName,
            exact: true,
        });
    }

    private treeItem(name: string): Locator {
        return this.page.getByRole("treeitem", {
            name,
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

    // ─────────────────────────────────────────────────────────────
    // GET LOCATORS
    // ─────────────────────────────────────────────────────────────

    get moduleIcon(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.MODULE_ICON,
        );
    }

    get productNameInput(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.PRODUCT_NAME);
    }

    get pimText(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.PIM_TEXT);
    }

    get globallifeCycleStateInput(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.LIFECYCLE_STATE);
    }

    get productsMenu(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.PRODUCTS_MENU,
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

    get okButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.OK_BUTTON,
        );
    }

    get loader(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.LOADER);
    }

    get companyFilter(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.COMPANY_FILTER);
    }

    get releasedProductsLink(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.RELEASE_PRODUCTS);
    }

    get companyfilterInput(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.COMPANY_FILTER_INPUT)
    }

    get ItemFilter(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.ITEM_FILTER);
    }


    get ItemFilterInput(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.ITEM_FILTER_INPUT);
    }
    // ─────────────────────────────────────────────────────────────
    // NAVIGATION
    // ─────────────────────────────────────────────────────────────
    async clickRowCheckBox(
        rowName: string,
        checkBoxLabel: string = 'Is Default'
    ): Promise<void> {

        await this.rowCheckBox(rowName, checkBoxLabel).click();
    }

    async openMenu(
        module: string,
        parent: string,
        menu: string
    ): Promise<void> {
        await this.expandTreeItem(module);
        await this.expandTreeItem(parent);

        const menuItem = this.menuLink(menu);

        await menuItem.waitFor({ state: 'visible' });
        await menuItem.click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    async navigateToProductPage(): Promise<void> {
        await this.page.goto(ENV.DASHBOARD_URL);

        await this.page.waitForLoadState("domcontentloaded");
    }

    async clickModuleIcon(): Promise<void> {
        await this.moduleIcon.waitFor({
            state: "visible",
        });

        await this.moduleIcon.click();
        // await this.moduleIcon.dblclick();
        await PageUtil.waitForD365Loading(this.loader);
    }

    async ReleasedProduct(): Promise<void> {
        await this.releasedProductsLink.click();
    }

    async openProductInformationManagement(): Promise<void> {
        await this.pimText.waitFor({
            state: "visible",
        });

        await this.pimText.click();

        await PageUtil.waitForD365Loading(this.loader);
    }

    async openProducts(): Promise<void> {
        await this.productsMenu.click();

        await PageUtil.waitForD365Loading(this.loader);
    }

    // ─────────────────────────────────────────────────────────────
    // PRODUCT CREATION
    // ─────────────────────────────────────────────────────────────

    async clickNew(): Promise<void> {
        await this.newButton.click();

        await PageUtil.waitForD365Loading(this.loader);
    }

    async fillProductCreation(data: any): Promise<void> {
        await this.selectComboValue("Product type", data.ProductType);
        // await this.textBox("Product name").fill(data.ProductName);
        await this.productNameInput.fill(data.ProductName);
        await this.textBox("Search name").fill(data.SearchName);
        await this.selectComboValue("Language", data.Language);
        await this.selectComboValue("Unit", data.Unit);
    }

    private async selectComboValue(field: string, value: string): Promise<void> {
        const combo = this.comboBox(field);
        await combo.waitFor({
            state: "visible",
        });
        await combo.click();
        await combo.fill(value);
        await PageUtil.waitForD365Loading(this.loader);
        const option = this.option(value);
        if (await option.count()) {
            await option.first().click();
        }
    }

    async clickOK(): Promise<void> {
        await this.button("OK").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    async fillgloballifeCycleStateInput(value: string): Promise<void> {
        await this.globallifeCycleStateInput.click();
        await this.globallifeCycleStateInput.fill(value);
        await PageUtil.waitForD365Loading(this.loader);
    }
    // ─────────────────────────────────────────────────────────────
    // PRODUCT DETAILS
    // ─────────────────────────────────────────────────────────────

    async fillProductDetails(data: any): Promise<void> {
        await this.selectComboValue("Product scope", data.ProductScope);
        await this.selectComboValue("Legal entity", data.LegalEntity);
        await this.selectComboValue("Product owner group", data.ProductOwnerGroup);
        await this.page.keyboard.press("Enter");
        //await this.selectComboValue("Global product lifecycle state", data.ProductLifecycle);
        await PageUtil.waitForD365Loading(this.loader);
    }

    async saveProduct(): Promise<void> {
        await this.saveButton.click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    // ─────────────────────────────────────────────────────────────
    // RELEASE PRODUCT
    // ─────────────────────────────────────────────────────────────

    async clickReleaseProducts(): Promise<void> {
        await this.button("Release products").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    async searchItemNumber(itemNumber: string): Promise<void> {
        const item = this.textBox("Item Number");
        await item.waitFor({
            state: "visible",
        });
        await item.fill(itemNumber);
        await this.clickNext();
    }

    async clickNext(): Promise<void> {
        await this.button("Next").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    async clickApply(): Promise<void> {
        await this.button("Apply").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    async filterCompany(company: string): Promise<void> {
        await this.companyFilter.click();
        await this.companyfilterInput.click();
        await this.companyfilterInput.fill(company);
        await this.clickApply();
        await this.page.getByRole("row").nth(1).click();
        await this.clickNext();
        await PageUtil.waitForD365Loading(this.loader);
    }

    async finishRelease(): Promise<void> {
        await this.button("Finish").click();
        await PageUtil.waitForD365Loading(this.loader);
        await this.clickBack();
    }

    async clickBack(): Promise<void> {
        await this.button("Back").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    // ─────────────────────────────────────────────────────────────
    // PRODUCT TEMPLATE
    // ─────────────────────────────────────────────────────────────

    async openProductTab(): Promise<void> {
        await this.moduleIcon.click();
        await this.openMenu(
            'Product information management',
            'Products',
            'Released products'
        );
        await PageUtil.waitForD365Loading(this.loader);
    }

    async selectProductForRelease(value: string): Promise<void> {
        await this.ItemFilter.click();

        await this.ItemFilterInput.click();
        await this.ItemFilterInput.fill(value);

        await this.clickApply();
        //await this.page.getByRole("row").nth(1).click();
        //await this.clickNext();
        //await this.page.keyboard.press('Enter');

        await this.textBox("Item number").last().click();
        await this.button("Product").click();
    }

    async clickApplyTemplate(): Promise<void> {
        await this.button("Apply template").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    async selectProductTemplate(templateName: string): Promise<void> {
        //await this.comboBox("Name").click();
        await this.textBox("Name", "Traded Items Conf - KGs").click();
        await this.clickRowCheckBox(templateName);
    }

    async confirmTemplate(): Promise<void> {
        await this.button("OK").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    // ─────────────────────────────────────────────────────────────
    // SALES TAX CONFIGURATION
    // ─────────────────────────────────────────────────────────────

    async enableEditMode(): Promise<void> {
        await this.button("Edit").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    async configureSalesTaxGroup(salesTaxGroup: string): Promise<void> {
        const taxGroup = this.comboBox("Item sales tax group");
        await taxGroup.waitFor({
            state: "visible",
        });
        await taxGroup.click();
        await taxGroup.fill(salesTaxGroup);
        await this.page.keyboard.press("Enter");
        await PageUtil.waitForD365Loading(this.loader);
    }

    // ─────────────────────────────────────────────────────────────
    // PURCHASE SETUP
    // ─────────────────────────────────────────────────────────────

    async openPurchaseSetup(): Promise<void> {
        await this.button("Purchase").click();
        await this.button("Setup").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    async addApprovedVendor(vendor: string): Promise<void> {
        await this.button("New").click();
        await PageUtil.waitForD365Loading(this.loader);
        const vendorField = this.comboBox("Vendor");
        await vendorField.waitFor({
            state: "visible",
        });
        await vendorField.click();
        await vendorField.fill(vendor);
        await this.page.keyboard.press("Enter");
        await PageUtil.waitForD365Loading(this.loader);
    }

    async savePurchaseSetup(): Promise<void> {
        await this.button("Save").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    // ─────────────────────────────────────────────────────────────
    // PURCHASE PARAMETERS
    // ─────────────────────────────────────────────────────────────

    async configurePurchaseParameters(data: any): Promise<void> {
        await this.selectComboValue(
            "Approved vendor check method",
            data.ApprovedVendorCheckMethod,
        );
        await this.selectComboValue("Direct delivery", data.DirectDelivery);
        await this.selectComboValue("Warehouse", data.Warehouse);
        await this.selectComboValue("Country/region", data.CountryRegion);
    }

    async saveChanges(): Promise<void> {
        await this.button("Save").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    // ─────────────────────────────────────────────────────────────
    // UNIT CONVERSION
    // ─────────────────────────────────────────────────────────────

    async openUnitConversion(): Promise<void> {
        await this.button("Unit conversions").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    async createUnitConversion(data: any): Promise<void> {
        await this.button("New").click();
        await PageUtil.waitForD365Loading(this.loader);
        await this.selectComboValue("From unit", data.FromUnit);
        await this.textBox("Factor").fill(data.Factor);
        await this.selectComboValue("To unit", data.ToUnit);
        await this.button("Save").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    // ─────────────────────────────────────────────────────────────
    // PURCHASE PRICE / COST PRICE
    // ─────────────────────────────────────────────────────────────

    async updatePurchasePrice(price: string): Promise<void> {
        const purchasePrice = this.textBox("Purchase price");
        await purchasePrice.waitFor({
            state: "visible",
        });
        await purchasePrice.fill(price);
    }

    async updateCostPrice(price: string): Promise<void> {
        const costPrice = this.textBox("Cost price");
        await costPrice.waitFor({
            state: "visible",
        });
        await costPrice.fill(price);
    }

    async savePricing(): Promise<void> {
        await this.button("Save").click();
        await PageUtil.waitForD365Loading(this.loader);
    }

    // ─────────────────────────────────────────────────────────────
    // GENERIC HELPERS
    // ─────────────────────────────────────────────────────────────

    async selectLookupValue(fieldName: string, value: string): Promise<void> {
        const field = this.comboBox(fieldName);
        await field.waitFor({
            state: "visible",
        });
        await field.click();
        await field.fill(value);
        await this.page.keyboard.press("Enter");
        await PageUtil.waitForD365Loading(this.loader);
    }

    async waitForPageLoad(): Promise<void> {
        await PageUtil.waitForD365Loading(this.loader);
    }

    // ───────────────────────── ASSERTIONS ─────────────────────────

    async assertItemLoaded(): Promise<void> {
        await this.page.waitForLoadState('networkidle');
    }
}
