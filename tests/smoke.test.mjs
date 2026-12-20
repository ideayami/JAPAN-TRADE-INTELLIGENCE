import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const main = readFileSync(new URL('../src/main.ts', import.meta.url), 'utf8');
test('未確認と未取得の表示がある', () => {
  assert.match(main, /未確認/);
  assert.match(main, /未取得/);
});
test('公的情報源リンクがある', () => {
  assert.match(main, /customs\.go\.jp/);
  assert.match(main, /jetro\.go\.jp/);
});
test('公開サイトにGit情報がない', () => {
  assert.doesNotMatch(main, /github/i);
});
test('追加実データの件数が一致する', () => {
  for (const [name, count] of [['trade-country', 22748], ['trade-monthly', 13776], ['trade-monthly-commodity', 54522]]) {
    const m = JSON.parse(readFileSync(new URL(`../public/data/${name}.json`, import.meta.url), 'utf8'));
    assert.equal(m.count, count);
    assert.equal(m.fetchedAt, '2026-12-20');
    for (const part of m.parts) JSON.parse(readFileSync(new URL(`../public/data/${part}`, import.meta.url), 'utf8'));
  }
});
