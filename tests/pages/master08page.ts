import { Page, Locator, expect } from '@playwright/test';
import { ENV } from '../config/env.config';
import { PageUtil } from '../utils/page.util';

export class SalesAgreementPage {

    constructor(private readonly page: Page) { }

    //=========================================================================
    // COMMON SELECTORS
    //=========================================================================

    private readonly SELECTORS = {

        // Navigation
        MODULE_ICON: [
            '#navPaneModuleID'
        ],

        // Toolbar
        NEW_BUTTON: [
            'button[id*="SystemDefinedNewButton"][command="New"]',
            'button:has(span[id$="_SystemDefinedNewButton_label"])',
        ],

        SAVE_BUTTON: [
            'button:has-text("Save")'
        ],

        EDIT_BUTTON: [
            'button:has-text("Edit")'
        ],

        DELETE_BUTTON: [
            'button:has-text("Delete")'
        ],

        OK_BUTTON: [
            'button:has-text("OK")'
        ],

        YES_BUTTON: [
            'button:has-text("Yes")'
        ],

        NEXT_BUTTON: [
            'button:has-text("Next")'
        ],

        FINISH_BUTTON: [
            'button:has-text("Finish")'
        ],

        // Loader
        LOADER: [
            '#ShellBlockingDiv'
        ]

    };

    //=========================================================================
    // GENERIC LOCATORS
    //=========================================================================

