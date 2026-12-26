# Steuerklasse III/V vs IV/IV (`de-steuerklasse`)

> **Region Scope:** Germany (`DE`) — Class **(A)** hard region-limited app (German income & wage tax law, 2026 parameters).

A 100% local, zero-upload web app that compares monthly net cashflow and year-end tax reconciliation between **Steuerklasse IV/IV**, **Steuerklasse III/V**, and **Steuerklasse IV/IV mit Faktor (§ 39f EStG)** for married couples / civil partners in Germany.

- Live app (after deployment): https://peterkuo.github.io/de-steuerklasse/
- Public directory: https://peterkuo.github.io/webApps/

## Features

- **Instant 3-way comparison**: Monthly couple net, per-partner net split, monthly withholdings, and expected year-end tax return (`Erstattung` vs `Nachzahlung`).
- **Automatic Faktor (§ 39f EStG)**: Computes the exact 3-decimal Faktor (`Y / X`) locally.
- **2026 Parameters**: § 32a EStG 2026 tariff (`Grundfreibetrag` 12,348 € / 24,696 €), § 39b EStG Class V (`W1STKL5` 14,071 € / `W2STKL5` 34,939 € / `W3STKL5` 222,260 €), SolZ 2026 (`40,700 €` joint threshold), 2026 social security caps (`BBG RV/AV` 8,450 €/mo, `BBG KV/PV` 5,812.50 €/mo, avg `Zusatzbeitrag` 2.9%, `PV` 3.6% with childless surcharge / multi-child discount & Saxony option), and optional PKV / church tax.
- **Shareable URL hash**: Share parameter links with your partner without sending data to any server.
- **Offline ready**: Works offline and via standalone downloadable `offline.html` (`Ctrl+S` / `⌘S`).

## Disclaimer

For local informational estimation only (tax year 2026 parameters). Not official tax or legal advice.

## Page views

On the official site, [GoatCounter](https://www.goatcounter.com/help/privacy) counts online page visits under the fixed path `/de-steuerklasse/`. It excludes URL parameters, fragments, user input, local previews, and offline files.

## Development

Use Node.js 22.15+ or 24+ and Git. Run from the project root:

```sh
node tools/icons.mjs
node tools/prepare-preview.mjs
node --test tools/verify.mjs
node tools/state-test.mjs
node tools/preview.mjs
```

## Author and license

I write under the pen name TaiOne, which sounds like Taiwan. If these little tools make your day a bit easier, I hope they’ll bring Taiwan a little closer to your heart.

[MIT License](LICENSE) · [Handoff](docs/HANDOFF.md)
