# @blue-stellar/ui

[![CI](https://github.com/blue-stellar/blue-ui/actions/workflows/ci.yml/badge.svg?branch=dev)](https://github.com/blue-stellar/blue-ui/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@blue-stellar/ui.svg?style=flat-square&color=0052FF)](https://www.npmjs.com/package/@blue-stellar/ui)
[![Stellar & Soroban](https://img.shields.io/badge/Stellar-UI%20Kit-0052FF?style=flat-square)](https://stellar.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)
[![Open Issues](https://img.shields.io/github/issues/blue-stellar/blue-ui?style=flat-square)](https://github.com/blue-stellar/blue-ui/issues)

Zero-config, accessible, CSS-variable-themed React UI components for **Stellar** and **Soroban** dApps built on `@blue-stellar/react` and `@blue-stellar/core`.

| Resource | Link |
| --- | --- |
| Live Button Studio & Docs | [https://blue.izuaba.xyz/playground](https://blue.izuaba.xyz/playground) |
| npm Package | [`@blue-stellar/ui`](https://www.npmjs.com/package/@blue-stellar/ui) |
| Production Adoption | [QreeGames/snowmotion](https://github.com/QreeGames/snowmotion) ([`StellarWalletModal.tsx`](https://github.com/QreeGames/snowmotion/blob/master/frontend/src/components/StellarWalletModal.tsx)) |
| Changelog | [CHANGELOG.md](CHANGELOG.md) |
| Contributing & Security | [CONTRIBUTING.md](CONTRIBUTING.md) · [SECURITY.md](SECURITY.md) |

---

## Components

| Component | Purpose |
| --- | --- |
| **`BlueConnectButton`** | Drop-in connect / connected-account button with full theme prop support (`accentColor`, `accentColorForeground`, borders, shadows, typography). |
| **`BlueConnectModal`** | Passkey-first two-tier modal (Face ID / Touch ID primary CTA + Freighter / Albedo / xBull / LOBSTR browser wallets), portal-centered with live passkey deployment progress and error feedback. |
| **`BlueAccountModal`** | Connected account overview showing full `G...` or `C...` Stellar address, one-click copy, account type badge, Stellar Expert explorer link, and disconnect action. |
| **`BlueTxPreviewModal`** | Human-readable Soroban & classic transaction confirmation modal showing simulated balance diffs and CAP-0015 zero-gas fee sponsorship badges. |

When `BlueConnectModal` or `BlueAccountModal` opens, focus moves to the Close button. Tab and Shift+Tab cycle through the dialog controls. Escape dismisses the dialog, and closing it returns focus to the previous element if it is still present.

---

## Installation

```bash
pnpm add @blue-stellar/ui @blue-stellar/react @blue-stellar/core @stellar/stellar-sdk @tanstack/react-query
```

Import the default stylesheet once in your app entry point:

```tsx
import '@blue-stellar/ui/styles.css';
```

## Quick Start

```tsx
import { BlueConnectButton } from '@blue-stellar/ui';
import '@blue-stellar/ui/styles.css';

export function Header() {
  return (
    <header>
      <BlueConnectButton
        label="Connect"
        modalTitle="Connect to Stellar"
        theme={{
          accentColor: '#0052FF',
          accentColorForeground: '#FFFFFF',
          borderColor: '#0B0D12',
          borderWidth: '2px',
          borderRadius: '10px',
          boxShadow: '4px 4px 0 0 #0B0D12',
          fontWeight: 700,
        }}
      />
    </header>
  );
}
```

## CSS Custom Properties

Override any token globally or per container:

```css
:root {
  --blue-primary: #0052ff;
  --blue-primary-hover: #0040cc;
  --blue-accent-foreground: #ffffff;
  --blue-bg: #ffffff;
  --blue-surface: #f4f5f7;
  --blue-text: #0f172a;
  --blue-text-muted: #64748b;
  --blue-border: #0b0d12;
  --blue-radius: 10px;
}
```

Design your theme visually and export React, Tailwind, or CSS variable snippets in the live **[Button Studio](https://blue.izuaba.xyz/playground)**.

---

## Used in Production

- **[SnowMotion](https://github.com/QreeGames/snowmotion)** ([Live on Stellar Testnet](https://snowmotion.vercel.app)) — Renders `BlueConnectModal` and `BlueAccountModal` with a custom Neo-Brutalist yellow/ink theme ([`SNOWMOTION_BLUE_THEME`](https://github.com/QreeGames/snowmotion/blob/master/frontend/src/config/blueConfig.ts)), also available as a live preset in the [Button Studio](https://blue.izuaba.xyz/playground).

---

## Project Blue Ecosystem

| Repository | npm Package | Role |
| --- | --- | --- |
| [`blue-core`](https://github.com/blue-stellar/blue-core) | `@blue-stellar/core` | Client, connectors, CAP-0015 fee bumps, trustlines, SEP-41 simulation |
| [`blue-passkey`](https://github.com/blue-stellar/blue-passkey) | `@blue-stellar/passkey` | WebAuthn secp256r1 connector + Rust Soroban smart-account contract |
| [`blue-react`](https://github.com/blue-stellar/blue-react) | `@blue-stellar/react` | React context & TanStack Query ledger-reactive hooks |
| [`blue-ui`](https://github.com/blue-stellar/blue-ui) | `@blue-stellar/ui` | Accessible, themeable Connect, Account & TxPreview modals |
| [`blue-examples`](https://github.com/blue-stellar/blue-examples) | Showcase App | Live demo, interactive button studio, docs & hardened relayer routes |

---

## Development & Verification

```bash
pnpm install
pnpm typecheck
pnpm test
pnpm build
```

## Contributing & Support

All pull requests target the **`dev`** branch. Browse open issues in [GitHub Issues](https://github.com/blue-stellar/blue-ui/issues), read [CONTRIBUTING.md](CONTRIBUTING.md) and [GITHUB_REPOSITORY_SETTINGS.md](GITHUB_REPOSITORY_SETTINGS.md), [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md), and [SUPPORT.md](SUPPORT.md). Report vulnerabilities privately via [SECURITY.md](SECURITY.md).

## License

Open-source under the [MIT License](LICENSE).