    private treeItem(name: string): Locator {

        return this.page.getByRole('treeitem', {
            name,
            exact: true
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

    private option(name: string): Locator {

        return this.page.getByRole('option', {
            name,
            exact: true
        });

    }

    private checkBox(name: string): Locator {

        return this.page.getByRole('checkbox', {
            name,
            exact: true
        });

    }

    private textBox(field: string, description?: string): Locator {

        return this.page.getByRole('textbox', {
            name: field,
            description,
            exact: true
        }).last();

    }

    private comboBox(field: string): Locator {

        return this.page.getByRole('combobox', {
            name: field,
            exact: true
        });

    }

    private lookup(field: string): Locator {

        return this.page.locator(
            `[aria-label="${field}"] button`
        ).last();

    }

    private gridCell(column: string): Locator {

        return this.page.locator(
            `[col-id="${column}"]`
        ).last();

    }

    private menuLink(name: string): Locator {
        return this.page.getByRole("link", {
            name,
            exact: true,
        });
    }

    private row(text: string): Locator {

        return this.page.getByRole('row', {
            name: new RegExp(text, 'i')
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
    //=========================================================================
    // COMMON LOCATORS
    //=========================================================================

    get loader(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.LOADER
        );

    }

    get moduleIcon(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.MODULE_ICON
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

    get editButton(): Locator {

        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.EDIT_BUTTON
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

    //=========================================================================
    // NAVIGATION
    //=========================================================================

    async navigateToSalesAgreementPage(): Promise<void> {

        await this.page.goto(ENV.PRODUCT_URL);

        await this.page.waitForLoadState('domcontentloaded');

        await PageUtil.waitForD365Loading(this.loader);

    }

    //=========================================================================
    // OPEN D365 MENU
    //=========================================================================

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

    //=========================================================================
    // OPEN SALES AGREEMENT MODULE
    //=========================================================================

    async openSalesAgreementModule(): Promise<void> {

        await this.moduleIcon.click();

        await this.openMenu(
            'Sales and marketing',
            'Sales agreements',
            'Sales agreements'
        );

        await PageUtil.waitForD365Loading(this.loader);

    }

    //=========================================================================
    // COMMON TOOLBAR ACTIONS
    //=========================================================================

    async clickNew(): Promise<void> {

        await this.newButton.click();

        await PageUtil.waitForD365Loading(this.loader);

    }

    async clickSave(): Promise<void> {

        await this.saveButton.click();

        await PageUtil.waitForD365Loading(this.loader);

    }

    async clickEdit(): Promise<void> {

        await this.editButton.click();

        await PageUtil.waitForD365Loading(this.loader);

    }

    async clickOK(): Promise<void> {

        await this.okButton.click();

        await PageUtil.waitForD365Loading(this.loader);

    }

    async clickNext(): Promise<void> {

        await this.nextButton.click();

        await PageUtil.waitForD365Loading(this.loader);

    }

    async clickFinish(): Promise<void> {

        await this.finishButton.click();

        await PageUtil.waitForD365Loading(this.loader);

    }

    //=========================================================================
    // GENERIC TAB ACTIONS
    //=========================================================================

    async openTab(tabName: string): Promise<void> {

        await this.tab(tabName).waitFor({
            state: 'visible'
        });

        await this.tab(tabName).click();

        await PageUtil.waitForD365Loading(this.loader);

    }

    //=========================================================================
    // GENERIC BUTTON ACTION
    //=========================================================================

    async clickButton(buttonName: string): Promise<void> {

        await this.button(buttonName).waitFor({
            state: 'visible'
        });

        await this.button(buttonName).click();

        await PageUtil.waitForD365Loading(this.loader);

    }

    //=========================================================================
    // PAGE ASSERTIONS
    //=========================================================================

    async assertSalesAgreementPageLoaded(): Promise<void> {

        await this.page.waitForLoadState('networkidle');

    }

    //=========================================================================
    // GENERIC FORM METHODS
    //=========================================================================

    async fillTextField(
        fieldName: string,
        value: string
    ): Promise<void> {

        const textbox = this.textBox(fieldName);

        await textbox.waitFor({ state: 'visible' });

        await textbox.click();

        await textbox.fill('');

        await textbox.fill(value);

    }

    async fillComboBox(
        fieldName: string,
        value: string
    ): Promise<void> {

        const combo = this.comboBox(fieldName);

        await combo.waitFor({ state: 'visible' });

        await combo.click();

        await combo.fill(value);

        await this.page.keyboard.press('Enter');

        await PageUtil.waitForD365Loading(this.loader);

    }

    async selectLookupValue(
        fieldName: string,
        value: string
    ): Promise<void> {

        await this.lookup(fieldName).click();

        const searchBox = this.page
            .getByRole('textbox')
            .last();

        await searchBox.waitFor();

        await searchBox.fill(value);

        await this.page.keyboard.press('Enter');

        await this.row(value).first().click();

        await this.clickOK();

    }

    //=========================================================================
    // SALES AGREEMENT HEADER
    //=========================================================================

    async createSalesAgreement(
        data: Record<string, string>
    ): Promise<void> {

        if (data['Customer account']) {

            await this.fillComboBox(
                'Customer account',
                data['Customer account']
            );

        }

        if (data['Customer reference']) {

            await this.fillTextField(
                'Customer reference',
                data['Customer reference']
            );

        }

        if (data['Sales agreement classification']) {

            await this.fillComboBox(
                'Sales agreement classification',
                data['Sales agreement classification']
            );

        }

        await PageUtil.waitForD365Loading(this.loader);

    }

    //=========================================================================
    // GENERAL TAB
    //=========================================================================

    async openGeneralTab(): Promise<void> {

        await this.openTab('General');

    }

    //=========================================================================
    // HEADER VALIDATIONS
    //=========================================================================

    async verifyCustomerAccount(
        expected: string
    ): Promise<void> {

        await expect(
            this.comboBox('Customer account')
        ).toHaveValue(expected);

    }

    async verifyCustomerReference(
        expected: string
    ): Promise<void> {

        await expect(
            this.textBox('Customer reference')
        ).toHaveValue(expected);

    }

    async verifyAgreementClassification(
        expected: string
    ): Promise<void> {

        await expect(
            this.comboBox('Sales agreement classification')
        ).toHaveValue(expected);

    }

    async assertSalesAgreementHeaderCreated(): Promise<void> {

        await expect(
            this.textBox('Customer reference')
        ).toBeVisible();

    }

    //=========================================================================
    // SALES AGREEMENT LINE
    //=========================================================================

    async clickAddLine(): Promise<void> {

        await this.button('Add line').waitFor({
            state: 'visible'
        });

        await this.button('Add line').click();

        await PageUtil.waitForD365Loading(this.loader);

    }

    async fillSalesAgreementLine(
        data: Record<string, string>
    ): Promise<void> {

        if (data['Item number']) {

            await this.fillComboBox(
                'Item number',
                data['Item number']
            );

        }

        if (data['Quantity']) {

            await this.fillTextField(
                'Quantity',
                data['Quantity']
            );

        }

        if (data['Unit']) {

            await this.fillComboBox(
                'Unit',
                data['Unit']
            );

        }

        if (data['Unit price']) {

            await this.fillTextField(
                'Unit price',
                data['Unit price']
            );

        }

        await PageUtil.waitForD365Loading(this.loader);

    }

    //=========================================================================
    // INDIVIDUAL LINE METHODS
    //=========================================================================

    async fillItemNumber(itemNumber: string): Promise<void> {

        await this.fillComboBox(
            'Item number',
            itemNumber
        );

    }

    async fillQuantity(quantity: string): Promise<void> {

        await this.fillTextField(
            'Quantity',
            quantity
        );

    }

    async fillUnit(unit: string): Promise<void> {

        await this.fillComboBox(
            'Unit',
            unit
        );

    }

    async fillUnitPrice(price: string): Promise<void> {

        await this.fillTextField(
            'Unit price',
            price
        );

    }

    //=========================================================================
    // AGREEMENT EXPIRATION
    //=========================================================================

    async updateExpirationDate(
        expirationDate: string
    ): Promise<void> {

        await this.fillTextField(
            'Expiration date',
            expirationDate
        );

        await PageUtil.waitForD365Loading(this.loader);

    }

    //=========================================================================
    // AGREEMENT STATUS
    //=========================================================================

    async updateAgreementStatus(
        status: string
    ): Promise<void> {

        await this.fillComboBox(
            'Status',
            status
        );

        await PageUtil.waitForD365Loading(this.loader);

    }

    //=========================================================================
    // SALES AGREEMENT LINE ASSERTIONS
    //=========================================================================

    async assertSalesAgreementLineCreated(): Promise<void> {

        await expect(
            this.comboBox('Item number')
        ).toBeVisible();

    }

    async assertExpirationDateUpdated(): Promise<void> {

        await expect(
            this.textBox('Expiration date')
        ).toBeVisible();

    }

    async assertAgreementStatusUpdated(): Promise<void> {

        await expect(
            this.comboBox('Status')
        ).toBeVisible();

    }

    //=========================================================================
    // SAVE SALES AGREEMENT
    //=========================================================================

    async saveSalesAgreement(): Promise<void> {

        await this.clickSave();

        await PageUtil.waitForD365Loading(this.loader);

    }

    async saveRecord(): Promise<void> {

        await this.clickSave();

        await PageUtil.waitForD365Loading(this.loader);

    }

    //=========================================================================
    // SEARCH SALES AGREEMENT
    //=========================================================================

    async searchSalesAgreement(
        agreementNumber: string
    ): Promise<void> {

        const filter = this.comboBox('Filter');

        await filter.waitFor({ state: 'visible' });

        await filter.click();

        await filter.fill(agreementNumber);

        await filter.press('Enter');

        await PageUtil.waitForD365Loading(this.loader);

    }

    async openSalesAgreement(
        agreementNumber: string
    ): Promise<void> {

        await this.searchSalesAgreement(agreementNumber);

        await this.row(agreementNumber).dblclick();

        await PageUtil.waitForD365Loading(this.loader);

    }

    //=========================================================================
    // CAPTURE VALUES
    //=========================================================================

    async captureSalesAgreementNumber(): Promise<string> {

        const agreementNumber =
            await this.textBox('Sales agreement').inputValue();

        console.log(
            'Sales Agreement Number :',
            agreementNumber
        );

        return agreementNumber.trim();

    }

    async captureAgreementStatus(): Promise<string> {

        const status =
            await this.comboBox('Status').inputValue();

        console.log(
            'Agreement Status :',
            status
        );

        return status.trim();

    }

    //=========================================================================
    // BUSINESS VALIDATIONS
    //=========================================================================

    async validateCustomerAccount(
        expected: string
    ): Promise<void> {

        await expect(
            this.comboBox('Customer account')
        ).toHaveValue(expected);

    }

    async validateCustomerReference(
        expected: string
    ): Promise<void> {

        await expect(
            this.textBox('Customer reference')
        ).toHaveValue(expected);

    }

    async validateAgreementClassification(
        expected: string
    ): Promise<void> {

        await expect(
            this.comboBox('Sales agreement classification')
        ).toHaveValue(expected);

    }

    async validateAgreementStatus(
        expected: string
    ): Promise<void> {

        await expect(
            this.comboBox('Status')
        ).toHaveValue(expected);

    }

    async validateAgreementNumber(
        agreementNumber: string
    ): Promise<void> {

        expect(
            agreementNumber.trim().length
        ).toBeGreaterThan(0);

    }

    //=========================================================================
    // LINE VALIDATIONS
    //=========================================================================

    async validateItemNumber(
        expected: string
    ): Promise<void> {

        await expect(
            this.comboBox('Item number')
        ).toHaveValue(expected);

    }

    async validateQuantity(
        expected: string
    ): Promise<void> {

        await expect(
            this.textBox('Quantity')
        ).toHaveValue(expected);

    }

    async validateUnit(
        expected: string
    ): Promise<void> {

        await expect(
            this.comboBox('Unit')
        ).toHaveValue(expected);

    }

    async validateUnitPrice(
        expected: string
    ): Promise<void> {

        await expect(
            this.textBox('Unit price')
        ).toHaveValue(expected);

    }

    async validateExpirationDate(
        expected: string
    ): Promise<void> {

        await expect(
            this.textBox('Expiration date')
        ).toHaveValue(expected);

    }

    //=========================================================================
    // SAVE ASSERTIONS
    //=========================================================================

    async assertSalesAgreementSaved(): Promise<void> {

        await PageUtil.waitForD365Loading(this.loader);

        await expect(this.saveButton).toBeVisible();

    }

    async assertSalesAgreementNumberGenerated(): Promise<void> {

        const agreementNumber =
            await this.captureSalesAgreementNumber();

        expect(
            agreementNumber.length
        ).toBeGreaterThan(0);

    }

    async assertAgreementStatus(
        expected: string
    ): Promise<void> {

        const status =
            await this.captureAgreementStatus();

        expect(
            status.trim()
        ).toBe(expected);

    }

    //=========================================================================
    // END-TO-END ASSERTIONS
    //=========================================================================

    async assertSalesAgreementCreated(): Promise<void> {

        await expect(
            this.textBox('Customer reference')
        ).toBeVisible();

        await expect(
            this.comboBox('Customer account')
        ).toBeVisible();

    }

    async assertSalesAgreementAvailable(): Promise<void> {

        const agreementNumber =
            await this.captureSalesAgreementNumber();

        await this.searchSalesAgreement(
            agreementNumber
        );

        await expect(
            this.row(agreementNumber)
        ).toBeVisible();

    }

    async assertReadyForSalesOrder(): Promise<void> {

        const status =
            await this.captureAgreementStatus();

        expect(
            status
        ).toMatch(/Effective/i);

    }

    //=========================================================================
    // COMMON ASSERTIONS
    //=========================================================================

    async assertPageLoaded(): Promise<void> {

        await this.page.waitForLoadState('networkidle');

        await expect(
            this.newButton
        ).toBeVisible();

    }

    async assertGeneralTabOpened(): Promise<void> {

        await expect(
            this.tab('General')
        ).toBeVisible();

    }

    async assertGridLoaded(): Promise<void> {

        await expect(
            this.page.locator('.dyn-grid')
        ).toBeVisible();

    }

    async assertRecordExists(
        recordNumber: string
    ): Promise<void> {

        await expect(
            this.row(recordNumber)
        ).toBeVisible();

    }

    //=========================================================================
    // GENERIC WAIT
    //=========================================================================

    async waitForLoading(): Promise<void> {

        await PageUtil.waitForD365Loading(
            this.loader
        );

    }

    async waitForNetworkIdle(): Promise<void> {

        await this.page.waitForLoadState(
            'networkidle'
        );

    }

}