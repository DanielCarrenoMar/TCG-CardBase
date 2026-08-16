/**
 * E2E Test — Caso de Prueba 3: Navegación y visualización de cartas en el buscador.
 *
 * Uses Playwright with mocked TCGdex API responses for deterministic execution.
 * Runs on both desktop (1280×720) and mobile (375×667) viewports using grep tags.
 */
import { test, expect } from '@playwright/test';
import { setupMockRoutes } from './fixtures/setup';
import {
  MOCK_CARDS_PAGE_0,
  MOCK_CARDS_PAGE_1,
  MOCK_PIKACHU_RESULTS,
  MOCK_WATER_TYPE_RESULTS,
  MOCK_RARE_RESULTS,
  MOCK_CARD_DETAIL,
} from './fixtures/mock-data';

// ---------------------------------------------------------------------------
// Shared setup: mock all API routes before each test
// ---------------------------------------------------------------------------
test.beforeEach(async ({ page }) => {
  await setupMockRoutes(page);
});

// ===========================================================================
// DESKTOP VIEWPORT TESTS
// ===========================================================================
test.describe('Desktop — Navegación y visualización de cartas @desktop', () => {
  test.use({ viewport: { width: 1280, height: 720 } });

  test('navega a /cartas y el indicador de carga desaparece', async ({ page }) => {
    await page.goto('/cartas');

    // The loading spinner should eventually disappear
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });
  });

  test('la grilla muestra al menos 1 carta con imagen, nombre e ID', async ({ page }) => {
    await page.goto('/cartas');
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // At least one card should be visible
    const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
    await expect(cards.first()).toBeVisible();
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(1);

    // First card should contain image, name, and ID
    const firstCard = cards.first();
    await expect(firstCard.locator('img')).toBeVisible();
    await expect(firstCard.locator('.font-semibold')).toContainText(MOCK_CARDS_PAGE_0[0].name);
    await expect(firstCard.locator('.text-xs')).toContainText(`ID: ${MOCK_CARDS_PAGE_0[0].id}`);
  });

  test('búsqueda por "Pikachu" filtra los resultados', async ({ page }) => {
    await page.goto('/cartas');
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // Type in the search bar
    const searchInput = page.getByPlaceholder('Buscar...');
    await searchInput.fill('Pikachu');

    // Wait for the grid to update with filtered results
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // All visible cards should be Pikachu variants
    const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
    await expect(cards).toHaveCount(MOCK_PIKACHU_RESULTS.length);

    for (const expected of MOCK_PIKACHU_RESULTS) {
      await expect(page.locator(`[aria-label="Ver detalles de la carta ${expected.name}"]`)).toBeVisible();
    }
  });

  test('búsqueda avanzada — filtro por tipo "Agua"', async ({ page }) => {
    await page.goto('/cartas');
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // Open advanced search
    await page.getByRole('button', { name: /Busqueda Avanzada/i }).click();

    // Select type "Agua"
    const typeSelect = page.locator('label').filter({ hasText: 'Tipo' }).locator('select');
    await typeSelect.selectOption('Agua');

    // Click search
    await page.locator('#advanced-search-dropdown').getByRole('button', { name: 'Buscar' }).click();

    // Wait for results
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // Validate filtered cards
    const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
    await expect(cards).toHaveCount(MOCK_WATER_TYPE_RESULTS.length);
  });

  test('búsqueda avanzada — filtro por set "swsh1"', async ({ page }) => {
    await page.goto('/cartas');
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // Open advanced search
    await page.getByRole('button', { name: /Busqueda Avanzada/i }).click();

    // Wait for the sets dropdown to be populated
    const setSelect = page.locator('label').filter({ hasText: 'Set' }).locator('select');
    await expect(setSelect.locator('option')).not.toHaveCount(1); // More than just "Todos"

    // Select set "swsh1"
    await setSelect.selectOption('swsh1');

    // Click search
    await page.locator('#advanced-search-dropdown').getByRole('button', { name: 'Buscar' }).click();

    // Wait for results
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // Validate filtered cards
    const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(1);
  });

  test('búsqueda avanzada — filtro por rareza "Rare"', async ({ page }) => {
    await page.goto('/cartas');
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // Open advanced search
    await page.getByRole('button', { name: /Busqueda Avanzada/i }).click();

    // Wait for rarities dropdown
    const raritySelect = page.locator('label').filter({ hasText: 'Rareza' }).locator('select');
    await expect(raritySelect.locator('option')).not.toHaveCount(1);

    // Select "Rare"
    await raritySelect.selectOption('Rare');

    // Click search
    await page.locator('#advanced-search-dropdown').getByRole('button', { name: 'Buscar' }).click();

    // Wait for results
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
    await expect(cards).toHaveCount(MOCK_RARE_RESULTS.length);
  });

  test('ordenar por nombre alterna entre ascendente y descendente', async ({ page }) => {
    await page.goto('/cartas');
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // Click "Nombre" sort button
    const nameButton = page.getByRole('button', { name: /Nombre/i });
    await nameButton.click();

    // Capture the order of cards after first click (ascending)
    const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
    await expect(cards.first()).toBeVisible();

    const firstCardAsc = await cards.first().locator('.font-semibold').textContent();
    const lastCardAsc = await cards.last().locator('.font-semibold').textContent();

    // Click again to reverse (descending)
    await nameButton.click();
    await expect(cards.first()).toBeVisible();

    const firstCardDesc = await cards.first().locator('.font-semibold').textContent();
    const lastCardDesc = await cards.last().locator('.font-semibold').textContent();

    // The order should be reversed
    expect(firstCardAsc).toBe(lastCardDesc);
    expect(lastCardAsc).toBe(firstCardDesc);
  });

  test('click en carta abre modal con metadatos completos', async ({ page }) => {
    await page.goto('/cartas');
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // Click the first card
    const firstCard = page.locator('[aria-label^="Ver detalles de la carta"]').first();
    await firstCard.click();

    // Modal should appear
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible({ timeout: 5_000 });

    // Wait for card detail to load (loading text disappears)
    await expect(modal.getByText('Cargando carta...')).toBeHidden({ timeout: 5_000 });

    // Assert metadata: image (assert alt is correct to verify name + visual image, targeting visible one)
    const modalImage = modal.locator('img').filter({ visible: true }).first();
    await expect(modalImage).toBeVisible();
    await expect(modalImage).toHaveAttribute('alt', MOCK_CARD_DETAIL.name);

    // Assert metadata: HP
    await expect(modal.getByText(String(MOCK_CARD_DETAIL.hp)).filter({ visible: true }).first()).toBeVisible();

    // Assert metadata: type
    await expect(modal.getByText('Agua').filter({ visible: true }).first()).toBeVisible();

    // Assert metadata: rarity
    await expect(modal.getByText(MOCK_CARD_DETAIL.rarity).filter({ visible: true }).first()).toBeVisible();

    // Assert metadata: attacks
    for (const atk of MOCK_CARD_DETAIL.attacks) {
      await expect(modal.getByText(atk.name).filter({ visible: true }).first()).toBeVisible();
    }

    // Assert metadata: weaknesses
    for (const w of MOCK_CARD_DETAIL.weaknesses) {
      await expect(modal.getByText(w.value).filter({ visible: true }).first()).toBeVisible();
    }

    // Assert "Más Información" button/link
    await expect(modal.getByText('Más Información').filter({ visible: true }).first()).toBeVisible();
  });

  test('cerrar modal con botón X', async ({ page }) => {
    await page.goto('/cartas');
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // Open modal
    await page.locator('[aria-label^="Ver detalles de la carta"]').first().click();
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible({ timeout: 5_000 });
    await expect(modal.getByText('Cargando carta...')).toBeHidden({ timeout: 5_000 });

    // Close with X button
    await page.getByRole('button', { name: 'Cerrar' }).click();

    // Modal should be gone
    await expect(modal).toBeHidden();

    // Grid should still be visible
    const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
    await expect(cards.first()).toBeVisible();
  });

  test('cerrar modal con click en backdrop', async ({ page }) => {
    await page.goto('/cartas');
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // Open modal
    await page.locator('[aria-label^="Ver detalles de la carta"]').first().click();
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible({ timeout: 5_000 });
    await expect(modal.getByText('Cargando carta...')).toBeHidden({ timeout: 5_000 });

    // Click on backdrop (top-left corner of the overlay)
    await modal.click({ position: { x: 5, y: 5 } });

    // Modal should be gone
    await expect(modal).toBeHidden();

    // Grid should still be visible
    await expect(page.locator('[aria-label^="Ver detalles de la carta"]').first()).toBeVisible();
  });

  test('"Cargar más" agrega cartas sin duplicados', async ({ page }) => {
    await page.goto('/cartas');
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // Count initial cards
    const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
    const initialCount = await cards.count();
    expect(initialCount).toBe(MOCK_CARDS_PAGE_0.length);

    // Click "Cargar más"
    const loadMoreBtn = page.getByRole('button', { name: /Cargar más/i });
    await expect(loadMoreBtn).toBeVisible();
    await loadMoreBtn.click();

    // Wait for new cards to appear
    await expect(page.getByText('Cargando más cartas...')).toBeHidden({ timeout: 10_000 });

    // Total should be page0 + page1
    const newCount = await cards.count();
    expect(newCount).toBe(MOCK_CARDS_PAGE_0.length + MOCK_CARDS_PAGE_1.length);

    // Verify no duplicates by collecting all IDs
    const allIds: string[] = [];
    for (let i = 0; i < newCount; i++) {
      const idText = await cards.nth(i).locator('.text-xs').textContent();
      allIds.push(idText?.replace('ID: ', '') ?? '');
    }
    const uniqueIds = new Set(allIds);
    expect(uniqueIds.size).toBe(allIds.length);
  });
});

