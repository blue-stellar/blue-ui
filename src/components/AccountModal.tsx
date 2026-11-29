import { useEffect, useState, type ReactElement } from 'react';
import { createPortal } from 'react-dom';
import { useAccount, useDisconnect } from '@blue-stellar/react';
import { getThemeStyle, type BlueConnectTheme } from '../theme.js';

export interface BlueAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  theme?: BlueConnectTheme;
}

export function BlueAccountModal({
  isOpen,
  onClose,
  title = 'Connected Account',
  theme,
}: BlueAccountModalProps): ReactElement | null {
  const [mounted, setMounted] = useState(false);
  const [copied, setCopied] = useState(false);
  const { address, isConnected, connector, accountType } = useAccount();
  const { disconnect } = useDisconnect();

  useEffect(() => {
    setMounted(true);
  }, []);

  // Close modal if account disconnects
  useEffect(() => {
    if (!isConnected && isOpen) {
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

  if (!isOpen || !mounted || typeof document === 'undefined' || !address) return null;

  const copyAddress = () => {
    navigator.clipboard.writeText(address);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDisconnect = () => {
    disconnect();
    onClose();
  };

  const isPasskey = connector?.type === 'passkey' || accountType === 'smart-passkey';
  const truncated = `${address.slice(0, 6)}...${address.slice(-6)}`;

  return createPortal(
    <div
      className="blue-modal-backdrop"
      style={getThemeStyle(theme)}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="blue-account-modal-title"
    >
      <div
        className="blue-modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{ ...getThemeStyle(theme), position: 'relative' }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
          <h2 id="blue-account-modal-title" style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
            {title}
          </h2>
          <button
            onClick={onClose}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontSize: 22,
              color: 'var(--blue-text-muted)',
              lineHeight: 1,
            }}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        {/* Account Info Box */}
        <div
          style={{
            padding: '16px',
            backgroundColor: 'var(--blue-card-bg)',
            border: '1px solid var(--blue-border)',
            borderRadius: 'var(--blue-radius)',
            marginBottom: 20,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span
                style={{
                  display: 'inline-block',
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  backgroundColor: '#10b981',
                }}
              />
              <span style={{ fontSize: 13, fontWeight: 600 }}>
                {isPasskey ? 'Passkey Smart Account' : connector?.name || 'Connected Wallet'}
              </span>
            </div>
            <span
              style={{
                fontSize: 11,
                fontFamily: 'monospace',
                fontWeight: 700,
                textTransform: 'uppercase',
                padding: '2px 8px',
                borderRadius: 4,
                backgroundColor: isPasskey ? 'var(--blue-primary)' : '#10b981',
                color: '#ffffff',
              }}
            >
              {isPasskey ? 'Passkey' : 'Extension'}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 8,
              padding: '10px 12px',
              backgroundColor: 'var(--blue-bg)',
              border: '1px solid var(--blue-border)',
              borderRadius: '8px',
            }}
          >
            <code
              style={{
                fontSize: 12,
                fontFamily: 'monospace',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
              }}
              title={address}
            >
              {truncated}
            </code>
            <button
              type="button"
              onClick={copyAddress}
              className="blue-btn blue-btn-outline"
              style={{ padding: '4px 10px', fontSize: 11, height: 'auto' }}
              title="Copy address"
            >
              {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>

          <div style={{ marginTop: 12, textAlign: 'center' }}>
            <a
              href={`https://stellar.expert/explorer/public/account/${address}`}
              target="_blank"
              rel="noreferrer"
              style={{
                fontSize: 12,
                color: 'var(--blue-primary)',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              View on Stellar Expert ↗
            </a>
          </div>
        </div>

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: 10 }}>
          <button
            type="button"
            className="blue-btn blue-btn-outline"
            style={{ flex: 1, padding: '12px' }}
            onClick={onClose}
          >
            Close
          </button>
          <button
            type="button"
            className="blue-btn"
            style={{
              flex: 1,
              padding: '12px',
              backgroundColor: '#dc2626',
              color: '#ffffff',
              borderColor: '#b91c1c',
            }}
            onClick={handleDisconnect}
          >
            Disconnect
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
