# brand-naming-workshop-kit

Open-source **facilitator templates + zero-dependency Node.js shortlist screener CLI** for running a structured 60-minute or 3-hour **Brand Naming Workshop** without bike-shedding or groupthink.

Companion interactive guides & multilingual naming studio:
- **[Brand Naming Workshop Guide (EN)](https://namelab.tools/en/brand-naming-workshop)** · **[Atelier de Naming (FR)](https://namelab.tools/fr/brand-naming-workshop)** · **[Namensfindung Workshop (DE)](https://namelab.tools/de/brand-naming-workshop)**
- **[Naming Brief Template](https://namelab.tools/en/naming-brief-template)**
- **[NameLab Multilingual Company & Product Name Studio](https://namelab.tools/)**

---

## What's Inside

1. **`templates/half-day-workshop-agenda.md`** — Minute-by-minute facilitator playbook for both a **3-hour half-day workshop** and a **60-minute founder sprint** (4 naming archetypes, silent brainwriting rules, Phone Test, and anti-groupthink scoring).
2. **`templates/naming-scorecard.csv`** — Ready-to-import Google Sheets / Notion / Excel 25-point scoring matrix (`Strategic Fit`, `Spoken & Phone Clarity`, `Distinctiveness`, `Cross-Language Safety`, `Future Extensibility`).
3. **`bin/naming-check.mjs`** — Zero-dependency Node.js 18+ CLI that screens your workshop shortlist for syllable count, Phone-Test spelling friction, cross-language phonetic hazards, and live DNS NS/A records across `.com`, `.ai`, `.io`, `.tools`, and `.co`.

---

## Quick Start (Zero Install)

```bash
git clone https://github.com/lipw2018/brand-naming-workshop-kit.git
cd brand-naming-workshop-kit
node bin/naming-check.mjs lumina snapbite namelab
```

Sample output:

```text
=== NameLab (Clarity: 100/100 · 2 syl · 7 chars) ===
Phonetic & Cross-Language Check : PASS (Clean spoken & spelled profile)
Live DNS TLD Probe:
  - namelab.com              REGISTERED_ACTIVE_NS
  - namelab.ai               REGISTERED_ACTIVE_NS
  - namelab.io               REGISTERED_ACTIVE_NS
  - namelab.tools            REGISTERED_ACTIVE_NS
  - namelab.co               REGISTERED_ACTIVE_NS
```

---

## License

MIT © [NameLab](https://namelab.tools/)
