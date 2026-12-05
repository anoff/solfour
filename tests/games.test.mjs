import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const data = JSON.parse(readFileSync(join(root, 'data/games.json'), 'utf8'));
const tokens = JSON.parse(readFileSync(join(root, 'data/tokens.json'), 'utf8'));
const css = readFileSync(join(root, 'src/styles/global.css'), 'utf8');
const cardSource = readFileSync(join(root, 'src/components/GameCard.astro'), 'utf8');
const iconsSource = readFileSync(join(root, 'src/components/PlatformIcons.astro'), 'utf8');
const pageSource = readFileSync(join(root, 'src/pages/index.astro'), 'utf8');
const hex = /^#[0-9A-Fa-f]{6}$/;
const knownIcons = new Set(['browser', 'desktop', 'phone', 'phone-tablet', 'users']);

const expectedGenres = {
  areoid: 'Terraforming simulator',
  pioneer: 'Mining and tower defence',
  domes: 'Cosy economy builder',
  tharsis: 'Mars exploration sim',
};

test('games.json has studio fields and four games', () => {
  assert.equal(typeof data.studio.name, 'string');
  assert.equal(data.studio.wordmark, 'SOL FOUR');
  assert.equal(typeof data.studio.tagline, 'string');
  assert.equal(typeof data.studio.taglineStatus, 'string');
  assert.ok(Array.isArray(data.games));
  assert.equal(data.games.length, 4);
});

test('every game is a playable card on an https://*.solfour.app host', () => {
  for (const game of data.games) {
    assert.equal(typeof game.slug, 'string');
    assert.ok(game.slug.length > 0);
    assert.equal(typeof game.name, 'string');
    assert.ok(hex.test(game.signature), `${game.slug} signature`);
    assert.equal(typeof game.url, 'string', `${game.slug} url`);
    assert.equal(game.urlStatus, 'live', `${game.slug} urlStatus`);
    assert.equal(game.statusLabel, 'Live', `${game.slug} statusLabel`);
    const url = new URL(game.url);
    assert.equal(url.protocol, 'https:');
    assert.equal(url.hostname, `${game.slug}.solfour.app`);
    assert.equal(url.pathname, '/');
  }
});

test('every game has the exact genre from the art direction', () => {
  const seen = new Set();
  for (const game of data.games) {
    assert.equal(typeof game.genre, 'string', `${game.slug} genre type`);
    assert.ok(game.genre.trim().length > 0, `${game.slug} genre is empty`);
    assert.equal(game.genre, expectedGenres[game.slug], `${game.slug} genre`);
    seen.add(game.slug);
  }
  assert.deepEqual([...seen].sort(), Object.keys(expectedGenres).sort());
  const expectedNames = {
    areoid: 'Areoid',
    pioneer: 'Pioneer',
    domes: 'Domes',
    tharsis: 'Tharsis',
  };
  for (const game of data.games) {
    assert.equal(game.name, expectedNames[game.slug], `${game.slug} name`);
  }
});

test('every game has a body and runs-on icons, and no controls copy', () => {
  for (const game of data.games) {
    assert.equal(typeof game.body, 'string', `${game.slug} body`);
    const sentences = game.body
      .trim()
      .split(/(?<=[.?!])\s+/)
      .filter(Boolean);
    assert.ok(
      sentences.length >= 2 && sentences.length <= 4,
      `${game.slug} should be 2–4 sentences, got ${sentences.length}`,
    );
    assert.equal(game.controls, undefined, `${game.slug} must not keep controls text`);
    assert.equal(game.pitch, undefined, `${game.slug} must not keep the old pitch field`);
    assert.ok(Array.isArray(game.runsOn) && game.runsOn.length > 0, `${game.slug} runsOn`);
    assert.ok(game.runsOn.some((item) => item.icon === 'browser'), `${game.slug} browser`);
    assert.equal(game.playLabel, 'Play in browser', `${game.slug} playLabel`);
    assert.equal(
      game.runsOn.some((item) => item.icon === 'touch'),
      false,
      `${game.slug} must not have a touch icon`,
    );
    for (const item of game.runsOn) {
      assert.ok(knownIcons.has(item.icon), `${game.slug} unknown icon ${item.icon}`);
      assert.ok(typeof item.label === 'string' && item.label.length > 0, `${game.slug} icon label`);
    }
  }
  const domes = data.games.find((game) => game.slug === 'domes');
  assert.ok(
    domes.runsOn.some(
      (item) => item.icon === 'users' && item.label === '2-player multiplayer',
    ),
    'Domes should have a 2-player multiplayer users icon',
  );
  assert.match(domes.body, /2-player multiplayer/);
  assert.doesNotMatch(cardSource, /game\.controls/);
  assert.doesNotMatch(cardSource, /game\.pitch/);
  assert.doesNotMatch(cardSource, /game\.statusLabel/);
  assert.doesNotMatch(cardSource, /coming soon/i);
  assert.match(cardSource, /PlatformIcons/);
  assert.match(cardSource, /game\.playLabel/);
  assert.doesNotMatch(iconsSource, /item\.icon === 'touch'/);
  assert.match(iconsSource, /aria-label=\{item\.label\}/);
  assert.match(iconsSource, /<title>\{item\.label\}<\/title>/);
});

test('the page has no About section, no Source on GitHub link, and no studio-of-Andreas copy', () => {
  assert.doesNotMatch(pageSource, />About</);
  assert.doesNotMatch(pageSource, /studio\.about/);
  assert.doesNotMatch(pageSource, /studio\.sourceUrl/);
  assert.doesNotMatch(pageSource, /studio\.sourceLabel/);
  assert.doesNotMatch(pageSource, /Source on GitHub/i);
  assert.doesNotMatch(pageSource, /solo developer/i);
  assert.doesNotMatch(pageSource, /Andreas's studio/i);
  assert.doesNotMatch(pageSource, /studio of Andreas/i);
  assert.match(pageSource, /studio\.authorName/);
  assert.match(pageSource, /studio\.authorUrl/);
});

test('no card is coming soon', () => {
  for (const game of data.games) {
    assert.notEqual(game.url, null, `${game.slug} url`);
    assert.notEqual(game.urlStatus, 'TODO', `${game.slug} urlStatus`);
    assert.notEqual(game.statusLabel, 'Coming soon', `${game.slug} statusLabel`);
  }
});

test('Tailwind theme hexes match data/tokens.json', () => {
  const expected = {
    cream: tokens.color.cream.hex.toLowerCase(),
    ink: tokens.color.ink.hex.toLowerCase(),
    rust: tokens.color.rust.hex.toLowerCase(),
    areoid: tokens.signatures.areoid.hex.toLowerCase(),
    prospectors: tokens.signatures.prospectors.hex.toLowerCase(),
    domes: tokens.signatures.domes.hex.toLowerCase(),
    tharsis: tokens.signatures.tharsis.hex.toLowerCase(),
  };
  const haystack = css.toLowerCase();
  for (const [name, value] of Object.entries(expected)) {
    const needle = `--color-${name}: ${value};`;
    assert.ok(haystack.includes(needle), `${name} ${value} missing from @theme`);
  }
});
