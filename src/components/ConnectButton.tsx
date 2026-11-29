import { useState, type ReactElement, type CSSProperties, type ReactNode } from 'react';
import { useAccount } from '@blue-stellar/react';
import { BlueConnectModal } from './ConnectModal.js';
import { BlueAccountModal } from './AccountModal.js';
import { getThemeStyle, type BlueConnectTheme } from '../theme.js';

export interface BlueConnectButtonProps {
  label?: string;
  className?: string;
  showBalance?: boolean;
  modalTitle?: string;
  theme?: BlueConnectTheme;
  style?: CSSProperties;
  icon?: ReactNode;
}

export function BlueConnectButton({
  label = 'Connect Wallet',
  className = '',
  modalTitle,
  theme,
  style,
  icon,
}: BlueConnectButtonProps): ReactElement {
  const [modalOpen, setModalOpen] = useState(false);
  const [accountModalOpen, setAccountModalOpen] = useState(false);
  const { address, isConnected, accountType } = useAccount();

  const combinedStyle = { ...getThemeStyle(theme), ...style };

  if (!isConnected || !address) {
    return (
      <>
        <button
          className={`blue-btn blue-btn-primary ${className}`}
          style={combinedStyle}
          onClick={() => setModalOpen(true)}
        >
          {icon && <span className="blue-btn-icon">{icon}</span>}
          <span>{label}</span>
        </button>
        <BlueConnectModal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={modalTitle} theme={theme} />
      </>
    );
  }

  const truncated = `${address.slice(0, 4)}...${address.slice(-4)}`;

  return (
    <>
      <button
        type="button"
        className={`blue-btn blue-btn-outline ${className}`}
        style={combinedStyle}
        onClick={() => setAccountModalOpen(true)}
        title="View wallet details"
      >
        <span
          style={{
            display: 'inline-block',
            width: 8,
            height: 8,
            borderRadius: '50%',
            backgroundColor: '#10b981',
          }}
        />
        <span>{truncated}</span>
        {accountType === 'smart-passkey' && (
          <span style={{ fontSize: 11, backgroundColor: 'var(--blue-card-bg)', padding: '2px 6px', borderRadius: 4 }}>
            Passkey
          </span>
        )}
      </button>

      <BlueAccountModal
        isOpen={accountModalOpen}
        onClose={() => setAccountModalOpen(false)}
        theme={theme}
      />
    </>
  );
}
