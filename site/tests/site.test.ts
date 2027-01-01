import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { BANK, CERTIFICATES, HERO_PHOTOS, LANGUAGES, PHOTOS, photoUrl } from '../src/config.ts';
import team from '../content/texts.json' with { type: 'json' };
import { translations as content } from '../src/translations.ts';
import { BANK_DETAILS, GALLERY_ILLUSTRATIONS, ILLUSTRATION_NOTE, SPONSOR_PROFILES } from '../src/originalContent.ts';
import { PHRASES } from '../src/phrases.ts';
import { mailLink, pageFromHash, pickLanguage, whatsappLink } from '../src/links.ts';

test('a language in the address wins over saved and browser languages', () => {
  assert.equal(pickLanguage('?lang=am', 'ar', ['en-US']), 'am');
});

test('the saved language wins over the browser language', () => {
  assert.equal(pickLanguage('', 'ar', ['en-US']), 'ar');
});

test('the site opens in English, or in Amharic for browsers that prefer it', () => {
  assert.equal(pickLanguage('', null, ['am-ET', 'en']), 'am');
  assert.equal(pickLanguage('', null, ['en-US', 'am']), 'en');
  assert.equal(pickLanguage('', null, ['ar-AE', 'en']), 'en');
  assert.equal(pickLanguage('?lang=xx', 'zz', ['fr-FR', 'am']), 'en');
  assert.equal(pickLanguage('', null, []), 'en');
});

test('the address picks the page, and unknown or empty pages open the home page', () => {
  assert.equal(pageFromHash('#donations'), 'donations');
  assert.equal(pageFromHash('#about'), 'about');
  assert.equal(pageFromHash(''), 'home');
  assert.equal(pageFromHash('#admin'), 'home');
  // No photos yet, so there is no gallery to open.
  assert.equal(pageFromHash('#gallery', false), 'home');
  assert.equal(pageFromHash('#gallery', true), 'gallery');
});

test('message links keep line breaks, symbols and Arabic text', () => {
  const text = 'مرحبا & أهلاً\n#1';
  const wa = new URL(whatsappLink(text));
  assert.equal(wa.origin + wa.pathname, 'https://wa.me/251932200964');
  assert.equal(wa.searchParams.get('text'), text);
  assert.ok(mailLink('A & B', text).endsWith(`?subject=A%20%26%20B&body=${encodeURIComponent(text)}`));
});

// Collects "path: value" for every string so gaps are named in the failure.
const strings = (value: unknown, path = ''): [string, string][] =>
  typeof value === 'string'
    ? [[path, value]]
    : Object.entries(value as object).flatMap(([k, v]) => strings(v, `${path}.${k}`));

test('every language fills in the same text', () => {
  const keys = strings(content.en).map(([k]) => k);
  for (const lang of LANGUAGES) {
    const entries = strings(content[lang]);
    assert.deepEqual(entries.map(([k]) => k), keys, lang);
    for (const [key, value] of entries) assert.ok(value.trim(), `${lang}${key} is empty`);
  }
});

const teamTexts = new Set(strings(team).map(([, value]) => value));

test('Arabic, Amharic and Hindi contain no leftover English sentences', () => {
  for (const lang of ['ar', 'am', 'hi'] as const) {
    for (const [key, value] of strings(content[lang])) {
      if (teamTexts.has(value)) continue; // The team may use English names in its texts.
      assert.doesNotMatch(value, /[A-Za-z]{3,}\s+[A-Za-z]{3,}/, `${lang}${key}`);
    }
  }
});

test('the gallery is open and every photo in it has its file', () => {
  assert.equal(pageFromHash('#gallery'), 'gallery');
  for (const image of [...PHOTOS.map((photo) => photo.image), ...HERO_PHOTOS]) {
    assert.ok(existsSync(new URL(`../public/${image.replace(/^\//, '')}`, import.meta.url)), image);
  }
});

test('photos uploaded from a phone get the address of their web copy', () => {
  assert.equal(photoUrl('photos/35.webp'), 'photos/35.webp');
  assert.equal(photoUrl('/photos/visit/IMG_1.JPG', true), 'photos/small/visit/IMG_1.JPG.webp');
});

test('donations can only go to the organization, and the editing panel cannot reach these details', () => {
  assert.deepEqual(BANK, {
    accountName: 'Salem Canaan Charity Organization (SCCO)',
    accountNumber: '1000668629974',
    swift: 'CBETETAA',
    telebirr: '+251932200964',
  });
  const panel = readFileSync(new URL('../../.pages.yml', import.meta.url), 'utf8');
  const paths = [...panel.matchAll(/(?:path|input): (\S+)/g)].map((m) => m[1]);
  assert.ok(paths.length > 5);
  for (const path of paths) assert.match(path, /^site\/(content|public\/photos)(\/|$)/);
});

test('every certificate has its files, and only the registration carries the number 7455', () => {
  assert.equal(CERTIFICATES.length, 10);
  for (const { id } of CERTIFICATES) {
    for (const file of [`${id}.webp`, `small/${id}.webp`]) {
      assert.ok(existsSync(new URL(`../public/certificates/${file}`, import.meta.url)), file);
    }
  }
  assert.deepEqual(CERTIFICATES.filter((c) => c.number).map((c) => [c.title, c.number]), [['Certificate of Registration', '7455']]);
});

test('every English phrase used on the pages has all five translations', () => {
  const folder = new URL('../src/', import.meta.url);
  const used = readdirSync(folder)
    .filter((file) => file.endsWith('.tsx'))
    .flatMap((file) => [...readFileSync(new URL(file, folder), 'utf8').matchAll(/say\('([^']+)'\)/g)].map((m) => m[1]));
  const data = [
    ILLUSTRATION_NOTE,
    BANK_DETAILS.bankName,
    BANK_DETAILS.branch,
    ...GALLERY_ILLUSTRATIONS.flatMap((p) => [p.title, p.description]),
    ...SPONSOR_PROFILES.flatMap((p) => [p.name, p.role, p.story, p.action, ...p.needs]),
  ];
  assert.ok(used.length > 60);
  for (const text of [...used, ...data]) assert.ok(PHRASES[text], `no translation for "${text}"`);
  for (const [text, row] of Object.entries(PHRASES)) assert.ok(row.length === 5 && row.every((s) => s.trim()), text);
});
