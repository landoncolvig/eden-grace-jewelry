import { formatUSD } from '@/lib/shop';

type SalePriceProps = {
  originalCents: number;
  saleCents: number;
  className?: string;
  originalClassName?: string;
  saleClassName?: string;
};

/** Accessible original-and-sale price pair used anywhere money is shown. */
export default function SalePrice({
  originalCents,
  saleCents,
  className = '',
  originalClassName = 'text-ink-faint',
  saleClassName = 'text-rose',
}: SalePriceProps) {
  if (originalCents === saleCents) {
    return <span className={`${className} ${saleClassName}`}>{formatUSD(saleCents)}</span>;
  }

  return (
    <span
      className={`inline-flex items-baseline gap-2 ${className}`}
      aria-label={`Original price ${formatUSD(originalCents)}. Sale price ${formatUSD(saleCents)}.`}
    >
      <s aria-hidden="true" className={originalClassName}>
        {formatUSD(originalCents)}
      </s>
      <span aria-hidden="true" className={saleClassName}>
        {formatUSD(saleCents)}
      </span>
    </span>
  );
}
