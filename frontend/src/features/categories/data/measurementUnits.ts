export interface MeasurementUnit {
  id: string;
  nameEn: string;
  nameSw: string;
  symbol?: string;
  active: boolean;
}

const unitRows: readonly (readonly [string, string, string, string])[] = [
  ['piece', 'Piece', 'Kipande', 'pc'],
  ['pair', 'Pair', 'Jozi', 'pair'],
  ['set', 'Set', 'Seti', 'set'],
  ['pack', 'Pack', 'Pakiti', 'pack'],
  ['box', 'Box', 'Sanduku', 'box'],
  ['carton', 'Carton', 'Katoni', 'carton'],
  ['tray', 'Tray', 'Treyi', 'tray'],
  ['dozen', 'Dozen', 'Dazeni', 'dozen'],
  ['gram', 'Gram', 'Gramu', 'g'],
  ['kilogram', 'Kilogram', 'Kilo', 'kg'],
  ['millilitre', 'Millilitre', 'Mililita', 'ml'],
  ['litre', 'Litre', 'Lita', 'L'],
  ['metre', 'Metre', 'Mita', 'm'],
  ['centimetre', 'Centimetre', 'Sentimita', 'cm'],
  ['millimetre', 'Millimetre', 'Milimita', 'mm'],
  ['square-metre', 'Square metre', 'Mita ya mraba', 'm²'],
  ['cubic-metre', 'Cubic metre', 'Mita ya ujazo', 'm³'],
  ['bag', 'Bag', 'Mfuko', 'bag'],
  ['bundle', 'Bundle', 'Fungu', 'bundle'],
  ['roll', 'Roll', 'Roli', 'roll'],
  ['serving', 'Serving', 'Sehemu', 'serving'],
];

export const measurementUnits: readonly MeasurementUnit[] = unitRows.map(
  ([id, nameEn, nameSw, symbol]) => ({
    id,
    nameEn,
    nameSw,
    symbol,
    active: true,
  }),
);
