import { Page, Locator } from '@playwright/test';
import { ENV } from '../config/env.config';
import { PageUtil } from '../utils/page.util';

/**
 * Product Page Object Model (Dynamics 365)
 * Clean, stable, and enterprise-ready structure
 */
export class ProductPage {
  constructor(private readonly page: Page) { }

  // ───────────────────────── SELECTORS ─────────────────────────

  private readonly SELECTORS = {

    // Navigation
    MODULE_ICON: ['#navPaneModuleID'],
    PIM_TEXT: ['text=Product information management'],
    PRODUCTS_MENU: ['.modulesFlyout-linkText'],

    // Toolbar
    NEW_BUTTON: ['button[id*="SystemDefinedNewButton"][command="New"]', 'button:has(span[id$="_SystemDefinedNewButton_label"])'],
    SAVE_BUTTON: ['button:has-text("Save")'],
    OK_BUTTON: ['button:has-text("OK")'],
    RELEASE_BUTTON: ['[data-dyn-controlname="EcoResProductRelease"]'],

    NEXT_BUTTON: ['button:has-text("Next")'],
    FINISH_BUTTON: ['button:has-text("Finish")'],
    BACK_BUTTON: ['role=button[name="Back"]'],
    PRODUCT_MENU: ['button:has-text("Product")'],
    APPLY_TEMPLATE: ['button:has-text("Apply template")'],

    // Product Creation
    PRODUCT_TYPE_LOOKUP: ['//label[contains(.,"Product type")]/following::div[contains(@class,"lookupButton")][1]'],
    PRODUCT_TYPE_ITEM: ['li[role="option"]:has-text("Item")'],
    PRODUCT_NAME_INPUT: ['#EcoResProductCreate_3_Identification_Name_input'],
    SEARCH_NAME_INPUT: ['#EcoResProductCreate_3_Identification_SearchName_input'],
    LANGUAGE_LOOKUP: ['xpath=//input[@aria-label="Language"]/following::div[contains(@class,"lookupButton")][1]'],
    UNIT_LOOKUP: ['#EcoResProductCreate_3_CustomProductUnit .lookupButton'],
    RELEASE_PRODUCT: ['#EcoResProductDetails_6_EcoResProductRelease'],

    // Product Details
    PRODUCT_SCOPE: ['//input[@role="combobox" and contains(@aria-labelledby,"ProductScope")]'],
    OWNER_LEGAL_ENTITY: ['#EcoResProductDetails_6_EcoResProduct_OwnerLegalEntity .lookupButton'],
    OWNER_GROUP: ['#EcoResProductDetails_6_EcoResProduct_OwnerGroup .lookupButton'],
    LIFECYCLE_STATE: ['#EcoResProductDetails_6_EcoResProduct_OFIGlobalProductLifecycleState .lookupButton'],

    // Release
    ITEM_NUMBER_INPUT: ['role=textbox[name="Item Number"]'],
    ITEM_FILTER: ['div[data-dyn-controlname="InventTable_ItemIdGrid"]:has-text("Item number")'],
    COMPANY_FILTER: ['[data-dyn-columnname="CompanyInfo_DataAreaGrid"]'],
    COMPANY_FILTER_INPUT: ['input[aria-label="Filter field: Company, operator: is exactly"]',],
    APPLY_BUTTON: ['button:has-text("Apply")'],
    ROW_CHECKBOX: ['role=checkbox[name="Select or unselect row"]'],
    ITEM_NUMBER: ['div[data-dyn-controlname="InventTable_ItemIdGrid"]:has-text("Item number")'],
    RELEASE_PRODUCTS_BUTTON: ['role=button[name="Release products"]'],
    RELEASED_PRODUCTS_LINK: ['div[role="link"][aria-label="Released products"]'],

    // Loader
    LOADER: ['#ShellBlockingDiv']
  };

  private option(optionName: string): Locator {
    return this.page.getByRole('option', {
      name: optionName,
      exact: true
    });
  }

  private comboBox(fieldName: string): Locator {
    return this.page.getByRole('combobox', {
      name: fieldName,
      exact: true
    });
  }

  private companyOption(companyCode: string): Locator {
    return this.page.locator(
      `input[aria-label="Company"][value="${companyCode}"]`
    );
  }

