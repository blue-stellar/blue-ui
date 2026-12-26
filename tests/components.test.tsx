import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import type { ReactNode } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { BlueClient, MockConnector } from '@blue-stellar/core';
import { BlueProvider } from '@blue-stellar/react';
import { BlueConnectButton } from '../src/components/ConnectButton.js';
import { BlueConnectModal } from '../src/components/ConnectModal.js';
import { BlueTxPreviewModal } from '../src/components/TxPreviewModal.js';

class MockPasskeyConnector extends MockConnector {
  override readonly type = 'passkey' as const;
}

function createWrapper() {
  const client = new BlueClient({
    rpcUrl: 'https://soroban-testnet.stellar.org',
    connectors: [
      new MockPasskeyConnector({ id: 'passkey', name: 'Passkey' }),
      new MockConnector({ id: 'freighter', name: 'Freighter' }),
    ],
  });

  const queryClient = new QueryClient({
    defaultOptions: { queries: { retry: false } },
  });

  return function Wrapper({ children }: { children: ReactNode }) {
    return (
      <QueryClientProvider client={queryClient}>
        <BlueProvider client={client} autoConnect={false}>
          {children}
        </BlueProvider>
      </QueryClientProvider>
    );
  };
}

describe('Blue UI Components', () => {
  it('renders BlueConnectButton in disconnected state and opens modal', () => {
    const Wrapper = createWrapper();
    render(<BlueConnectButton label="Connect Stellar" />, { wrapper: Wrapper });

    const btn = screen.getByRole('button', { name: /connect stellar/i });
    expect(btn).toBeDefined();

    fireEvent.click(btn);
    expect(screen.getByText(/continue with passkey/i)).toBeDefined();
  });

  it.each(['connect', 'account'])('keeps keyboard focus in the %s modal until Escape', async (modal) => {
    render(<BlueConnectButton />, { wrapper: createWrapper() });

    let trigger = screen.getByRole('button', { name: 'Connect Wallet' });
    if (modal === 'account') {
      fireEvent.click(trigger);
      fireEvent.click(screen.getByText('Freighter'));
      trigger = await screen.findByTitle('View wallet details');
    }

    trigger.focus();
    fireEvent.click(trigger);
    const dialog = screen.getByRole('dialog', {
      name: modal === 'connect' ? 'Connect to Stellar' : 'Connected Account',
    });
    expect(dialog.getAttribute('aria-modal')).toBe('true');
    const first = screen.getByLabelText('Close');
    const last = screen.getByRole('button', { name: modal === 'connect' ? /Freighter/ : 'Disconnect' });
    expect(document.activeElement).toBe(first);

    expect(fireEvent.keyDown(first, { key: 'Tab' })).toBe(true);
    expect(fireEvent.keyDown(first, { key: 'Tab', shiftKey: true })).toBe(false);
    expect(document.activeElement).toBe(last);
    expect(fireEvent.keyDown(last, { key: 'Tab' })).toBe(false);
    expect(document.activeElement).toBe(first);

    fireEvent.keyDown(first, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it('renders BlueConnectModal with two-tier layout', () => {
    const Wrapper = createWrapper();
    const onClose = vi.fn();

    render(<BlueConnectModal isOpen={true} onClose={onClose} />, { wrapper: Wrapper });

    expect(screen.getByText(/continue with passkey \(faceid \/ touchid\)/i)).toBeDefined();
    expect(screen.getByText(/freighter/i)).toBeDefined();

    // Test ESC dismiss
    fireEvent.keyDown(window, { key: 'Escape' });
    expect(onClose).toHaveBeenCalled();
  });

  it('renders BlueTxPreviewModal with balance diffs and sponsored badge', () => {
    const onClose = vi.fn();
    const onConfirm = vi.fn();

    render(
      <BlueTxPreviewModal
        isOpen={true}
        onClose={onClose}
        onConfirm={onConfirm}
        isSponsored={true}
        diffs={[
          {
            asset: 'USDC',
            code: 'USDC',
            delta: '-25.00',
            direction: 'OUT',
          },
          {
            asset: 'XLM',
            code: 'XLM',
            delta: '+100.00',
            direction: 'IN',
          },
        ]}
      />
    );

    expect(screen.getByText(/estimated balance changes/i)).toBeDefined();
    expect(screen.getByText(/-25.00 usdc/i)).toBeDefined();
    expect(screen.getByText(/\+100.00 xlm/i)).toBeDefined();
    expect(screen.getByText(/⚡ sponsored \/ free/i)).toBeDefined();

    const approveBtn = screen.getByRole('button', { name: /approve & sign/i });
    fireEvent.click(approveBtn);
    expect(onConfirm).toHaveBeenCalled();
  });
});

describe('BlueConnectModal passkey errors', () => {
  class RejectingPasskey extends MockConnector {
    override readonly type = 'passkey' as const;
  }

  it('shows why a passkey connection failed instead of failing silently', async () => {
    const client = new BlueClient({
      rpcUrl: 'https://soroban-testnet.stellar.org',
      connectors: [new RejectingPasskey({ id: 'my-passkey', shouldRejectConnect: true })],
    });
    const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
    const onClose = vi.fn();
    vi.spyOn(console, 'error').mockImplementation(() => {});

    render(
      <QueryClientProvider client={queryClient}>
        <BlueProvider client={client} autoConnect={false}>
          <BlueConnectModal isOpen={true} onClose={onClose} />
        </BlueProvider>
      </QueryClientProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /continue with passkey/i }));
    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toMatch(/rejected/i);
    // Passkey connectors keep the modal open so the error is visible.
    expect(onClose).not.toHaveBeenCalled();
  });

  it('maps known passkey errors to plain language', async () => {
    const { describeConnectError } = await import('../src/components/ConnectModal.js');
    expect(describeConnectError(Object.assign(new Error('x'), { code: 'PASSKEY_NOT_CONFIGURED' }))).toMatch(/aren’t set up/);
    expect(describeConnectError(new Error('NotAllowedError: The operation either timed out or was not allowed.'))).toMatch(/cancelled or timed out/);
  });
});
