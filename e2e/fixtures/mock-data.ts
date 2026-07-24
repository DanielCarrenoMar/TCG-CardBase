/**
 * Mock data for Playwright E2E tests.
 * Simulates TCGdex API responses for deterministic testing.
 */

// --- Helper to build a card resume (list item) ---
function makeCardResume(id: string, name: string, localId: string) {
  return {
    id,
    localId,
    name,
    image: `https://assets.tcgdex.net/es/mock/${id}`,
  };
}

// --- Page 0: 20 cards ---
export const MOCK_CARDS_PAGE_0 = Array.from({ length: 20 }, (_, i) => {
  const n = i + 1;
  return makeCardResume(
    `mock-${String(n).padStart(3, '0')}`,
    `MockCard ${String(n).padStart(2, '0')}`,
    String(n)
  );
});

// --- Page 1: 5 additional cards (no duplicates) ---
export const MOCK_CARDS_PAGE_1 = Array.from({ length: 5 }, (_, i) => {
  const n = i + 21;
  return makeCardResume(
    `mock-${String(n).padStart(3, '0')}`,
    `MockCard ${String(n).padStart(2, '0')}`,
    String(n)
  );
});

// --- Full card detail (shown in the DropdownCard modal) ---
// This mirrors the JSON returned by the TCGdex API for a single card.
// The SDK wraps this into its own Card object with getImageURL(), etc.
export const MOCK_CARD_DETAIL = {
  id: 'mock-001',
  localId: '1',
  name: 'MockCard 01',
  image: 'https://assets.tcgdex.net/es/mock/mock-001',
  hp: 120,
  types: ['Agua'],
  rarity: 'Rare',
  attacks: [
    { name: 'Hydro Pump', damage: '60', cost: ['Agua', 'Agua'] },
    { name: 'Water Gun', damage: '30', cost: ['Agua'] },
  ],
  weaknesses: [{ type: 'Rayo', value: '×2' }],
  description: 'A powerful water Pokémon mock card.',
};

// --- Search results for "Pikachu" ---
export const MOCK_PIKACHU_RESULTS = [
  makeCardResume('pika-001', 'Pikachu', '25'),
  makeCardResume('pika-002', 'Pikachu V', '58'),
  makeCardResume('pika-003', 'Pikachu VMAX', '59'),
];

// --- Filter by type "Agua" ---
export const MOCK_WATER_TYPE_RESULTS = [
  makeCardResume('water-001', 'Squirtle', '7'),
  makeCardResume('water-002', 'Wartortle', '8'),
  makeCardResume('water-003', 'Blastoise', '9'),
];

// --- Filter by set "swsh1" ---
export const MOCK_SET_RESULTS = [
  makeCardResume('swsh1-001', 'Grookey', '11'),
  makeCardResume('swsh1-002', 'Thwackey', '12'),
  makeCardResume('swsh1-003', 'Rillaboom', '13'),
];

// --- Filter by rarity "Rare" ---
export const MOCK_RARE_RESULTS = [
  makeCardResume('rare-001', 'Charizard', '4'),
  makeCardResume('rare-002', 'Venusaur', '15'),
  makeCardResume('rare-003', 'Blastoise Rare', '9'),
];

// --- Sets list ---
export const MOCK_SETS_LIST = [
  { id: 'swsh1', name: 'Sword & Shield' },
  { id: 'swsh2', name: 'Rebel Clash' },
  { id: 'swsh3', name: 'Darkness Ablaze' },
];

// --- Types list ---
export const MOCK_TYPES_LIST = [
  'guego', 'Agua', 'Planta', 'Rayo', 'Psíquico',
  'Lucha', 'incolora', 'metalica', 'Metálica', 'Oscura', 'Dragón',
];

// --- Rarities list ---
export const MOCK_RARITIES_LIST = [
  'Common', 'Uncommon', 'Rare', 'Rare Holo', 'Rare Holo V',
];

// --- Set detail (returned by /v2/es/sets/<id>) ---
// The SDK wraps each card object and adds getCard() method automatically.
export const MOCK_SET_DETAIL = {
  id: 'swsh1',
  name: 'Sword & Shield',
  cards: MOCK_SET_RESULTS.map((c) => ({
    id: c.id,
    localId: c.localId,
    name: c.name,
    image: c.image,
  })),
};
