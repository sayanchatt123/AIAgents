module.exports = {
  require: ['step-definitions/**/*.ts'],
  requireModule: ['ts-node/register'],
  format: [
    'progress-bar',
    'html:cucumber-report.html',
    'json:cucumber-report.json'
  ],
  formatOptions: {
    snippetInterface: 'async-await'
  },
  parallel: 2
};
