import { When, Then } from '@cucumber/cucumber';
import { PurchaseRequisitionPage } from '../../pages/purchaserequisitionpage';

let purchaseRequisitionPage: PurchaseRequisitionPage;

// ───────────────────────── NAVIGATION ─────────────────────────

When(
  'I click on Procurement and sourcing and goto All purchase requisitions',
  async function (dataTable) {

    purchaseRequisitionPage = new PurchaseRequisitionPage(this.page!);

    const data = dataTable.hashes()[0];

    await purchaseRequisitionPage.openMenu(
      data.Module,
      data.Parent,
      data.Child,
      data.Menu
    );
  }
);

Then(
  'I should be redirected to the Purchase Requisition page',
  async function () {

    await purchaseRequisitionPage.assertItemLoaded();
  }
);

Then(
  'the Purchase Requisition page loads completely',
  async function () {

    await purchaseRequisitionPage.assertItemLoaded();
  }
);

// ───────────────────────── TOOLBAR ─────────────────────────

When(
  'I click the New button to create a new Purchase Requisition',
  async function () {

    await purchaseRequisitionPage.clickNew();
  }
);

// ───────────────────────── PURCHASE REQUISITION DETAILS ─────────────────────────

When(
  'I fill in the Purchase Requisition details with:',
  async function (dataTable) {

    const data = dataTable.rowsHash();

    if (data['Name']) {
      await purchaseRequisitionPage.fillName(data['Name']);
    }
  }
);

// ───────────────────────── ACTIONS ─────────────────────────

Then(
  'I click OK to create the Purchase Requisition',
  async function () {

    await purchaseRequisitionPage.clickOK();
  }
);

Then(
  'I save the Purchase Requisition',
  async function () {

    await purchaseRequisitionPage.clickSave();
  }
);

// ───────────────────────── VALIDATION ─────────────────────────

Then(
  'I verify the Purchase Requisition is created successfully',
  async function () {

    await purchaseRequisitionPage.assertItemLoaded();
  }
);