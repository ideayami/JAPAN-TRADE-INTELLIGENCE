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

test('国別・集中度分析がある', () => {
  assert.match(main, /#\/analysis/);
  assert.match(main, /集中度指標 HHI/);
  assert.match(main, /供給リスクを断定しません/);
  assert.match(main, /地域別シェア/);
});

test('品目別分析・CSV保存・最新月サマリーがある', () => {
  assert.match(main, /品目別貿易分析/);
  assert.match(main, /総額に占める割合/);
  assert.match(main, /互いに重なる集計/);
  assert.match(main, /絞り込み結果をCSVで保存/);
  assert.match(main, /最新月 .* の輸出入（世界・速報値）/);
  assert.match(main, /前年同月比/);
});

test('HSコード確認・貿易マップ・11月速報がある', () => {
  assert.match(main, /#\/hs/);
  assert.match(main, /HSコード確認ガイド/);
  assert.match(main, /分類の判定ではありません/);
  assert.match(main, /#\/map/);
  assert.match(main, /貿易マップ（地域タイル）/);
  assert.match(main, /実際の地理・面積を表す地図ではありません/);
  assert.match(main, /2026年11月分 貿易統計（速報・報道発表）/);
  assert.match(main, /108,296億円/);
  assert.match(main, /CSV系列へ未収録/);
});
