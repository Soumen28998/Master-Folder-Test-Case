import { Page, Locator, expect } from "@playwright/test";
import { ENV } from "../config/env.config";
import { PageUtil } from "../utils/page.util";

export class PriceAdjustment {
    constructor(private readonly page: Page) { }

    // ─── Selectors ────────────────────────────────────────────────────────────────
    private readonly SELECTORS = {
        // Navigation
        MODULE_ICON: ["#navPaneModuleID"],

        // Toolbar
        OK_BUTTON: ['button:has-text("OK")'],
        INVOICE_BUTTON: ['button[id$="_Invoice_button"]'],
        INVOICE_JURNAL_BUTTON: [
            'button:has(span[id$="buttonJournalInvoice_label"])',
        ],
        PRICE_ADJUSMENT: ['span.button-label[for$="_OFISalesCreditNoteHeader"]'],
        REASON_CODE: ['input[name="editReasonCode"][role="combobox"]'],
        REASON_COLUMN_HEADER: ['div[data-dyn-columnname="SysGen_Reason"][data-dyn-controlname="SysGen_Reason"]'],
        REASON_COLUMN_HEADER_INPUT: ['input[name="FilterField_SysGen_Reason_Reason_Input_0"]'],
    };


    private treeItem(name: string): Locator {
        return this.page.getByRole("treeitem", {
            name,
            exact: true,
        });
    }

    private async expandTreeItem(name: string, index = 0): Promise<void> {
        const item = this.treeItem(name).nth(index);

        await item.waitFor({ state: "visible" });

        if ((await item.getAttribute("aria-expanded")) !== "true") {
            await item.click();
        }
    }

    private textBox(fieldName: string, description?: string): Locator {
        return this.page
            .getByRole("textbox", {
                name: fieldName,
                description,
                exact: true,
            })
            .last();
    }

    private button(buttonName: string): Locator {
        return this.page.getByRole("button", {
            name: new RegExp(buttonName, "i"),
        });
    }

    private option(optionName: string): Locator {
        return this.page.getByRole("option", {
            name: optionName,
            exact: true,
        });
    }

    private comboBox(fieldName: string): Locator {
        return this.page.getByRole("combobox", {
            name: fieldName,
            exact: true,
        });
    }

    private menuLink(name: string): Locator {
        return this.page.getByRole("link", {
            name,
            exact: true,
        });
    }


    // ───────────────────────── LOCATORS ─────────────────────────

    get moduleIcon(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.MODULE_ICON,
        );
    }

    get okButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.OK_BUTTON,
        );
    }

    get invoiceButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.INVOICE_BUTTON,
        );
    }

    get invoiceJurnalButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.INVOICE_JURNAL_BUTTON,
        );
    }

    get priceButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.PRICE_ADJUSMENT,
        );
    }

    get reasonCode(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.REASON_CODE,
        );
    }

    get reasonColumnHeader(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.REASON_COLUMN_HEADER,
        );
    }

    get reasonColumnHeaderInput(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.REASON_COLUMN_HEADER_INPUT,
        );
    }

    get waitForD365Loading(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, ["#ShellBlockingDiv"]);
    }

    async clickPostConfirmationYes(): Promise<void> {
        const confirmationPopup = this.page.getByLabel(
            "This sales order has been fully invoiced. Do you want to modify it?"
        );

        const popupVisible = await confirmationPopup
            .isVisible()
            .catch(() => false);

        if (!popupVisible) {
            console.log(
                "Confirmation popup not displayed. Continuing without clicking Yes."
            );
            return;
        }

        console.log("Confirmation popup displayed.");

        const yesButton = confirmationPopup.getByRole("button", {
            name: "Yes",
            exact: true,
        });

        await expect(yesButton).toBeVisible({ timeout: 10000 });
        await expect(yesButton).toBeEnabled();

        await yesButton.click();

        console.log("Clicked Yes on confirmation popup.");
    }

    // ───────────────────────── NAVIGATION ─────────────────────────

    async openMenu(module: string, parent: string, menu: string): Promise<void> {
        // Expand main module
        await this.expandTreeItem(module);

        // Expand first matching parent
        await this.expandTreeItem(parent, 0);

        // Click menu
        const menuItem = this.menuLink(menu);

        await menuItem.waitFor({ state: "visible" });
        await this.page.waitForLoadState("domcontentloaded");
        await menuItem.click();

        await this.page.waitForLoadState("domcontentloaded");
    }

    async openForeignCurrencyModule(): Promise<void> {
        await this.moduleIcon.click();
        await this.page.waitForLoadState("domcontentloaded");
        await this.openMenu("Accounts receivable", "Orders", "All sales orders");
        await this.page.waitForLoadState("domcontentloaded");
    }


    // ───────────────────────── TOOLBAR ACTIONS ─────────────────────────

    async clickOK(): Promise<void> {
        await this.okButton.click();
        await this.page.waitForLoadState("domcontentloaded");
    }

    async clickInvoicebutton(): Promise<void> {
        await this.invoiceButton.waitFor({
            state: "visible",
        });
        await this.invoiceButton.click();
        await this.page.waitForLoadState("domcontentloaded");
    }

    async clickInvoiceJurnalButton(): Promise<void> {
        await this.invoiceJurnalButton.waitFor({ state: "visible" });
        await this.page.waitForLoadState("domcontentloaded");
        await this.invoiceJurnalButton.click();
        await this.page.waitForLoadState("domcontentloaded");
    }

    async clickpriceadjustmentButton(): Promise<void> {
        await this.priceButton.waitFor({ state: "visible" });
        await this.page.waitForLoadState("domcontentloaded");
        await this.priceButton.click();
        await this.page.waitForLoadState("domcontentloaded");
    }

    async clickreasonCodeInput(): Promise<void> {
        await this.reasonCode.waitFor({ state: "visible" });
        await this.page.waitForLoadState("domcontentloaded");
        await this.reasonCode.click();
        await this.reasonCode.press("Alt+ArrowDown");
        await this.page.waitForLoadState("domcontentloaded");
    }

    async clickreasoncolumnheader(value: string): Promise<void> {
        await this.reasonColumnHeader.waitFor({ state: "visible" });
        await this.page.waitForLoadState("domcontentloaded");
        await this.reasonColumnHeader.click();
        await this.page.waitForLoadState("domcontentloaded");
        await this.reasonColumnHeaderInput.click();
        await this.reasonColumnHeaderInput.fill(value);
        await this.button("Apply").click();
        await this.page.getByText('PRICEADJ', { exact: true }).click();
        await this.page.keyboard.press('Tab');
        await this.page.keyboard.press('Tab');
        await this.page.keyboard.press('Tab');
        await this.page.keyboard.press('Tab');
        await this.page.keyboard.press('Enter');
        await this.clickOK();
        await this.clickPostConfirmationYes();
        await this.page.keyboard.press('Escape');
    }
    // ───────────────────────── ASSERTIONS ─────────────────────────

    async assertItemLoaded(): Promise<void> {
        await this.page.waitForLoadState("networkidle");
    }
}
