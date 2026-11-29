import { useEffect, useState, type ReactElement } from 'react';
import { createPortal } from 'react-dom';
import { useBlue, useAccount, useConnect } from '@blue-stellar/react';
import { getThemeStyle, type BlueConnectTheme } from '../theme.js';

export interface BlueConnectModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  theme?: BlueConnectTheme;
}

export function BlueConnectModal({
  isOpen,
  onClose,
  title = 'Connect to Stellar',
  theme,
}: BlueConnectModalProps): ReactElement | null {
  const [mounted, setMounted] = useState(false);
  const { connectors } = useBlue();
  const { isConnected } = useAccount();
  const { connectAsync, isPending } = useConnect();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close modal when connection succeeds
  useEffect(() => {
    if (isConnected && isOpen) {
      onClose();
    }
  }, [isConnected, isOpen, onClose]);

  // Handle ESC key press
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen || !mounted || typeof document === 'undefined') return null;

  const passkeyConnector = connectors.find((c) => c.type === 'passkey');
  const extensionConnectors = connectors.filter((c) => c.type !== 'passkey');

  const handleConnect = async (connectorId: string) => {
    try {
      // Dismiss Blue modal immediately for external wallets so their modal is not blocked
      if (connectorId !== 'passkey') {
        onClose();
      }
      await connectAsync(connectorId);
      onClose();
    } catch (err) {
      console.error('Failed to connect:', err);
    }
  };

  return createPortal(
    <div
      className="blue-modal-backdrop"
      style={getThemeStyle(theme)}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="blue-modal-title"
    >
      <div
        className="blue-modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ ...getThemeStyle(theme), position: 'relative' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 id="blue-modal-title" style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: 20,
              color: 'var(--blue-text-muted)',
            }}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Tier 1: Prominent Passkey Hero CTA */}
        {passkeyConnector && (
          <div style={{ marginBottom: 20 }}>
            <button
              className="blue-btn blue-btn-primary"
              style={{ width: '100%', padding: '14px', fontSize: 15 }}
              onClick={() => handleConnect(passkeyConnector.id)}
              disabled={isPending}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2a5 5 0 0 0-5 5v3H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5z" />
                <circle cx="12" cy="16" r="1" />
              </svg>
              Continue with Passkey (FaceID / TouchID)
            </button>
            <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--blue-text-muted)', marginTop: 8 }}>
              No extension required • Stored in device hardware
            </div>
          </div>
        )}

        {/* Divider */}
        {extensionConnectors.length > 0 && passkeyConnector && (
          <div style={{ display: 'flex', alignItems: 'center', margin: '16px 0', color: 'var(--blue-text-muted)', fontSize: 12 }}>
            <div style={{ flex: 1, height: 1, backgroundColor: 'var(--blue-border)' }} />
            <span style={{ padding: '0 10px', textTransform: 'uppercase', letterSpacing: '0.05em' }}>or browser wallets</span>
            <div style={{ flex: 1, height: 1, backgroundColor: 'var(--blue-border)' }} />
          </div>
        )}

        {/* Tier 2: Extension Wallets */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {extensionConnectors.map((c) => (
            <button
              key={c.id}
              className="blue-btn blue-btn-outline"
              style={{ width: '100%', justifyContent: 'space-between', padding: '12px 16px' }}
              onClick={() => handleConnect(c.id)}
              disabled={isPending}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {c.name}
              </span>
              <span style={{ color: 'var(--blue-text-muted)', fontSize: 12 }}>
                Installed →
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>,
    document.body
  );
}
