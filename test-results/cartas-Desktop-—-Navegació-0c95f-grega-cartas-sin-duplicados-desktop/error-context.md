# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cartas.spec.ts >> Desktop — Navegación y visualización de cartas @desktop >> "Cargar más" agrega cartas sin duplicados
- Location: e2e\cartas.spec.ts:258:3

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 25
Received: 20
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - link "TCG Logo" [ref=e5] [cursor=pointer]:
      - /url: /
      - img "TCG Logo" [ref=e6]
    - generic [ref=e7]:
      - link "Inicio" [ref=e8] [cursor=pointer]:
        - /url: /
      - link "Cartas" [ref=e9] [cursor=pointer]:
        - /url: /cartas
      - link "Como Jugar" [ref=e10] [cursor=pointer]:
        - /url: /como_jugar
      - link "Series" [ref=e11] [cursor=pointer]:
        - /url: /series
      - link "Videojuegos" [ref=e12] [cursor=pointer]:
        - /url: /videojuegos
      - link "ODS" [ref=e13] [cursor=pointer]:
        - /url: /ods
      - link "Nosotros" [ref=e14] [cursor=pointer]:
        - /url: /nosotros
      - button "Es" [ref=e16] [cursor=pointer]:
        - text: Es
        - img [ref=e17]
  - generic [ref=e19]:
    - generic [ref=e20]:
      - generic [ref=e21]:
        - heading "Buscar por nombre" [level=2] [ref=e22]
        - generic [ref=e23]:
          - img [ref=e24]
          - textbox "Buscar..." [ref=e27]
      - button "Busqueda Avanzada" [ref=e29] [cursor=pointer]:
        - generic [ref=e30]:
          - heading "Busqueda Avanzada" [level=3] [ref=e31]
          - img [ref=e32]
    - main [ref=e34]:
      - generic [ref=e36]:
        - generic [ref=e37]:
          - heading "Ordenar por" [level=3] [ref=e38]
          - generic [ref=e39]:
            - button "Id ↑" [ref=e40] [cursor=pointer]
            - button "Nombre" [ref=e41] [cursor=pointer]
        - generic [ref=e42]:
          - generic "Ver detalles de la carta MockCard 01" [ref=e43] [cursor=pointer]:
            - img "MockCard 01" [ref=e44]
            - generic [ref=e45]:
              - generic [ref=e46]: MockCard 01
              - generic [ref=e47]: "ID: mock-001"
          - generic "Ver detalles de la carta MockCard 02" [ref=e48] [cursor=pointer]:
            - img "MockCard 02" [ref=e49]
            - generic [ref=e50]:
              - generic [ref=e51]: MockCard 02
              - generic [ref=e52]: "ID: mock-002"
          - generic "Ver detalles de la carta MockCard 03" [ref=e53] [cursor=pointer]:
            - img "MockCard 03" [ref=e54]
            - generic [ref=e55]:
              - generic [ref=e56]: MockCard 03
              - generic [ref=e57]: "ID: mock-003"
          - generic "Ver detalles de la carta MockCard 04" [ref=e58] [cursor=pointer]:
            - img "MockCard 04" [ref=e59]
            - generic [ref=e60]:
              - generic [ref=e61]: MockCard 04
              - generic [ref=e62]: "ID: mock-004"
          - generic "Ver detalles de la carta MockCard 05" [ref=e63] [cursor=pointer]:
            - img "MockCard 05" [ref=e64]
            - generic [ref=e65]:
              - generic [ref=e66]: MockCard 05
              - generic [ref=e67]: "ID: mock-005"
          - generic "Ver detalles de la carta MockCard 06" [ref=e68] [cursor=pointer]:
            - img "MockCard 06" [ref=e69]
            - generic [ref=e70]:
              - generic [ref=e71]: MockCard 06
              - generic [ref=e72]: "ID: mock-006"
          - generic "Ver detalles de la carta MockCard 07" [ref=e73] [cursor=pointer]:
            - img "MockCard 07" [ref=e74]
            - generic [ref=e75]:
              - generic [ref=e76]: MockCard 07
              - generic [ref=e77]: "ID: mock-007"
          - generic "Ver detalles de la carta MockCard 08" [ref=e78] [cursor=pointer]:
            - img "MockCard 08" [ref=e79]
            - generic [ref=e80]:
              - generic [ref=e81]: MockCard 08
              - generic [ref=e82]: "ID: mock-008"
          - generic "Ver detalles de la carta MockCard 09" [ref=e83] [cursor=pointer]:
            - img "MockCard 09" [ref=e84]
            - generic [ref=e85]:
              - generic [ref=e86]: MockCard 09
              - generic [ref=e87]: "ID: mock-009"
          - generic "Ver detalles de la carta MockCard 10" [ref=e88] [cursor=pointer]:
            - img "MockCard 10" [ref=e89]
            - generic [ref=e90]:
              - generic [ref=e91]: MockCard 10
              - generic [ref=e92]: "ID: mock-010"
          - generic "Ver detalles de la carta MockCard 11" [ref=e93] [cursor=pointer]:
            - img "MockCard 11" [ref=e94]
            - generic [ref=e95]:
              - generic [ref=e96]: MockCard 11
              - generic [ref=e97]: "ID: mock-011"
          - generic "Ver detalles de la carta MockCard 12" [ref=e98] [cursor=pointer]:
            - img "MockCard 12" [ref=e99]
            - generic [ref=e100]:
              - generic [ref=e101]: MockCard 12
              - generic [ref=e102]: "ID: mock-012"
          - generic "Ver detalles de la carta MockCard 13" [ref=e103] [cursor=pointer]:
            - img "MockCard 13" [ref=e104]
            - generic [ref=e105]:
              - generic [ref=e106]: MockCard 13
              - generic [ref=e107]: "ID: mock-013"
          - generic "Ver detalles de la carta MockCard 14" [ref=e108] [cursor=pointer]:
            - img "MockCard 14" [ref=e109]
            - generic [ref=e110]:
              - generic [ref=e111]: MockCard 14
              - generic [ref=e112]: "ID: mock-014"
          - generic "Ver detalles de la carta MockCard 15" [ref=e113] [cursor=pointer]:
            - img "MockCard 15" [ref=e114]
            - generic [ref=e115]:
              - generic [ref=e116]: MockCard 15
              - generic [ref=e117]: "ID: mock-015"
          - generic "Ver detalles de la carta MockCard 16" [ref=e118] [cursor=pointer]:
            - img "MockCard 16" [ref=e119]
            - generic [ref=e120]:
              - generic [ref=e121]: MockCard 16
              - generic [ref=e122]: "ID: mock-016"
          - generic "Ver detalles de la carta MockCard 17" [ref=e123] [cursor=pointer]:
            - img "MockCard 17" [ref=e124]
            - generic [ref=e125]:
              - generic [ref=e126]: MockCard 17
              - generic [ref=e127]: "ID: mock-017"
          - generic "Ver detalles de la carta MockCard 18" [ref=e128] [cursor=pointer]:
            - img "MockCard 18" [ref=e129]
            - generic [ref=e130]:
              - generic [ref=e131]: MockCard 18
              - generic [ref=e132]: "ID: mock-018"
          - generic "Ver detalles de la carta MockCard 19" [ref=e133] [cursor=pointer]:
            - img "MockCard 19" [ref=e134]
            - generic [ref=e135]:
              - generic [ref=e136]: MockCard 19
              - generic [ref=e137]: "ID: mock-019"
          - generic "Ver detalles de la carta MockCard 20" [ref=e138] [cursor=pointer]:
            - img "MockCard 20" [ref=e139]
            - generic [ref=e140]:
              - generic [ref=e141]: MockCard 20
              - generic [ref=e142]: "ID: mock-020"
        - button "Cargar más" [ref=e144] [cursor=pointer]
  - contentinfo [ref=e145]:
    - generic [ref=e146]:
      - heading "TCG Pokemon" [level=2] [ref=e147]
      - paragraph [ref=e148]: 2025 TCG Pokemon web. Desarrollado por Hanner Hernández, Alejando Vielma, Alejandro Rosas y Daniel Carreño
      - paragraph [ref=e149]: Pokemon y todas las marcas relacionadas son propiedad de Nintendo, Game Freak y Creatures Inc
