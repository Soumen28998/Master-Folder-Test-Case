import { Page, Locator, expect } from '@playwright/test';
import { ENV } from '../config/env.config';
import { PageUtil } from '../utils/page.util';

export class PurchaseRequisitionPage {

    constructor(private readonly page: Page) { }

    // ───────────────────────── SELECTORS ─────────────────────────

    private readonly SELECTORS = {

        MODULE_ICON: ['#navPaneModuleID'],

        NEW_BUTTON: [
            'button[id*="SystemDefinedNewButton"][command="New"]',
            'button:has(span[id$="_SystemDefinedNewButton_label"])'
        ],

        OK_BUTTON: [
            'button:has-text("OK")'
        ],

        SAVE_BUTTON: [
            'button:has-text("Save")'
        ],

        LOADER: [
            '#ShellBlockingDiv'
        ]
    };

    // ───────────────────────── COMMON HELPERS ─────────────────────────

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

    private button(buttonName: string): Locator {
        return this.page.getByRole('button', {
            name: new RegExp(buttonName, 'i')
        });
    }

    private comboBox(fieldName: string): Locator {
        return this.page.getByRole('combobox', {
            name: fieldName,
            exact: true
        }).last();
    }

    private textBox(fieldName: string): Locator {
        return this.page.getByRole('textbox', {
            name: fieldName,
            exact: true
        }).last();
    }

    private option(optionName: string): Locator {
        return this.page.getByRole('option', {
            name: optionName,
            exact: true
        });
    }

    // ───────────────────────── GETTERS ─────────────────────────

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

