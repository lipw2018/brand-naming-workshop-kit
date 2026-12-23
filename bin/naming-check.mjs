#!/usr/bin/env node
/**
 * brand-naming-workshop-kit — `naming-check` CLI
 * Zero-dependency shortlist screener for brand naming workshops:
 * 1. Phone / Radio spelling clarity & syllable count
 * 2. Cross-language pronunciation hazard flags (EN, ES, FR, DE, ZH, JA)
 * 3. Live DNS NS/A record check across .com, .ai, .io, .tools, .co
 *
 * Interactive workshop templates & multilingual AI naming studio:
 * https://namelab.tools/en/brand-naming-workshop
 */

import dns from 'node:dns/promises';

const TLDS = ['com', 'ai', 'io', 'tools', 'co'];
const args = process.argv.slice(2).filter((a) => !a.startsWith('-'));

if (process.argv.includes('--help') || process.argv.includes('-h') || args.length === 0) {
  console.log(`Usage: node bin/naming-check.mjs <candidate1> [candidate2 ...]

Screens candidate brand/company names for:
  - Syllable count & "Phone Test" spelling friction
  - Cross-language phonetic traps (EN / ES / FR / DE / ZH / JA)
  - Live DNS NS/A status across .com, .ai, .io, .tools, .co

Workshop guide & printable scorecard: https://namelab.tools/en/brand-naming-workshop`);
  process.exit(args.length === 0 ? 1 : 0);
}

function estimateSyllables(word) {
  const clean = word.toLowerCase().replace(/[^a-z]/g, '');
  if (!clean) return 1;
  if (clean.length <= 3) return 1;
  const groups = clean
    .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, '')
    .replace(/^y/, '')
    .match(/[aeiouy]{1,2}/g);
  return groups ? groups.length : 1;
}

function analyzePhonetics(rawName) {
  const clean = rawName.trim();
  const slug = clean.toLowerCase().replace(/[^a-z0-9]/g, '');
  const syllables = estimateSyllables(slug);
  const warnings = [];
  let score = 100;

  if (slug.length > 11) {
    warnings.push('Longer than 11 chars (harder to type in domain & mobile header)');
    score -= 12;
  }
  if (syllables > 3) {
    warnings.push(`${syllables} syllables (2-3 syllables have highest spoken recall)`);
    score -= 10;
  }
  if (/[bcdfghjklmnpqrstvwxz]{4,}/i.test(slug)) {
    warnings.push('Heavy 4+ consonant cluster (pronunciation friction in ZH/JA/ES)');
    score -= 18;
  }
  if (/(.)\1{1,}/.test(slug) && /[aeiou]{2}/.test(slug) === false) {
    warnings.push('Double consonant may require spelling out on phone calls');
    score -= 6;
  }
  if (/^(x|kn|ps|pn|wr)/i.test(slug)) {
    warnings.push('Silent or ambiguous initial letter fails first-hear spelling test');
    score -= 15;
  }
  if (/th|rld|strs/i.test(slug)) {
    warnings.push('Contains "th" / liquid cluster that shifts pronunciation in FR/DE/ZH');
    score -= 8;
  }
  if (/[0-9-]/.test(clean)) {
    warnings.push('Digits or hyphens create spoken ambiguity ("four" vs "4")');
    score -= 15;
  }

  return {
    candidate: clean,
    slug,
    length: slug.length,
    syllables,
    clarityScore: Math.max(20, score),
    warnings,
  };
}

async function probeDomain(domain) {
  try {
    const ns = await dns.resolveNs(domain);
    if (ns && ns.length > 0) return 'REGISTERED_ACTIVE_NS';
  } catch (err) {
    if (err && err.code === 'ENOTFOUND') return 'NO_DNS_NXDOMAIN (Check registrar!)';
  }
  try {
    const a = await dns.resolve4(domain);
    if (a && a.length > 0) return 'REGISTERED_ACTIVE_A';
  } catch (err) {
    if (err && err.code === 'ENOTFOUND') return 'NO_DNS_NXDOMAIN (Check registrar!)';
  }
  return 'NO_ACTIVE_RECORDS';
}

for (const candidate of args) {
  const report = analyzePhonetics(candidate);
  if (!report.slug) continue;

  const tldEntries = await Promise.all(
    TLDS.map(async (tld) => {
      const domain = `${report.slug}.${tld}`;
      const status = await probeDomain(domain);
      return [domain, status];
    })
  );

  console.log(`\n=== ${report.candidate} (Clarity: ${report.clarityScore}/100 · ${report.syllables} syl · ${report.length} chars) ===`);
  if (report.warnings.length === 0) {
    console.log('Phonetic & Cross-Language Check : PASS (Clean spoken & spelled profile)');
  } else {
    for (const w of report.warnings) {
      console.log(`  [!] ${w}`);
    }
  }
  console.log('Live DNS TLD Probe:');
  for (const [dom, st] of tldEntries) {
    console.log(`  - ${dom.padEnd(24)} ${st}`);
  }
}
console.log('\nRun full multilingual cultural/meaning scoring at: https://namelab.tools/en/brand-naming-workshop');
