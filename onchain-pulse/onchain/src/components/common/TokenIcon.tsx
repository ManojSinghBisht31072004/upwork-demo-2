import type { NetworkId } from '@/types/market';

interface TokenIconProps {
  symbol: string;
  accentColor?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function TokenIcon({ symbol, accentColor = '#3B82F6', size = 'md' }: TokenIconProps) {
  const upper = symbol.toUpperCase();
  const dims =
    size === 'sm' ? 'w-6 h-6 text-[10px]' : size === 'lg' ? 'w-11 h-11 text-sm' : 'w-8 h-8 text-xs';

  const renderGlyph = () => {
    if (upper === 'BTC') {
      return (
        <svg viewBox="0 0 32 32" className="w-full h-full">
          <circle cx="16" cy="16" r="16" fill="#F7931A" />
          <path
            d="M21.4 14.2c.3-2-1.2-3.1-3.3-3.8l.7-2.7-1.6-.4-.7 2.6-1.3-.3.7-2.6-1.6-.4-.7 2.7-1-.2-2.2-.6-.4 1.7s1.2.3 1.2.3c.6.2.8.6.7 1l-.7 3c.1 0 .1 0 .2.1h-.2l-1 4.1c-.1.2-.3.5-.8.4 0 0-1.2-.3-1.2-.3l-.8 1.9 2.1.5 1.1.3-.7 2.7 1.6.4.7-2.7 1.3.3-.7 2.7 1.6.4.7-2.7c2.8.5 4.9.3 5.8-2.2.7-2-.1-3.2-1.5-3.9 1.1-.3 1.9-1 2.1-2.5zm-3.8 5.2c-.5 2-3.9.9-5 .6l.9-3.6c1.1.3 4.6.8 4.1 3zm.5-5.3c-.4 1.8-3.3.9-4.2.7l.8-3.2c.9.2 3.9.6 3.4 2.5z"
            fill="#FFF"
          />
        </svg>
      );
    }
    if (upper === 'ETH' || upper === 'WETH') {
      return (
        <svg viewBox="0 0 32 32" className="w-full h-full">
          <circle cx="16" cy="16" r="16" fill="#1D2B53" />
          <path d="M16 5.5L9.5 16.2 16 20l6.5-3.8L16 5.5z" fill="#8EA8FF" />
          <path d="M16 5.5v14.5l6.5-3.8L16 5.5z" fill="#C2D1FF" />
          <path d="M16 21.3L9.5 17.5 16 26.5l6.5-9-6.5 3.8z" fill="#627EEA" />
        </svg>
      );
    }
    if (upper === 'SOL') {
      return (
        <svg viewBox="0 0 32 32" className="w-full h-full">
          <circle cx="16" cy="16" r="16" fill="#0B1325" />
          <path d="M9 11.2h12.2l2-2.2H11L9 11.2z" fill="#00FFA3" />
          <path d="M9 17.1h12.2l2-2.2H11l-2 2.2z" fill="#03E1FF" />
          <path d="M11 23h12.2l-2-2.2H9l2 2.2z" fill="#DC1FFF" />
        </svg>
      );
    }
    if (upper === 'BNB' || upper === 'WBNB') {
      return (
        <svg viewBox="0 0 32 32" className="w-full h-full">
          <circle cx="16" cy="16" r="16" fill="#F3BA2F" />
          <path
            d="M16 8.5l2.8 2.8-5.1 5.1-2.8-2.8L16 8.5zm4.7 4.7l2.8 2.8-2.8 2.8-2.8-2.8 2.8-2.8zM11.3 13.2l2.8 2.8-2.8 2.8-2.8-2.8 2.8-2.8zm4.7 4.7l2.8 2.8L16 23.5l-2.8-2.8 2.8-2.8z"
            fill="#111827"
          />
        </svg>
      );
    }
    return (
      <div
        className="w-full h-full rounded-full flex items-center justify-center font-display font-bold tracking-tight text-white border border-white/15"
        style={{
          background: `radial-gradient(circle at 30% 30%, ${accentColor}, #0D162C 85%)`,
        }}
      >
        {upper.slice(0, 3)}
      </div>
    );
  };

  return (
    <span className={`${dims} rounded-full overflow-hidden inline-flex items-center justify-center shrink-0`}>
      {renderGlyph()}
    </span>
  );
}

interface NetworkBadgeProps {
  network: NetworkId;
  compact?: boolean;
}

const NETWORK_META: Record<NetworkId, { label: string; color: string; short: string }> = {
  ethereum: { label: 'Ethereum', color: '#627EEA', short: 'ETH' },
  solana: { label: 'Solana', color: '#14F195', short: 'SOL' },
  base: { label: 'Base', color: '#2563EB', short: 'BASE' },
  bsc: { label: 'BNB Chain', color: '#F3BA2F', short: 'BSC' },
};

export function NetworkGlyph({ network, className = 'w-4 h-4' }: { network: NetworkId; className?: string }) {
  if (network === 'ethereum') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path d="M12 3L6 12.2 12 15.8l6-3.6L12 3z" fill="#60A5FA" />
        <path d="M12 17.2L6 13.6 12 21l6-7.4-6 3.6z" fill="#3B82F6" />
      </svg>
    );
  }
  if (network === 'solana') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <path d="M5 7h11.5l2-2H7L5 7z" fill="#14F195" />
        <path d="M5 13h11.5l2-2H7l-2 2z" fill="#22D3EE" />
        <path d="M7 19h11.5l-2-2H5l2 2z" fill="#A855F7" />
      </svg>
    );
  }
  if (network === 'base') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none">
        <circle cx="12" cy="12" r="9" fill="#0052FF" />
        <path d="M12 8.5a3.5 3.5 0 1 0 3.5 3.5H12V8.5z" fill="#FFFFFF" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none">
      <path d="M12 4l2.8 2.8-5.1 5.1L6.9 9.1 12 4zm5.2 5.2L20 12l-2.8 2.8-2.8-2.8 2.8-2.8zM6.8 9.2l2.8 2.8-2.8 2.8L4 12l2.8-2.8zM12 14.4l2.8 2.8L12 20l-2.8-2.8 2.8-2.8z" fill="#F3BA2F" />
    </svg>
  );
}

export function NetworkLabel({ network, compact = false }: NetworkBadgeProps) {
  const meta = NETWORK_META[network];
  return (
    <span className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300 whitespace-nowrap shrink-0">
      <NetworkGlyph network={network} className="w-3.5 h-3.5 shrink-0" />
      <span>{compact ? meta.short : meta.label}</span>
    </span>
  );
}
