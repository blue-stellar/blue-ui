import { useEffect, useState, type ReactElement } from 'react';
import { createPortal } from 'react-dom';
import type { BalanceDiff } from '@blue-stellar/core';

export interface BlueTxPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  diffs?: BalanceDiff[];
  fee?: string;
  isSponsored?: boolean;
  isPending?: boolean;
  title?: string;
}

export function BlueTxPreviewModal({
  isOpen,
  onClose,
  onConfirm,
  diffs = [],
  fee = '0.00001 XLM',
  isSponsored = false,
  isPending = false,
  title = 'Review Transaction',
}: BlueTxPreviewModalProps): ReactElement | null {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !isPending) onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, isPending]);

  if (!isOpen || !mounted || typeof document === 'undefined') return null;

  return createPortal(
    <div
      className="blue-modal-backdrop"
      onClick={() => !isPending && onClose()}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="blue-modal-content"
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>{title}</h2>
          {!isPending && (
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
          )}
        </div>

        {/* Balance Diff Section */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 13, color: 'var(--blue-text-muted)', marginBottom: 8, fontWeight: 600 }}>
            Estimated Balance Changes
          </div>
          {diffs.length === 0 ? (
            <div style={{ padding: 12, backgroundColor: 'var(--blue-card-bg)', borderRadius: 8, fontSize: 14 }}>
              No direct token balance change detected
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {diffs.map((diff, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '10px 12px',
                    backgroundColor: 'var(--blue-card-bg)',
                    borderRadius: 8,
                    fontSize: 14,
                  }}
                >
                  <span style={{ fontWeight: 600 }}>{diff.code || diff.asset}</span>
                  <span
                    style={{
                      fontWeight: 700,
                      color:
                        diff.direction === 'OUT'
                          ? '#ef4444'
                          : diff.direction === 'IN'
                          ? '#10b981'
                          : 'var(--blue-text-muted)',
                    }}
                  >
                    {diff.delta} {diff.code || diff.asset}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Network Fee & Sponsorship Section */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '12px',
            borderTop: '1px solid var(--blue-border)',
            borderBottom: '1px solid var(--blue-border)',
            marginBottom: 20,
            fontSize: 14,
          }}
        >
          <span style={{ color: 'var(--blue-text-muted)' }}>Network Fee</span>
          {isSponsored ? (
            <span className="blue-badge-sponsor">
              ⚡ Sponsored / Free
            </span>
          ) : (
            <span style={{ fontWeight: 600 }}>{fee}</span>
          )}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 12 }}>
          <button
            className="blue-btn blue-btn-outline"
            style={{ flex: 1 }}
            onClick={onClose}
            disabled={isPending}
          >
            Cancel
          </button>
          <button
            className="blue-btn blue-btn-primary"
            style={{ flex: 1 }}
            onClick={onConfirm}
            disabled={isPending}
          >
            {isPending ? 'Signing...' : 'Approve & Sign'}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
