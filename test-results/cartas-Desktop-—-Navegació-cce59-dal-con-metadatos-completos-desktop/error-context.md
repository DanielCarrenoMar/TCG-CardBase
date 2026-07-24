# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cartas.spec.ts >> Desktop — Navegación y visualización de cartas @desktop >> click en carta abre modal con metadatos completos
- Location: e2e\cartas.spec.ts:174:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('[role="dialog"]').locator('img').first()
Expected: visible
Received: hidden
Timeout:  5000ms

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('[role="dialog"]').locator('img').first()
    14 × locator resolved to <img alt="MockCard 01" src="https://assets.tcgdex.net/es/mock/mock-001/high.webp" class="w-48 md:w-60 rounded-xl shadow-lg border border-gray-300 bg-white mb-4"/>
       - unexpected value "hidden"

```

```yaml
- link "TCG Logo":
  - /url: /
  - img "TCG Logo"
- link "Inicio":
  - /url: /
- link "Cartas":
  - /url: /cartas
- link "Como Jugar":
  - /url: /como_jugar
- link "Series":
  - /url: /series
- link "Videojuegos":
  - /url: /videojuegos
- link "ODS":
  - /url: /ods
- link "Nosotros":
  - /url: /nosotros
- button "Es":
  - text: Es
  - img
- heading "Buscar por nombre" [level=2]
- img
- textbox "Buscar..."
- button "Busqueda Avanzada":
  - heading "Busqueda Avanzada" [level=3]
  - img
- main:
  - heading "Ordenar por" [level=3]
  - button "Id ↑"
  - button "Nombre"
  - img "MockCard 01"
  - text: "MockCard 01 ID: mock-001"
  - img "MockCard 02"
  - text: "MockCard 02 ID: mock-002"
  - img "MockCard 03"
  - text: "MockCard 03 ID: mock-003"
  - img "MockCard 04"
  - text: "MockCard 04 ID: mock-004"
  - img "MockCard 05"
  - text: "MockCard 05 ID: mock-005"
  - img "MockCard 06"
  - text: "MockCard 06 ID: mock-006"
  - img "MockCard 07"
  - text: "MockCard 07 ID: mock-007"
  - img "MockCard 08"
  - text: "MockCard 08 ID: mock-008"
  - img "MockCard 09"
  - text: "MockCard 09 ID: mock-009"
  - img "MockCard 10"
  - text: "MockCard 10 ID: mock-010"
  - img "MockCard 11"
  - text: "MockCard 11 ID: mock-011"
  - img "MockCard 12"
  - text: "MockCard 12 ID: mock-012"
  - img "MockCard 13"
  - text: "MockCard 13 ID: mock-013"
  - img "MockCard 14"
  - text: "MockCard 14 ID: mock-014"
  - img "MockCard 15"
  - text: "MockCard 15 ID: mock-015"
  - img "MockCard 16"
  - text: "MockCard 16 ID: mock-016"
  - img "MockCard 17"
  - text: "MockCard 17 ID: mock-017"
  - img "MockCard 18"
  - text: "MockCard 18 ID: mock-018"
  - img "MockCard 19"
  - text: "MockCard 19 ID: mock-019"
  - img "MockCard 20"
  - text: "MockCard 20 ID: mock-020"
  - button "Cargar más"
- dialog:
  - button "Cerrar": X
  - img "MockCard 01"
  - link "Más Información":
    - /url: /cartas/info-carta
  - text: "Nombre de la carta PS 120 Tipo: Agua"
  - img "Tipo Agua"
  - text: "Rareza: Rare Ataques: • Hydro Pump (60) ⚔️ • Water Gun (30) ⚔️ Debilidades: • Rayo ×2"
  - img "Tipo Rayo"
  - text: "Descripción: A powerful water Pokémon mock card."
- contentinfo:
  - heading "TCG Pokemon" [level=2]
  - paragraph: 2025 TCG Pokemon web. Desarrollado por Hanner Hernández, Alejando Vielma, Alejandro Rosas y Daniel Carreño
  - paragraph: Pokemon y todas las marcas relacionadas son propiedad de Nintendo, Game Freak y Creatures Inc