    get okButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.OK_BUTTON
        );
    }

    get waitForD365Loading(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.LOADER
        );
    }

    // ───────────────────────── NAVIGATION ─────────────────────────

    async navigateToPurchaseRequisition(): Promise<void> {

        await this.page.goto(ENV.USMF_URL);

        await this.page.waitForLoadState('domcontentloaded');
    }

    /*async openMenu(
        module: string,
        parent: string,
        child: string,
        menu: string
    ): Promise<void> {

        await this.moduleIcon.click();

        const moduleNode = this.treeItem(module);

        if ((await moduleNode.getAttribute('aria-expanded')) !== 'true') {
            await moduleNode.click();
        }

        await this.treeItem(parent).waitFor();
        await this.treeItem(parent).dblclick();

        await this.treeItem(child).waitFor();
        await this.treeItem(child).dblclick();

        await this.menuItem(menu).waitFor({
            state: 'visible'
        });

        await this.menuItem(menu).click();

        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }*/

        async openMenu(
        module: string,
        parent: string,
        child: string,
        menu: string
    ): Promise<void> {

        await this.moduleIcon.click();

        const moduleNode = this.treeItem(module);

        if ((await moduleNode.getAttribute('aria-expanded')) !== 'true') {
            await moduleNode.click();
        }

        await this.treeItem(parent).waitFor();
        await this.treeItem(parent).dblclick();

        // Child is optional
        if (child && child.trim() !== '') {
            await this.treeItem(child).waitFor();
            await this.treeItem(child).dblclick();
        }

        await this.menuItem(menu).waitFor({
            state: 'visible'
        });

        await this.menuItem(menu).click();

        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async openPurchaseRequisitionModule(): Promise<void> {

        await this.openMenu(
            'Procurement and sourcing',
            'Purchase requisitions',
            ' ',
            'All purchase requisitions'
        );

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    // ───────────────────────── TOOLBAR ─────────────────────────

    async clickNew(): Promise<void> {

        await this.newButton.first().click();

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async clickOK(): Promise<void> {

        await this.okButton.click();

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async clickSave(): Promise<void> {

        await this.saveButton.click();

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    // ───────────────────────── PURCHASE REQUISITION DETAILS ─────────────────────────

    async fillName(name: string): Promise<void> {

        const requisitionName = this.textBox('Name');

        await requisitionName.waitFor({
            state: 'visible'
        });

        await requisitionName.click();

        await requisitionName.fill(name);

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    // ───────────────────────── ASSERTIONS ─────────────────────────

    async assertItemLoaded(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }

}

/////////////////////////////////////////////////////////////////////////////
/*
import { Page, Locator, expect } from '@playwright/test';
import { ENV } from '../config/env.config';
import { PageUtil } from '../utils/page.util';

export class PurchaseRequisitionPage {

    constructor(private readonly page: Page) { }

    // ───────────────────────── SELECTORS ─────────────────────────

    private readonly SELECTORS = {

        MODULE_ICON: ['#navPaneModuleID'],

        NEW_BUTTON: [
            'button[id*="SystemDefinedNewButton"][command="New"]',
            'button:has(span[id$="_SystemDefinedNewButton_label"])'
        ],

        OK_BUTTON: [
            'button:has-text("OK")'
        ],

        SAVE_BUTTON: [
            'button:has-text("Save")'
        ],

        LOADER: [
            '#ShellBlockingDiv'
        ]
    };

    // ───────────────────────── COMMON LOCATORS ─────────────────────────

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

    private button(buttonName: string): Locator {
        return this.page.getByRole('button', {
            name: new RegExp(buttonName, 'i')
        });
    }

    private textBox(fieldName: string): Locator {
        return this.page.getByRole('textbox', {
            name: fieldName,
            exact: true
        }).last();
    }

    private comboBox(fieldName: string): Locator {
        return this.page.getByRole('combobox', {
            name: fieldName,
            exact: true
        }).last();
    }

    private option(option: string): Locator {
        return this.page.getByRole('option', {
            name: option,
            exact: true
        });
    }

    // ───────────────────────── GETTERS ─────────────────────────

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

    get okButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.OK_BUTTON
        );
    }

    get waitForD365Loading(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.LOADER
        );
    }

    // ───────────────────────── NAVIGATION ─────────────────────────

    async navigateToPurchaseRequisitionPage(): Promise<void> {

        await this.page.goto(ENV.SBL_URL);

        await this.page.waitForLoadState('domcontentloaded');
    }

    async openMenu(
        module: string,
        parent: string,
        child: string,
        menu: string
    ): Promise<void> {

        await this.moduleIcon.click();

        const moduleNode = this.treeItem(module);

        if ((await moduleNode.getAttribute('aria-expanded')) !== 'true') {
            await moduleNode.click();
        }

        await this.treeItem(parent).waitFor();
        await this.treeItem(parent).dblclick();

        await this.treeItem(child).waitFor();
        await this.treeItem(child).dblclick();

        await this.menuItem(menu).waitFor({
            state: 'visible'
        });

        await this.menuItem(menu).click();

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async openPurchaseRequisitionModule(): Promise<void> {

        await this.moduleIcon.click();

        await this.openMenu(
            'Procurement and sourcing',
            'Purchase requisitions',
            'Purchase requisitions',
            'All purchase requisitions'
        );

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    // ───────────────────────── TOOLBAR ─────────────────────────

    async clickNew(): Promise<void> {

        await this.newButton.first().click();

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async clickOK(): Promise<void> {

        await this.okButton.click();

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async clickSave(): Promise<void> {

        await this.saveButton.click();

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }
}
        // ───────────────────────── PURCHASE REQUISITION ─────────────────────────

    async fillName(name: string): Promise<void> {

        const requisitionName = this.textBox('Name');

        await requisitionName.waitFor({
            state: 'visible'
        });

        await requisitionName.click();

        await requisitionName.fill(name);

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async fillPurchaseRequisitionDetails(name: string): Promise<void> {

        await this.fillName(name);
    }

    // ───────────────────────── GENERIC REUSABLE METHODS ─────────────────────────

    async fillTextBox(field: string, value: string): Promise<void> {

        const textbox = this.textBox(field);

        await textbox.waitFor({
            state: 'visible'
        });

        await textbox.click();

        await textbox.fill(value);

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async fillComboBox(field: string, value: string): Promise<void> {

        const combo = this.comboBox(field);

        await combo.waitFor({
            state: 'visible'
        });

        await combo.click();

        await combo.fill(value);

        await this.page.keyboard.press('Enter');

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async selectOption(field: string, option: string): Promise<void> {

        const combo = this.comboBox(field);

        await combo.waitFor({
            state: 'visible'
        });

        await combo.click();

        await combo.fill(option);

        await this.option(option).click();

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async clickToolbarButton(buttonName: string): Promise<void> {

        const btn = this.button(buttonName);

        await btn.waitFor({
            state: 'visible'
        });

        await btn.click();

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async clearTextBox(field: string): Promise<void> {

        const textbox = this.textBox(field);

        await textbox.waitFor({
            state: 'visible'
        });

        await textbox.clear();
    }

    async getTextBoxValue(field: string): Promise<string> {

        const textbox = this.textBox(field);

        await textbox.waitFor({
            state: 'visible'
        });

        return (await textbox.inputValue()).trim();
    }

    async searchRecord(value: string): Promise<void> {

        const filter = this.comboBox('Filter');

        await filter.waitFor({
            state: 'visible'
        });

        await filter.click();

        await filter.fill(value);

        await filter.press('Enter');

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async openRecord(value: string): Promise<void> {

        await this.searchRecord(value);

        await this.page.keyboard.press('Enter');

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async waitUntilPageReady(): Promise<void> {

        await this.page.waitForLoadState('domcontentloaded');

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async waitForDialog(): Promise<void> {

        await this.page
            .locator('[role="dialog"]')
            .waitFor({
                state: 'visible'
            });
    }

    async closeDialog(): Promise<void> {

        const closeButton = this.button('Close');

        if (await closeButton.isVisible()) {

            await closeButton.click();

            await PageUtil.waitForD365Loading(
                this.waitForD365Loading
            );
        }
    }

    // ───────────────────────── ASSERTIONS ─────────────────────────

    async assertPurchaseRequisitionLoaded(): Promise<void> {

        await this.waitUntilPageReady();

        await expect(this.newButton).toBeVisible();
    }

    async verifyPurchaseRequisitionCreated(): Promise<void> {

        await expect(this.saveButton).toBeVisible();

        const requisitionName = await this.getTextBoxValue('Name');

        expect(requisitionName).not.toBe('');
    }

    async verifyFieldValue(field: string, expectedValue: string): Promise<void> {

        const actualValue = await this.getTextBoxValue(field);

        expect(actualValue).toBe(expectedValue);
    }

    async verifyButtonEnabled(buttonName: string): Promise<void> {

        await expect(
            this.button(buttonName)
        ).toBeEnabled();
    }

    async verifyButtonVisible(buttonName: string): Promise<void> {

        await expect(
            this.button(buttonName)
        ).toBeVisible();
    }

    async refreshPage(): Promise<void> {

        await this.page.reload();

        await this.waitUntilPageReady();
    }

    async createPurchaseRequisition(name: string): Promise<void> {

        await this.clickNew();

        await this.fillName(name);

        await this.clickOK();

        await this.clickSave();

        await this.verifyPurchaseRequisitionCreated();
    }
}
*/