// ===========================================================================
// MOBILE VIEWPORT TESTS
// ===========================================================================
test.describe('Mobile — Validación visual y funcional @mobile', () => {
  test.use({ viewport: { width: 375, height: 667 } });

  test('grilla se renderiza en disposición vertical con cartas legibles', async ({ page }) => {
    await page.goto('/cartas');
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
    await expect(cards.first()).toBeVisible();
    const count = await cards.count();
    expect(count).toBeGreaterThanOrEqual(1);

    // The first card should be fully within the viewport width
    const firstCard = cards.first();
    const box = await firstCard.boundingBox();
    expect(box).not.toBeNull();
    expect(box!.width).toBeLessThanOrEqual(375);

    // Verify card content is legible
    await expect(firstCard.locator('img')).toBeVisible();
    await expect(firstCard.locator('.font-semibold')).toBeVisible();
    await expect(firstCard.locator('.text-xs')).toBeVisible();
  });

  test('modal se abre y muestra metadatos en mobile', async ({ page }) => {
    await page.goto('/cartas');
    await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });

    // Open modal
    await page.locator('[aria-label^="Ver detalles de la carta"]').first().click();
    const modal = page.locator('[role="dialog"]');
    await expect(modal).toBeVisible({ timeout: 5_000 });
    await expect(modal.getByText('Cargando carta...')).toBeHidden({ timeout: 5_000 });

    // Modal should contain key metadata (mobile layout uses a stacked view)
    const modalImage = modal.locator('img').filter({ visible: true }).first();
    await expect(modalImage).toBeVisible();
    await expect(modalImage).toHaveAttribute('alt', MOCK_CARD_DETAIL.name);

    await expect(modal.getByText(String(MOCK_CARD_DETAIL.hp)).filter({ visible: true }).first()).toBeVisible();
    await expect(modal.getByText(MOCK_CARD_DETAIL.rarity).filter({ visible: true }).first()).toBeVisible();

    // Attacks visible
    for (const atk of MOCK_CARD_DETAIL.attacks) {
      await expect(modal.getByText(atk.name).filter({ visible: true }).first()).toBeVisible();
    }

    // "Más Información" button visible
    await expect(modal.getByText('Más Información').filter({ visible: true }).first()).toBeVisible();

    // Close and verify grid returns
    await page.getByRole('button', { name: 'Cerrar' }).click();
    await expect(modal).toBeHidden();
    await expect(page.locator('[aria-label^="Ver detalles de la carta"]').first()).toBeVisible();
  });
});
