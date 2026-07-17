import { When, Then } from '@cucumber/cucumber';
import { RFQPage } from '../../pages/rfqpage';

let rfqPage: RFQPage;

// ───────────────────────── NAVIGATION ─────────────────────────

When(
  'I click on Procurement and sourcing and goto All requests for quotations',
  async function (dataTable) {

    rfqPage = new RFQPage(this.page!);

    const data = dataTable.hashes()[0];

    await rfqPage.openMenu(
      data.Module,
      data.Parent,
      data.Child,
      data.Menu
    );
  }
);

Then(
  'I should be redirected to the Request for Quotation page',
  async function () {

    await rfqPage.assertRFQLoaded();
  }
);

Then(
  'the Request for Quotation page loads completely',
  async function () {

    await rfqPage.assertRFQLoaded();
  }
);

// ───────────────────────── TOOLBAR ─────────────────────────

When(
  'I click the New button to create a new Request for Quotation',
  async function () {

    await rfqPage.clickNew();
  }
);

Then(
  'I click OK to create the Request for Quotation',
  async function () {

    await rfqPage.clickOK();
  }
);

Then(
  'I save the Request for Quotation',
  async function () {

    await rfqPage.clickSave();
  }
);

// ───────────────────────── RFQ HEADER ─────────────────────────

When(
  'I fill in the Request for Quotation details with:',
  async function (dataTable) {

    const data = dataTable.rowsHash();

    await rfqPage.fillRFQDetails(
      data['Site'],
      data['Warehouse']
    );
  }
);

// ───────────────────────── RFQ LINES ─────────────────────────

When(
  'I fill in the RFQ line details with:',
  async function (dataTable) {

    const data = dataTable.rowsHash();

    await rfqPage.fillRFQLineDetails(
      data['Item number'],
      data['Quantity'],
      data['Unit price']
    );
  }
);

// ───────────────────────── ASSERTIONS ─────────────────────────

Then(
  'I verify the Request for Quotation is created successfully',
  async function () {

    await rfqPage.verifyRFQCreated();
  }
);