```

# Test source

```ts
  91  | 
  92  |     // Validate filtered cards
  93  |     const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
  94  |     await expect(cards).toHaveCount(MOCK_WATER_TYPE_RESULTS.length);
  95  |   });
  96  | 
  97  |   test('búsqueda avanzada — filtro por set "swsh1"', async ({ page }) => {
  98  |     await page.goto('/cartas');
  99  |     await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });
  100 | 
  101 |     // Open advanced search
  102 |     await page.getByRole('button', { name: /Busqueda Avanzada/i }).click();
  103 | 
  104 |     // Wait for the sets dropdown to be populated
  105 |     const setSelect = page.locator('label').filter({ hasText: 'Set' }).locator('select');
  106 |     await expect(setSelect.locator('option')).not.toHaveCount(1); // More than just "Todos"
  107 | 
  108 |     // Select set "swsh1"
  109 |     await setSelect.selectOption('swsh1');
  110 | 
  111 |     // Click search
  112 |     await page.locator('#advanced-search-dropdown').getByRole('button', { name: 'Buscar' }).click();
  113 | 
  114 |     // Wait for results
  115 |     await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });
  116 | 
  117 |     // Validate filtered cards
  118 |     const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
  119 |     const count = await cards.count();
  120 |     expect(count).toBeGreaterThanOrEqual(1);
  121 |   });
  122 | 
  123 |   test('búsqueda avanzada — filtro por rareza "Rare"', async ({ page }) => {
  124 |     await page.goto('/cartas');
  125 |     await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });
  126 | 
  127 |     // Open advanced search
  128 |     await page.getByRole('button', { name: /Busqueda Avanzada/i }).click();
  129 | 
  130 |     // Wait for rarities dropdown
  131 |     const raritySelect = page.locator('label').filter({ hasText: 'Rareza' }).locator('select');
  132 |     await expect(raritySelect.locator('option')).not.toHaveCount(1);
  133 | 
  134 |     // Select "Rare"
  135 |     await raritySelect.selectOption('Rare');
  136 | 
  137 |     // Click search
  138 |     await page.locator('#advanced-search-dropdown').getByRole('button', { name: 'Buscar' }).click();
  139 | 
  140 |     // Wait for results
  141 |     await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });
  142 | 
  143 |     const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
  144 |     await expect(cards).toHaveCount(MOCK_RARE_RESULTS.length);
  145 |   });
  146 | 
  147 |   test('ordenar por nombre alterna entre ascendente y descendente', async ({ page }) => {
  148 |     await page.goto('/cartas');
  149 |     await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });
  150 | 
  151 |     // Click "Nombre" sort button
  152 |     const nameButton = page.getByRole('button', { name: /Nombre/i });
  153 |     await nameButton.click();
  154 | 
  155 |     // Capture the order of cards after first click (ascending)
  156 |     const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
  157 |     await expect(cards.first()).toBeVisible();
  158 | 
  159 |     const firstCardAsc = await cards.first().locator('.font-semibold').textContent();
  160 |     const lastCardAsc = await cards.last().locator('.font-semibold').textContent();
  161 | 
  162 |     // Click again to reverse (descending)
  163 |     await nameButton.click();
  164 |     await expect(cards.first()).toBeVisible();
  165 | 
  166 |     const firstCardDesc = await cards.first().locator('.font-semibold').textContent();
  167 |     const lastCardDesc = await cards.last().locator('.font-semibold').textContent();
  168 | 
  169 |     // The order should be reversed
  170 |     expect(firstCardAsc).toBe(lastCardDesc);
  171 |     expect(lastCardAsc).toBe(firstCardDesc);
  172 |   });
  173 | 
  174 |   test('click en carta abre modal con metadatos completos', async ({ page }) => {
  175 |     await page.goto('/cartas');
  176 |     await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });
  177 | 
  178 |     // Click the first card
  179 |     const firstCard = page.locator('[aria-label^="Ver detalles de la carta"]').first();
  180 |     await firstCard.click();
  181 | 
  182 |     // Modal should appear
  183 |     const modal = page.locator('[role="dialog"]');
  184 |     await expect(modal).toBeVisible({ timeout: 5_000 });
  185 | 
  186 |     // Wait for card detail to load (loading text disappears)
  187 |     await expect(modal.getByText('Cargando carta...')).toBeHidden({ timeout: 5_000 });
  188 | 
  189 |     // Assert metadata: image (assert alt is correct to verify name + visual image)
  190 |     const modalImage = modal.locator('img').first();
