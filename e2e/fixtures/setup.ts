/**
 * Route interception setup for Playwright E2E tests.
 * Mocks all TCGdex API calls so tests are fully deterministic.
 */
import type { Page } from '@playwright/test';
import {
  MOCK_CARDS_PAGE_0,
  MOCK_CARDS_PAGE_1,
  MOCK_CARD_DETAIL,
  MOCK_PIKACHU_RESULTS,
  MOCK_WATER_TYPE_RESULTS,
  MOCK_RARE_RESULTS,
  MOCK_SETS_LIST,
  MOCK_TYPES_LIST,
  MOCK_RARITIES_LIST,
  MOCK_SET_DETAIL,
} from './mock-data';

export async function setupMockRoutes(page: Page) {
  // --- Intercept card list queries ---
  await page.route('**/v2/es/cards?*', async (route) => {
    const url = new URL(route.request().url());
    const params = url.searchParams;

    // Search by name (contains)
    const nameFilter = params.get('name') ?? params.get('contains[name]');
    if (nameFilter && nameFilter.toLowerCase().includes('pikachu')) {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(MOCK_PIKACHU_RESULTS) });
    }

    // Filter by type
    const typeFilter = params.get('types') ?? params.get('contains[types]');
    if (typeFilter && typeFilter.toLowerCase().includes('agua')) {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(MOCK_WATER_TYPE_RESULTS) });
    }

    // Filter by rarity
    const rarityFilter = params.get('rarity') ?? params.get('contains[rarity]');
    if (rarityFilter && rarityFilter.toLowerCase().includes('rare')) {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(MOCK_RARE_RESULTS) });
    }

    // Pagination (TCGdex SDK generates "pagination:page")
    const pageParam = params.get('pagination:page') ?? params.get('pagination[page]') ?? params.get('page') ?? '0';
    const pageNum = parseInt(pageParam, 10);

    if (pageNum >= 1) {
      return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(MOCK_CARDS_PAGE_1) });
    }

    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(MOCK_CARDS_PAGE_0) });
  });

  // --- Intercept individual card detail ---
  await page.route('**/v2/es/cards/*', async (route) => {
    const url = route.request().url();
    // Skip if this is actually the list endpoint (has query params)
    if (url.includes('?')) {
      return route.continue();
    }

    const id = url.split('/').pop() || '';
    
    // Find matching mock card name
    const mockCard = MOCK_CARDS_PAGE_0.find(c => c.id === id)
      || MOCK_CARDS_PAGE_1.find(c => c.id === id)
      || MOCK_PIKACHU_RESULTS.find(c => c.id === id)
      || MOCK_WATER_TYPE_RESULTS.find(c => c.id === id)
      || MOCK_RARE_RESULTS.find(c => c.id === id)
      || (id === MOCK_CARD_DETAIL.id ? MOCK_CARD_DETAIL : null);

    const name = mockCard ? mockCard.name : 'MockCard';
    const hp = 120;
    const types = id.startsWith('water') || id === 'mock-001' ? ['Agua'] : ['Planta'];
    const rarity = id.startsWith('rare') || id === 'mock-001' ? 'Rare' : 'Common';

    return route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({
        id,
        name,
        localId: mockCard ? (mockCard as any).localId || '1' : '1',
        image: `https://assets.tcgdex.net/es/mock/${id}`,
        hp,
        types,
        rarity,
        attacks: [
          { name: 'Hydro Pump', damage: '60', cost: ['Agua', 'Agua'] },
          { name: 'Water Gun', damage: '30', cost: ['Agua'] },
        ],
        weaknesses: [{ type: 'Rayo', value: '×2' }],
        description: 'A powerful water Pokémon mock card.',
      })
    });
  });

  // --- Intercept sets list ---
  await page.route('**/v2/es/sets', async (route) => {
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(MOCK_SETS_LIST) });
  });

  // --- Intercept set detail ---
  await page.route('**/v2/es/sets/*', async (route) => {
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(MOCK_SET_DETAIL) });
  });

  // --- Intercept types list ---
  await page.route('**/v2/es/types', async (route) => {
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(MOCK_TYPES_LIST) });
  });

  // --- Intercept rarities list ---
  await page.route('**/v2/es/rarities', async (route) => {
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(MOCK_RARITIES_LIST) });
  });

  // --- Intercept energy types ---
  await page.route('**/v2/es/energyTypes', async (route) => {
    return route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify(['Agua', 'Fuego']) });
  });

  // --- Intercept card image requests to avoid network errors ---
  await page.route('**/assets.tcgdex.net/**', async (route) => {
    return route.fulfill({
      status: 200,
      contentType: 'image/webp',
      body: Buffer.from('RIFF\x00\x00\x00\x00WEBP', 'binary'),
    });
  });
}
