import { Page, Locator, expect } from "@playwright/test";
import { ENV } from "../config/env.config";
import { PageUtil } from "../utils/page.util";

export class SalesOrderPage {
    // Loader

    constructor(private readonly page: Page) { }

    // ─── Selectors ────────────────────────────────────────────────────────────────
    private readonly SELECTORS = {
        // Navigation
        MODULE_ICON: ["#navPaneModuleID"],

        // Toolbar
        NEW_BUTTON: [
            'button[id*="SystemDefinedNewButton"][command="New"]',
            'button:has(span[id$="_SystemDefinedNewButton_label"])',
        ],
        OK_BUTTON: ['button:has-text("OK")'],
        SAVE_BUTTON: ['button:has-text("Save")'],
        APPLY_BUTTON: ['button:has-text("Apply")'],
        COLUMN_HEADER: ['div[data-dyn-columnname="SalesTable_SalesIdAdvanced"]'],

        // Loader
        LOADER: ["#ShellBlockingDiv"],
    };

    get applyButton(): Locator {
        return PageUtil.getFirstMatchingLocator(
            this.page,
            this.SELECTORS.APPLY_BUTTON,
        );
    }

    get columnHeaderInput(): Locator {
        return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.COLUMN_HEADER);
    }

    // ───────────────────────── TOOLBAR ACTIONS ─────────────────────────
    async clickApply(): Promise<void> {
        await this.applyButton.click();
        await this.page.waitForLoadState("domcontentloaded");
    }

    // ────────────────────────── SALES ITEMS ──────────────────────────
    async fillSalesColumnHeaderInput(value: string): Promise<void> {
        await this.columnHeaderInput.click();
        await this.columnHeaderInput.fill(value);
    }

    // ───────────────────────── ASSERTIONS ─────────────────────────

    async assertSalesOrderLoaded(): Promise<void> {
        await this.page.waitForLoadState("networkidle");
    }
}
