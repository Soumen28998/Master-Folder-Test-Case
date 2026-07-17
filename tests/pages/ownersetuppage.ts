import { Page, Locator } from '@playwright/test';
import { ENV } from '../config/env.config';
import { PageUtil } from '../utils/page.util';

export class InventoryOwnerPage {
    constructor(private readonly page: Page) { }

    // ───────────────────────── SELECTORS ─────────────────────────

    private readonly SELECTORS = {
        MODULE_ICON: ['#navPaneModuleID'],

        NEW_BUTTON: [
            'button[id*="SystemDefinedNewButton"][command="New"]',
            'button:has(span[id$="_SystemDefinedNewButton_label"])'
        ],

        SAVE_BUTTON: [
            'button:has-text("Save")'
        ],

        CLOSE_BUTTON: [
            'button:has-text("Close")'
        ],

        LOADER: [
            '#ShellBlockingDiv'
        ]
    };

    // ───────────────────────── GENERIC LOCATORS ─────────────────────────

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

    private comboBox(name: string): Locator {
        return this.page.getByRole('combobox', {
            name,
            exact: true
        }).last();
    }

    private textBox(name: string): Locator {
        return this.page.getByRole('textbox', {
            name,
            exact: true
        }).last();
    }

    private option(name: string): Locator {
        return this.page.getByRole('option', {
            name,
            exact: true
        });
    }

    // ───────────────────────── COMMON GETTERS ─────────────────────────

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

    get closeButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.CLOSE_BUTTON
        );
    }

    get waitForD365Loading(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.LOADER
        );
    }

    // ───────────────────────── NAVIGATION ─────────────────────────

    async navigateToInventoryOwnerPage(): Promise<void> {
        await this.page.goto(ENV.USMF_URL);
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

        const parentNode = this.treeItem(parent);

        await parentNode.waitFor({
            state: 'visible'
        });

        if ((await parentNode.getAttribute('aria-expanded')) !== 'true') {
            await parentNode.dblclick();
        }

        const childNode = this.treeItem(child);

        await childNode.waitFor({
            state: 'visible'
        });

        if ((await childNode.getAttribute('aria-expanded')) !== 'true') {
            await childNode.dblclick();
        }

        const menuItem = this.menuItem(menu);

        await menuItem.waitFor({
            state: 'visible'
        });

        await menuItem.click();

        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async openInventoryOwnerModule(): Promise<void> {

        await this.openMenu(
            'Inventory management',
            'Inquiries and reports',
            'Tracking dimensions',
            'Inventory owners'
        );

        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    // ───────────────────────── TOOLBAR ─────────────────────────

    async clickNew(): Promise<void> {

        await this.newButton.first().click();

        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickSave(): Promise<void> {

        await this.saveButton.click();

        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickClose(): Promise<void> {

        const close = this.button('Close').first();

        await close.waitFor({
            state: 'visible'
        });

        await close.click();

        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    // ───────────────────────── INVENTORY OWNER ─────────────────────────

    async fillVendorAccount(vendor: string): Promise<void> {

        const vendorAccount = this.comboBox('Vendor account');

        await vendorAccount.waitFor({
            state: 'visible'
        });

        await vendorAccount.click();

        await vendorAccount.fill(vendor);

        await this.page.keyboard.press('Enter');

        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async selectVendorAccount(vendor: string): Promise<void> {

        const vendorAccount = this.comboBox('Vendor account');

        await vendorAccount.click();

        await vendorAccount.fill(vendor);

        await this.option(vendor).click();

        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async createInventoryOwner(vendor: string): Promise<void> {

        await this.clickNew();

        await this.fillVendorAccount(vendor);

        await this.clickSave();
    }

    // Generic reusable methods

    async fillTextBox(field: string, value: string): Promise<void> {

        const textbox = this.textBox(field);

        await textbox.waitFor({
            state: 'visible'
        });

        await textbox.click();

        await textbox.fill(value);
    }

    async fillComboBox(field: string, value: string): Promise<void> {

        const combo = this.comboBox(field);

        await combo.waitFor({
            state: 'visible'
        });

        await combo.click();

        await combo.fill(value);

        await this.page.keyboard.press('Enter');

        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    async clickButton(button: string): Promise<void> {

        await this.button(button).click();

        await PageUtil.waitForD365Loading(this.waitForD365Loading);
    }

    // ───────────────────────── ASSERTIONS ─────────────────────────

    async assertInventoryOwnerLoaded(): Promise<void> {

        await this.page.waitForLoadState('networkidle');

        await this.newButton.waitFor({
            state: 'visible'
        });
    }

    async verifyVendorAccount(vendor: string): Promise<void> {

        const vendorAccount = this.comboBox('Vendor account');

        await vendorAccount.waitFor({
            state: 'visible'
        });

        const value = await vendorAccount.inputValue();

        if (value !== vendor) {
            throw new Error(
                `Expected Vendor Account ${vendor} but found ${value}`
            );
        }
    }
}