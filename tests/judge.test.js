// Asks the page's own code how it judges a name. Run with: node tests/judge.test.js
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const assert = require('node:assert');

// the script of the page up to the part that reads the form, which hands its judge over here
const page = readFileSync(join(__dirname, '..', 'docs', 'index.html'), 'utf8');
const code = page.slice(page.indexOf('(function () {'), page.indexOf('function lines(id)'));
const { judge, readable } = vm.runInNewContext(`${code} return { judge, readable }; })()`);

const first = { slips: 2, least: 80, letters: true };
const how = (name, brand, set = first) => { const r = judge(readable(name), [brand], set); return r ? `${r.how}, ${r.level}` : 'nothing'; };

test('each way of imitating a name', () => {
  assert.match(how('paypal.example', 'paypal'), /^The same name.*check$/);
  assert.match(how('paypal.account-update.example', 'paypal'), /^The brand as a subdomain, high/);
  assert.match(how('secure-paypal.example', 'paypal'), /^The brand inside a longer name, high/);
  assert.match(how('paypa1-secure.example', 'paypal'), /^A look-alike letter, 1 in place of l, high/);
  assert.match(how('xn--pypal-4ve.example', 'paypal'), /^A look-alike letter, an a from another alphabet, high/);
  assert.match(how('paypl-support.example', 'paypal'), /^A typing slip, 1 letter away, high/);
  assert.match(how('exampelfinancil.example', 'examplefinancial'), /^A close spelling, medium/);
});

test('a changed letter in a short brand, whatever the ending', () => {
  for (const name of ['sodu.com', 'sodu.com.kw', 'www.sodu.com', 'sodu-login.example', 'mail.sodu.example']) assert.match(how(name, 'sadu'), /^A typing slip, 1 letter/, name);
  for (const name of ['abd.com', 'xbc-login.example', 'www.abd.com.kw']) assert.match(how(name, 'abc'), /^A typing slip, 1 letter/, name);
});

test('short names that are not close stay out', () => {
  for (const name of ['api.example.com', 'xyz.com', 'ab.com', 'mail.example.org']) assert.strictEqual(how(name, 'abc'), 'nothing', name);
});