```

# Test source

```ts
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
  191 |     await expect(modalImage).toBeVisible();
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
> 277 |     expect(newCount).toBe(MOCK_CARDS_PAGE_0.length + MOCK_CARDS_PAGE_1.length);
      |                      ^ Error: expect(received).toBe(expected) // Object.is equality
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
  292 | // ===========================================================================
  293 | test.describe('Mobile — Validación visual y funcional @mobile', () => {
  294 |   test.use({ viewport: { width: 375, height: 667 } });
  295 | 
  296 |   test('grilla se renderiza en disposición vertical con cartas legibles', async ({ page }) => {
  297 |     await page.goto('/cartas');
  298 |     await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });
  299 | 
  300 |     const cards = page.locator('[aria-label^="Ver detalles de la carta"]');
  301 |     await expect(cards.first()).toBeVisible();
  302 |     const count = await cards.count();
  303 |     expect(count).toBeGreaterThanOrEqual(1);
  304 | 
  305 |     // The first card should be fully within the viewport width
  306 |     const firstCard = cards.first();
  307 |     const box = await firstCard.boundingBox();
  308 |     expect(box).not.toBeNull();
  309 |     expect(box!.width).toBeLessThanOrEqual(375);
  310 | 
  311 |     // Verify card content is legible
  312 |     await expect(firstCard.locator('img')).toBeVisible();
  313 |     await expect(firstCard.locator('.font-semibold')).toBeVisible();
  314 |     await expect(firstCard.locator('.text-xs')).toBeVisible();
  315 |   });
  316 | 
  317 |   test('modal se abre y muestra metadatos en mobile', async ({ page }) => {
  318 |     await page.goto('/cartas');
  319 |     await expect(page.getByText('Cargando cartas...')).toBeHidden({ timeout: 10_000 });
  320 | 
  321 |     // Open modal
  322 |     await page.locator('[aria-label^="Ver detalles de la carta"]').first().click();
  323 |     const modal = page.locator('[role="dialog"]');
  324 |     await expect(modal).toBeVisible({ timeout: 5_000 });
  325 |     await expect(modal.getByText('Cargando carta...')).toBeHidden({ timeout: 5_000 });
  326 | 
  327 |     // Modal should contain key metadata (mobile layout uses a stacked view)
  328 |     const modalImage = modal.locator('img').first();
  329 |     await expect(modalImage).toBeVisible();
  330 |     await expect(modalImage).toHaveAttribute('alt', MOCK_CARD_DETAIL.name);
  331 | 
  332 |     await expect(modal.getByText(String(MOCK_CARD_DETAIL.hp))).toBeVisible();
  333 |     await expect(modal.getByText(MOCK_CARD_DETAIL.rarity)).toBeVisible();
  334 | 
  335 |     // Attacks visible
  336 |     for (const atk of MOCK_CARD_DETAIL.attacks) {
  337 |       await expect(modal.getByText(atk.name)).toBeVisible();
  338 |     }
  339 | 
  340 |     // "Más Información" button visible
  341 |     await expect(modal.getByText('Más Información')).toBeVisible();
  342 | 
  343 |     // Close and verify grid returns
  344 |     await page.getByRole('button', { name: 'Cerrar' }).click();
  345 |     await expect(modal).toBeHidden();
  346 |     await expect(page.locator('[aria-label^="Ver detalles de la carta"]').first()).toBeVisible();
  347 |   });
  348 | });
  349 | 
```