  private textBox(fieldName: string, description?: string): Locator {
    return this.page.getByRole('textbox', {
      name: fieldName,
      description,
      exact: true
    });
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
  // ───────────────────────── LOCATORS ─────────────────────────

  get moduleIcon(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.MODULE_ICON);
  }

  get releasedProductsLink(): Locator {
    return PageUtil.getFirstMatchingLocator(
      this.page,
      this.SELECTORS.RELEASED_PRODUCTS_LINK
    );
  }
  get pimText(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.PIM_TEXT);
  }

  get companyfilterInput(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.COMPANY_FILTER_INPUT)
  }

  get productsMenu(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.PRODUCTS_MENU);
  }

  get newButton(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.NEW_BUTTON);
  }

  get releaseProductsButton(): Locator {
    return PageUtil.getFirstMatchingLocator(
      this.page,
      this.SELECTORS.RELEASE_PRODUCTS_BUTTON
    );
  }

  get lifecyclestate(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.LIFECYCLE_STATE);
  }

  get saveButton(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.SAVE_BUTTON);
  }

  get okButton(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.OK_BUTTON);
  }

  get releaseButton(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.RELEASE_BUTTON);
  }

  get productScope(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.PRODUCT_SCOPE);
  }

  get waitForD365Loading(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, ['#ShellBlockingDiv']);
  }

  get nextButton(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.NEXT_BUTTON);
  }

  get finishButton(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.FINISH_BUTTON);
  }

  get backButton(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.BACK_BUTTON);
  }

  get products(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.PRODUCT_MENU);
  }

  get applyTemplate(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.APPLY_TEMPLATE);
  }

  get productTypeLookup(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.PRODUCT_TYPE_LOOKUP);
  }

  get productTypeItem(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.PRODUCT_TYPE_ITEM);
  }

  get productNameInput(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.PRODUCT_NAME_INPUT);
  }

  get searchNameInput(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.SEARCH_NAME_INPUT);
  }

  get searchLanguageInput(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.LANGUAGE_LOOKUP);
  }
  get itemNumberInput(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.ITEM_NUMBER_INPUT);
  }

  get ItemNumber(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.ITEM_NUMBER);
  }

  get companyFilter(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.COMPANY_FILTER);
  }

  get ItemFilter(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.ITEM_FILTER);
  }

  get applyButton(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.APPLY_BUTTON);
  }

  get rowCheckbox(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.ROW_CHECKBOX).first();
  }

  get loader(): Locator {
    return PageUtil.getFirstMatchingLocator(this.page, this.SELECTORS.LOADER);
  }


  // ───────────────────────── NAVIGATION ─────────────────────────

  async navigateToProductpage(): Promise<void> {
    await this.page.goto(ENV.DASHBOARD_URL);
    await this.page.waitForLoadState('networkidle');
    //await this.page.waitForLoadState('domcontentloaded');
  }

  async openProductModule(): Promise<void> {
    await this.moduleIcon.click();
    await this.pimText.click();
    await this.productsMenu.first().click();
    await PageUtil.waitForD365Loading(this.waitForD365Loading);
  }

  // ───────────────────────── TOOLBAR ACTIONS ─────────────────────────

  async clickNew(): Promise<void> {
    await this.newButton.first().click();
    await PageUtil.waitForD365Loading(this.waitForD365Loading);
    // await this.page.waitForSelector('#ShellBlockingDiv', { state: 'detached' });
  }

  async clickSave(): Promise<void> {
    await this.saveButton.click();
    //await this.page.getByRole('button', { name: ' Save' }).click();
    await PageUtil.waitForD365Loading(this.waitForD365Loading);
  }

  async clickOK(): Promise<void> {
    await this.okButton.click();
  }

  async releaseProduct(): Promise<void> {
    //this.page.getByRole('button', { name: 'Release products' }).click(); 
    this.releaseProductsButton.click();
  }


  async ReleasedProduct(): Promise<void> {
    //this.page.locator('div[role="link"][aria-label="Released products"]').click();
    this.releasedProductsLink.click();
  }

  async clickRowCheckBox(
    rowName: string,
    checkBoxLabel: string = 'Is Default'
  ): Promise<void> {

    await this.rowCheckBox(rowName, checkBoxLabel).click();

    await PageUtil.waitForD365Loading(this.waitForD365Loading);
  }

  // ───────────────────────── RELEASE FLOW ACTIONS ─────────────────────────

  async clickNext(): Promise<void> {
    //const nextButton = this.page.getByRole('button', { name: 'Next' });
    //await nextButton.waitFor({ state: 'visible' });
    // await nextButton.click();
    this.nextButton.click();
    await PageUtil.waitForD365Loading(this.waitForD365Loading);
  }

  async clickBack(): Promise<void> {
    //await this.page.getByRole('button', { name: 'Back', exact: true }).click();
    this.backButton.click();
    await PageUtil.waitForD365Loading(this.waitForD365Loading);
  }

  async finishRelease(): Promise<void> {
    //const finishButton = this.page.getByRole('button', { name: 'Finish' });
    //await finishButton.waitFor({ state: 'visible' });
    // await finishButton.click();
    this.finishButton.click();
    await PageUtil.waitForD365Loading(this.waitForD365Loading);
  }

  // ───────────────────────── PRODUCT CREATION ─────────────────────────

  async selectProductType(type: string): Promise<void> {
    //await this.page.locator(this.SELECTORS.PRODUCT_TYPE_LOOKUP[0]).click();
    //await this.page.getByRole('option', { name: type, exact: true }).click();
    await this.productTypeLookup.click();
    await this.option(type).click();
  }

  async fillProductName(name: string): Promise<void> {
    await this.productNameInput.fill(name);
  }

  async fillSearchName(name: string): Promise<void> {
    await this.searchNameInput.fill(name);
  }

  async fillselectLanguage(value: string): Promise<void> {
    /*
    // 1. Click Language combobox
    const languageInput = this.page.getByRole('combobox', { name: 'Language' });

    await languageInput.waitFor({ state: 'visible' });
    await languageInput.click();
    await languageInput.fill(value);
    //await this.page.keyboard.press('ArrowDown');
    //await this.page.keyboard.press('Enter');
    */
    const comboBox = this.comboBox(`Language`);
    await comboBox.waitFor({ state: 'visible' });
    await comboBox.click();
    await comboBox.fill(value);
    await PageUtil.waitForD365Loading(this.loader);
  }


  async fillselectUnit(value: string): Promise<void> {
    /*
    // 1. Click Language combobox
    const UnitInput = this.page.getByRole('combobox', { name: 'Unit' });

    await UnitInput.waitFor({ state: 'visible' });
    await UnitInput.click();
    await UnitInput.fill(value);
    */
    const comboBox = this.comboBox(`Unit`);
    await comboBox.waitFor({ state: 'visible' });
    await comboBox.click();
    await comboBox.fill(value);
    await PageUtil.waitForD365Loading(this.loader);
  }

  // ───────────────────────── PRODUCT DETAILS ─────────────────────────

  async selectProductScope(value: string): Promise<void> {
    /*
    const ProductScope = this.page.getByRole('combobox', { name: 'Product scope' });
    //await PageUtil.waitForD365Loading(this.waitForD365Loading);
    await ProductScope.waitFor({ state: 'visible' });
   // await PageUtil.waitForD365Loading(this.waitForD365Loading);
    await ProductScope.click();
    //await PageUtil.waitForD365Loading(this.waitForD365Loading);
    await ProductScope.fill(value);
    */
    const comboBox = this.comboBox(`Product scope`);
    await comboBox.waitFor({ state: 'visible' });
    await comboBox.click();
    await comboBox.fill(value);
    await PageUtil.waitForD365Loading(this.loader);
    /*
    // 4. Wait for dropdown option
    const option = this.page.getByRole('option', {
      name: value,
      exact: true
    });
    await option.click();
    */
    await this.option(value).click();
  }

  async selectOwnerLegalEntity(value: string): Promise<void> {
    /*
    // 1. Click Legal entity combobox
    const ProductScope = this.page.getByRole('combobox', { name: 'Legal entity' });

    await ProductScope.waitFor({ state: 'visible' });
    await ProductScope.click();
    await ProductScope.fill(value);
    */
    const comboBox = this.comboBox(`Legal entity`);
    await comboBox.waitFor({ state: 'visible' });
    await comboBox.click();
    await comboBox.fill(value);
    await PageUtil.waitForD365Loading(this.loader);
  }

  async selectOwnerGroup(value: string): Promise<void> {
    /*
    // 1. Click Product owner group combobox
    const ProductScope = this.page.getByRole('combobox', { name: 'Product owner group' });

    await ProductScope.waitFor({ state: 'visible' });
    await ProductScope.click();
    await ProductScope.fill(value);
    */
    const comboBox = this.comboBox(`Product owner group`);
    await comboBox.waitFor({ state: 'visible' });
    await comboBox.click();
    await comboBox.fill(value);
    await PageUtil.waitForD365Loading(this.loader);
  }

  async selectLifecycleState(value: string): Promise<void> {
    /*
    // 1. Click Global product lifecycle state combobox
    const ProductScope = this.page.getByRole('combobox', { name: 'Global product lifecycle state' });

    await ProductScope.waitFor({ state: 'visible' });
    await ProductScope.click();
    await ProductScope.fill(value);
    */
    const comboBox = this.comboBox(`Global product lifecycle state`);
    await comboBox.waitFor({ state: 'visible' });
    await comboBox.click();
    await comboBox.fill(value);
    await PageUtil.waitForD365Loading(this.loader);

  }


  // ───────────────────────── RELEASE FLOW ─────────────────────────

  async searchItemNumber(value: string): Promise<void> {
    await this.itemNumberInput.fill(value);
  }

  async selectCompany(value: string): Promise<void> {
    await PageUtil.waitForD365Loading(this.waitForD365Loading);
    await this.companyFilter.click();
    await PageUtil.waitForD365Loading(this.waitForD365Loading);
    await this.companyfilterInput.click();
    await this.companyfilterInput.fill(value);
    await this.applyButton.click();
    //await this.page.locator('input[aria-label="Company"][value="OV01"]').click();
  }
  async selectCompanyvalue(value: string): Promise<void> {
    await this.companyOption(value).click();
    await PageUtil.waitForD365Loading(this.loader);
  }



  async selectProductForRelease(value: string): Promise<void> {
    await this.ItemFilter.click();
    // await this.page.getByRole('combobox', { name: 'Filter field: Item number,' }).click();
    //await this.page.getByRole('combobox', { name: 'Filter field: Item number,' }).fill(value);
    const comboBox = this.comboBox(`Filter field: Item number`);
    await comboBox.waitFor({ state: 'visible' });
    await comboBox.click();
    await comboBox.fill(value);
    await PageUtil.waitForD365Loading(this.loader);


    //await this.page.getByRole('button', { name: 'Apply' }).first().click();
    //await this.applyButton.click();
    await this.page.keyboard.press('Enter');
    await PageUtil.waitForD365Loading(this.waitForD365Loading);


    //await this.page.getByRole('textbox', { name: 'Item number' }).last().click();
    //await this.page.getByRole('button', { name: 'Product', exact: true }).first().click();
    // await this.page.getByRole('button', { name: 'Apply template' }).click();
    await this.textBox("Item number").last().click();
    await this.button("Product").click();
    await this.button("Apply template").click();

  }

  async selectName(): Promise<void> {
    //await this.page.getByRole('textbox', { name: 'Name', description: 'Traded Items Conf - KGs', exact: true }).click();
    await this.textBox("Name", "Traded Items Conf - KGs").click();

    //await this.page.getByRole('row', { name: 'The row is up to date. Traded Items Conf - KGs Type Is Default' }).getByLabel('Is Default').click();
    //await this.page.getByRole('row', { name: 'The row is up to date. Traded Items Conf - KGs Type Is Default' }).getByLabel('Is Default').click();
    await this.clickRowCheckBox("Traded Items Conf - KGs");

    //////////////////////////////////////////////////////////////////
    await this.page.locator('.fixedDataTableCellLayout_wrap1.public_fixedDataTableCell_wrap1.dyn-syncingColumn.dyn-isFixed.dyn-activeRowCell._uhrj6r > .fixedDataTableCellLayout_wrap2 > .fixedDataTableCellLayout_wrap3').click();


    //await this.page.getByRole('button', { name: 'OK' }).click();
    await this.okButton.click();

  }

  // ───────────────────────── ASSERTIONS ─────────────────────────

  async assertProductLoaded(): Promise<void> {
    await this.page.waitForLoadState('networkidle');
  }
}