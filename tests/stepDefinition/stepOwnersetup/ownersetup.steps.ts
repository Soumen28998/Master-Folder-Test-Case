import { Given, When, Then } from '@cucumber/cucumber';
import { InventoryOwnerPage } from '../../pages/ownersetuppage';

let inventoryOwnerPage: InventoryOwnerPage;

// ───────────────────────── NAVIGATION ─────────────────────────

When('I click on Inventory management and goto Inventory owners', async function () {
    inventoryOwnerPage = new InventoryOwnerPage(this.page!);

    await inventoryOwnerPage.openInventoryOwnerModule();
});

Then('I should be redirected to the Inventory Owner page', async function () {
    await inventoryOwnerPage.assertInventoryOwnerLoaded();
});

Then('the Inventory Owner page loads completely', async function () {
    await inventoryOwnerPage.assertInventoryOwnerLoaded();
});

// ───────────────────────── TOOLBAR ─────────────────────────

When('I click the New button to create a new Inventory Owner', async function () {
    await inventoryOwnerPage.clickNew();
});

// ───────────────────────── INVENTORY OWNER DETAILS ─────────────────────────

When('I fill in the Inventory Owner details with:', async function (dataTable) {

    const data = dataTable.rowsHash();

    if (data['Vendor account']) {
        await inventoryOwnerPage.fillVendorAccount(
            data['Vendor account']
        );
    }
});

// ───────────────────────── SAVE ─────────────────────────

Then('I save the Inventory Owner', async function () {
    await inventoryOwnerPage.clickSave();
});

// ───────────────────────── CLOSE ─────────────────────────

Then('I close the Inventory Owner page', async function () {
    await inventoryOwnerPage.clickClose();
});