> 191 |     await expect(modalImage).toBeVisible();
      |                              ^ Error: expect(locator).toBeVisible() failed
  192 |     await expect(modalImage).toHaveAttribute('alt', MOCK_CARD_DETAIL.name);
  193 | 
  194 |     // Assert metadata: HP
  195 |     await expect(modal.getByText(String(MOCK_CARD_DETAIL.hp))).toBeVisible();
  196 | 
  197 |     // Assert metadata: type
  198 |     await expect(modal.getByText('Agua')).toBeVisible();
  199 | 
  200 |     // Assert metadata: rarity
  201 |     await expect(modal.getByText(MOCK_CARD_DETAIL.rarity)).toBeVisible();
  202 | 
  203 |     // Assert metadata: attacks
  204 |     for (const atk of MOCK_CARD_DETAIL.attacks) {
  205 |       await expect(modal.getByText(atk.name)).toBeVisible();
  206 |     }
  207 | 
  208 |     // Assert metadata: weaknesses
  209 |     for (const w of MOCK_CARD_DETAIL.weaknesses) {
  210 |       await expect(modal.getByText(w.value)).toBeVisible();
  211 |     }
  212 | 
  213 |     // Assert "Más Información" button/link
  214 |     await expect(modal.getByText('Más Información')).toBeVisible();
  215 |   });
  216 | 
  217 |   test('cerrar modal con botón X', async ({ page }) => {
  218 |     await page.goto('/cartas');
  219 |     await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });
  220 | 
  221 |     // Open modal
  222 |     await page.locator('[aria-label^="Ver detalles de la carta"]').first().click();
  223 |     const modal = page.locator('[role="dialog"]');
  224 |     await expect(modal).toBeVisible({ timeout: 5_000 });
  225 |     await expect(modal.getByText('Cargando carta...')).toBeHidden({ timeout: 5_000 });
  226 | 
  227 |     // Close with X button
  228 |     await page.getByRole('button', { name: 'Cerrar' }).click();
  229 | 
  230 |     // Modal should be gone
  231 |     await expect(modal).toBeHidden();
  232 | 
  233 |     // Grid should still be visible
  234 |     const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
  235 |     await expect(cards.first()).toBeVisible();
  236 |   });
  237 | 
  238 |   test('cerrar modal con click en backdrop', async ({ page }) => {
  239 |     await page.goto('/cartas');
  240 |     await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });
  241 | 
  242 |     // Open modal
  243 |     await page.locator('[aria-label^="Ver detalles de la carta"]').first().click();
  244 |     const modal = page.locator('[role="dialog"]');
  245 |     await expect(modal).toBeVisible({ timeout: 5_000 });
  246 |     await expect(modal.getByText('Cargando carta...')).toBeHidden({ timeout: 5_000 });
  247 | 
  248 |     // Click on backdrop (top-left corner of the overlay)
  249 |     await modal.click({ position: { x: 5, y: 5 } });
  250 | 
  251 |     // Modal should be gone
  252 |     await expect(modal).toBeHidden();
  253 | 
  254 |     // Grid should still be visible
  255 |     await expect(page.locator('[aria-label^="Ver detalles de la carta"]').first()).toBeVisible();
  256 |   });
  257 | 
  258 |   test('"Cargar más" agrega cartas sin duplicados', async ({ page }) => {
  259 |     await page.goto('/cartas');
  260 |     await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });
  261 | 
  262 |     // Count initial cards
  263 |     const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
  264 |     const initialCount = await cards.count();
  265 |     expect(initialCount).toBe(MOCK_CARDS_PAGE_0.length);
  266 | 
  267 |     // Click "Cargar más"
  268 |     const loadMoreBtn = page.getByRole('button', { name: /Cargar más/i });
  269 |     await expect(loadMoreBtn).toBeVisible();
  270 |     await loadMoreBtn.click();
  271 | 
  272 |     // Wait for new cards to appear
  273 |     await expect(page.getByText('Cargando más cartas...')).toBeHidden({ timeout: 10_000 });
  274 | 
  275 |     // Total should be page0 + page1
  276 |     const newCount = await cards.count();
  277 |     expect(newCount).toBe(MOCK_CARDS_PAGE_0.length + MOCK_CARDS_PAGE_1.length);
  278 | 
  279 |     // Verify no duplicates by collecting all IDs
  280 |     const allIds: string[] = [];
  281 |     for (let i = 0; i < newCount; i++) {
  282 |       const idText = await cards.nth(i).locator('.text-xs').textContent();
  283 |       allIds.push(idText?.replace('ID: ', '') ?? '');
  284 |     }
  285 |     const uniqueIds = new Set(allIds);
  286 |     expect(uniqueIds.size).toBe(allIds.length);
  287 |   });
  288 | });
  289 | 
  290 | // ===========================================================================
  291 | // MOBILE VIEWPORT TESTS
```