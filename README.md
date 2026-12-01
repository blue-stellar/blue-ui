# @blue-stellar/ui

[![npm version](https://img.shields.io/npm/v/@blue-stellar/ui.svg?style=flat-square&color=0052FF)](https://www.npmjs.com/package/@blue-stellar/ui)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)

> **Live Demo**: [https://blue.izuaba.xyz/](https://blue.izuaba.xyz/)

Zero-config, accessible UI components for Stellar and Soroban applications built on `@blue-stellar/react` and `@blue-stellar/core`.

## Features

- **Two-tier Connect Modal**: Primary WebAuthn passkey CTA (FaceID / TouchID) with collapsible extension wallet fallback.
- **Connect Button**: Drop-in status button with address truncation and modal controls.
- **Transaction Preview Modal**: Balance changes display, simulation diffs, and fee sponsorship indicator.
- **Themeable & Accessible**: Built-in CSS custom properties with light and dark mode support, keyboard navigation, and focus management.

## Installation

```bash
pnpm add @blue-stellar/ui @blue-stellar/react @blue-stellar/core @tanstack/react-query
```

Import default styles in your application entry point:

```tsx
import '@blue-stellar/ui/styles.css';
```

## Quick Start

```tsx
import { BlueConnectButton, BlueConnectModal } from '@blue-stellar/ui';
import '@blue-stellar/ui/styles.css';

export function Header() {
  return (
    <header>
      <BlueConnectButton />
    </header>
  );
}
```

## Customization

The components use CSS custom properties that you can override:

```css
:root {
  --blue-primary: #0070f3;
  --blue-primary-hover: #0060df;
  --blue-bg: #ffffff;
  --blue-surface: #f4f5f7;
  --blue-text: #0f172a;
  --blue-text-muted: #64748b;
  --blue-border: #e2e8f0;
  --blue-radius: 12px;
}
```

## Contributing and support

See [CONTRIBUTING.md](CONTRIBUTING.md) and [GITHUB_REPOSITORY_SETTINGS.md](GITHUB_REPOSITORY_SETTINGS.md) for local setup and checks, [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) for community expectations, and [SUPPORT.md](SUPPORT.md) for help. Security issues should be reported privately as described in [SECURITY.md](SECURITY.md).

## License

MIT. See [LICENSE](LICENSE).
