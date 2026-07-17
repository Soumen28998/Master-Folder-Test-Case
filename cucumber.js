const common = {
  requireModule: [
    'ts-node/register',
    'tsconfig-paths/register',
  ],

  format: [
    'progress-bar',
    'html:reports/cucumber-report.html',
    'json:reports/cucumber-report.json',
  ],

  formatOptions: {
    snippetInterface: 'async-await',
  },

  parallel: 1,
  retry: process.env.CI ? 1 : 0,

  require: [
    'tests/support/world.ts',
    'tests/hooks/**/*.ts',
    'tests/stepDefinition/**/*.ts',
  ],
};

module.exports = {
  default: {
    ...common,
    paths: ['tests/features/**/*.feature'],
  },

  salesorder: {
    ...common,
    paths: ['tests/features/supplier/salesorder.feature'],
  },

  itemlist: {
    ...common,
    paths: ['tests/features/supplier/itemlist.feature'],
  },

  product: {
    ...common,
    paths: ['tests/features/supplier/product.feature'],
  },
};