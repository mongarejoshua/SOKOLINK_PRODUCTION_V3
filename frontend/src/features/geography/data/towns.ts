import type { Town } from '@/features/geography/types';

const townsByCounty: Record<string, readonly string[]> = {
  '001': ['Mombasa', 'Likoni', 'Changamwe', 'Bamburi'],
  '002': ['Kwale', 'Ukunda', 'Msambweni', 'Kinango'],
  '003': ['Kilifi', 'Malindi', 'Mtwapa', 'Mariakani', 'Watamu'],
  '004': ['Hola', 'Garsen', 'Bura'],
  '005': ['Lamu', 'Mpeketoni', 'Witu'],
  '006': ['Voi', 'Wundanyi', 'Taveta', 'Mwatate'],
  '007': ['Garissa', 'Dadaab', 'Modogashe'],
  '008': ['Wajir', 'Habaswein', 'Bute'],
  '009': ['Mandera', 'El Wak', 'Rhamu'],
  '010': ['Marsabit', 'Moyale', 'Laisamis'],
  '011': ['Isiolo', 'Garbatulla', 'Merti'],
  '012': ['Meru', 'Maua', 'Nkubu', 'Timau'],
  '013': ['Chuka', 'Chogoria', 'Marimanti'],
  '014': ['Embu', 'Runyenjes', 'Siakago'],
  '015': ['Kitui', 'Mwingi', 'Mutomo'],
  '016': ['Machakos', 'Athi River', 'Mlolongo', 'Kangundo'],
  '017': ['Wote', 'Makindu', 'Kibwezi', 'Sultan Hamud'],
  '018': ['Ol Kalou', 'Engineer', 'Njabini'],
  '019': ['Nyeri', 'Karatina', 'Othaya', 'Mukurwe-ini'],
  '020': ['Kerugoya', 'Kutus', "Wang'uru", 'Sagana'],
  '021': ["Murang'a", 'Kenol', 'Kangari', 'Kandara'],
  '022': ['Kiambu', 'Thika', 'Ruiru', 'Kikuyu', 'Limuru', 'Juja'],
  '023': ['Lodwar', 'Kakuma', 'Lokichoggio'],
  '024': ['Kapenguria', 'Makutano', 'Chepareria'],
  '025': ['Maralal', 'Baragoi', 'Wamba'],
  '026': ['Kitale', 'Kiminini', 'Endebess'],
  '027': ['Eldoret', 'Burnt Forest', 'Turbo'],
  '028': ['Iten', 'Kapsowar', 'Chebiemit'],
  '029': ['Kapsabet', 'Nandi Hills', 'Mosoriot'],
  '030': ['Kabarnet', 'Eldama Ravine', 'Marigat'],
  '031': ['Nanyuki', 'Nyahururu', 'Rumuruti'],
  '032': ['Nakuru', 'Naivasha', 'Gilgil', 'Molo', 'Njoro'],
  '033': ['Narok', 'Kilgoris', "Ololulung'a"],
  '034': ['Kajiado', 'Ongata Rongai', 'Ngong', 'Kitengela', 'Namanga'],
  '035': ['Kericho', 'Litein', 'Londiani'],
  '036': ['Bomet', 'Sotik', 'Longisa'],
  '037': ['Kakamega', 'Mumias', 'Butere', 'Malava'],
  '038': ['Mbale', 'Luanda', 'Chavakali'],
  '039': ['Bungoma', 'Webuye', 'Kimilili', 'Chwele'],
  '040': ['Busia', 'Malaba', 'Nambale', 'Port Victoria'],
  '041': ['Siaya', 'Bondo', 'Ugunja', 'Yala'],
  '042': ['Kisumu', 'Ahero', 'Maseno', 'Muhoroni'],
  '043': ['Homa Bay', 'Oyugis', 'Mbita', 'Kendu Bay'],
  '044': ['Migori', 'Rongo', 'Awendo', 'Isebania'],
  '045': ['Kisii', 'Ogembo', 'Suneka', 'Keroka service area'],
  '046': ['Nyamira', 'Keroka', 'Nyansiongo'],
  '047': [
    'Nairobi CBD',
    'Westlands',
    'Eastleigh',
    'Embakasi',
    'Kasarani',
    "Lang'ata",
    'Karen',
    'South B',
    'South C',
  ],
};

function slug(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[^\w\s'-]/g, '')
    .trim()
    .toLowerCase()
    .replace(/['\s]+/g, '-');
}

export const towns: readonly Town[] = Object.entries(townsByCounty).flatMap(
  ([countyCode, names]) =>
    names.map((name) => ({
      id: `town-ke-${countyCode}-${slug(name)}`,
      name,
      countyId: `county-ke-${countyCode}`,
      kind: name.toLowerCase().includes('service area')
        ? ('service-centre' as const)
        : ('town' as const),
      active: true,
    })),
);

export function getTownsByCounty(countyId: string): readonly Town[] {
  return towns.filter((town) => town.countyId === countyId);
}
