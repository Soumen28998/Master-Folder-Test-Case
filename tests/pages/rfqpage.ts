import { Page, Locator } from '@playwright/test';
import { ENV } from '../config/env.config';
import { PageUtil } from '../utils/page.util';

export class RFQPage {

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

    private button(name: string): Locator {
        return this.page.getByRole('button', {
            name: new RegExp(name, 'i')
        });
    }

    private textBox(name: string): Locator {
        return this.page.getByRole('textbox', {
            name,
            exact: true
        }).last();
    }

    private comboBox(name: string): Locator {
        return this.page.getByRole('combobox', {
            name,
            exact: true
        }).last();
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

    get okButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.OK_BUTTON
        );
    }

    get saveButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.SAVE_BUTTON
        );
    }

    get waitForD365Loading(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.LOADER
        );
    }

    // ───────────────────────── NAVIGATION ─────────────────────────

    async navigateToRFQPage(): Promise<void> {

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

        await this.treeItem(parent).waitFor();
        await this.treeItem(parent).dblclick();

        if (child && child.trim() !== '') {
            await this.treeItem(child).waitFor();
            await this.treeItem(child).dblclick();
        }

        await this.menuItem(menu).waitFor({
            state: 'visible'
        });

        await this.menuItem(menu).click();

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async openRFQModule(): Promise<void> {

        await this.openMenu(
            'Procurement and sourcing',
            'Requests for quotations',
            ' ',
            'All requests for quotations'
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

    // ───────────────────────── RFQ HEADER ─────────────────────────

    async fillSite(site: string): Promise<void> {

        const locator = this.comboBox('Site');

        await locator.waitFor({ state: 'visible' });
        await locator.click();
        await locator.fill(site);
        await this.page.keyboard.press('Enter');

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async fillWarehouse(warehouse: string): Promise<void> {

        const locator = this.comboBox('Warehouse');

        await locator.waitFor({ state: 'visible' });
        await locator.click();
        await locator.fill(warehouse);
        await this.page.keyboard.press('Enter');

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async fillRFQDetails(
        site: string,
        warehouse: string
    ): Promise<void> {

        await this.fillSite(site);
        await this.fillWarehouse(warehouse);
    }

    // ───────────────────────── RFQ LINES ─────────────────────────

    async fillItemNumber(itemNumber: string): Promise<void> {

        const locator = this.comboBox('Item number');

        await locator.waitFor({ state: 'visible' });
        await locator.click();
        await locator.fill(itemNumber);
        await this.page.keyboard.press('Enter');

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async fillQuantity(quantity: string): Promise<void> {

        const locator = this.textBox('Quantity');

        await locator.waitFor({ state: 'visible' });
        await locator.click();
        await locator.fill(quantity);

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async fillUnitPrice(price: string): Promise<void> {

        const locator = this.textBox('Unit price');

        await locator.waitFor({ state: 'visible' });
        await locator.click();
        await locator.fill(price);

        await PageUtil.waitForD365Loading(
            this.waitForD365Loading
        );
    }

    async fillRFQLineDetails(
        itemNumber: string,
        quantity: string,
        unitPrice: string
    ): Promise<void> {

        await this.fillItemNumber(itemNumber);
        await this.fillQuantity(quantity);
        await this.fillUnitPrice(unitPrice);
    }

    // ───────────────────────── ASSERTIONS ─────────────────────────

    async assertRFQLoaded(): Promise<void> {

        await this.page.waitForLoadState('networkidle');
    }

    async verifyRFQCreated(): Promise<void> {

        await this.page.waitForLoadState('networkidle');
    }

}