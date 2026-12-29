import type { ProductSelection, ProductVariant } from '../types';

interface ProductVariantSelectorProps {
  variants: readonly ProductVariant[];
  selections: readonly ProductSelection[];
  onChange: (selections: readonly ProductSelection[]) => void;
}

export function ProductVariantSelector({
  variants,
  selections,
  onChange,
}: ProductVariantSelectorProps) {
  if (variants.length === 0) return null;

  function select(variantId: string, option: string) {
    const next = selections.filter((item) => item.variantId !== variantId);
    next.push({ variantId, option });
    onChange(next);
  }

  return (
    <fieldset className="sl-product-variants">
      <legend className="h6">Options</legend>
      {variants.map((variant) => {
        const selected = selections.find(
          (item) => item.variantId === variant.id,
        )?.option;
        return (
          <div className="mb-3" key={variant.id}>
            <p className="fw-semibold mb-2">{variant.label}</p>
            <div
              className="sl-variant-options"
              role="radiogroup"
              aria-label={variant.label}
            >
              {variant.options.map((option) => (
                <button
                  type="button"
                  role="radio"
                  aria-checked={selected === option}
                  className={selected === option ? 'active' : ''}
                  key={option}
                  onClick={() => select(variant.id, option)}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </fieldset>
  );
}
