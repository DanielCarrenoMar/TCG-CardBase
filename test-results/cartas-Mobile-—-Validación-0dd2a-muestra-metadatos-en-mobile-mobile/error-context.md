# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: cartas.spec.ts >> Mobile — Validación visual y funcional @mobile >> modal se abre y muestra metadatos en mobile
- Location: e2e\cartas.spec.ts:317:3

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('[role="dialog"]').getByText('120')
Expected: visible
Error: strict mode violation: locator('[role="dialog"]').getByText('120') resolved to 2 elements:
    1) <span class="text-lg md:text-lg font-bold text-gray-700">PS 120</span> aka getByText('PS').first()
    2) <span class="text-lg font-bold text-gray-700">PS 120</span> aka getByText('PS').nth(1)

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('[role="dialog"]').getByText('120')

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - link "TCG Logo" [ref=e5] [cursor=pointer]:
      - /url: /
      - img "TCG Logo" [ref=e6]
    - button [ref=e7] [cursor=pointer]:
      - img [ref=e8]
  - generic [ref=e10]:
    - generic [ref=e11]:
      - generic [ref=e12]:
        - heading "Buscar por nombre" [level=2] [ref=e13]
        - generic [ref=e14]:
          - img [ref=e15]
          - textbox "Buscar..." [ref=e18]
      - button "Busqueda Avanzada" [ref=e20] [cursor=pointer]:
        - generic [ref=e21]:
          - heading "Busqueda Avanzada" [level=3] [ref=e22]
          - img [ref=e23]
    - main [ref=e25]:
      - generic [ref=e27]:
        - generic [ref=e28]:
          - heading "Ordenar por" [level=3] [ref=e29]
          - generic [ref=e30]:
            - button "Id ↑" [ref=e31] [cursor=pointer]
            - button "Nombre" [ref=e32] [cursor=pointer]
        - generic [ref=e33]:
          - generic "Ver detalles de la carta MockCard 01" [ref=e34] [cursor=pointer]:
            - img "MockCard 01" [ref=e35]
            - generic [ref=e36]:
              - generic [ref=e37]: MockCard 01
              - generic [ref=e38]: "ID: mock-001"
          - generic "Ver detalles de la carta MockCard 02" [ref=e39] [cursor=pointer]:
            - img "MockCard 02" [ref=e40]
            - generic [ref=e41]:
              - generic [ref=e42]: MockCard 02
              - generic [ref=e43]: "ID: mock-002"
          - generic "Ver detalles de la carta MockCard 03" [ref=e44] [cursor=pointer]:
            - img "MockCard 03" [ref=e45]
            - generic [ref=e46]:
              - generic [ref=e47]: MockCard 03
              - generic [ref=e48]: "ID: mock-003"
          - generic "Ver detalles de la carta MockCard 04" [ref=e49] [cursor=pointer]:
            - img "MockCard 04" [ref=e50]
            - generic [ref=e51]:
              - generic [ref=e52]: MockCard 04
              - generic [ref=e53]: "ID: mock-004"
          - generic "Ver detalles de la carta MockCard 05" [ref=e54] [cursor=pointer]:
            - img "MockCard 05" [ref=e55]
            - generic [ref=e56]:
              - generic [ref=e57]: MockCard 05
              - generic [ref=e58]: "ID: mock-005"
          - generic "Ver detalles de la carta MockCard 06" [ref=e59] [cursor=pointer]:
            - img "MockCard 06" [ref=e60]
            - generic [ref=e61]:
              - generic [ref=e62]: MockCard 06
              - generic [ref=e63]: "ID: mock-006"
          - generic "Ver detalles de la carta MockCard 07" [ref=e64] [cursor=pointer]:
            - img "MockCard 07" [ref=e65]
            - generic [ref=e66]:
              - generic [ref=e67]: MockCard 07
              - generic [ref=e68]: "ID: mock-007"
          - generic "Ver detalles de la carta MockCard 08" [ref=e69] [cursor=pointer]:
            - img "MockCard 08" [ref=e70]
            - generic [ref=e71]:
              - generic [ref=e72]: MockCard 08
              - generic [ref=e73]: "ID: mock-008"
          - generic "Ver detalles de la carta MockCard 09" [ref=e74] [cursor=pointer]:
            - img "MockCard 09" [ref=e75]
            - generic [ref=e76]:
              - generic [ref=e77]: MockCard 09
              - generic [ref=e78]: "ID: mock-009"
          - generic "Ver detalles de la carta MockCard 10" [ref=e79] [cursor=pointer]:
            - img "MockCard 10" [ref=e80]
            - generic [ref=e81]:
              - generic [ref=e82]: MockCard 10
              - generic [ref=e83]: "ID: mock-010"
          - generic "Ver detalles de la carta MockCard 11" [ref=e84] [cursor=pointer]:
            - img "MockCard 11" [ref=e85]
            - generic [ref=e86]:
              - generic [ref=e87]: MockCard 11
              - generic [ref=e88]: "ID: mock-011"
          - generic "Ver detalles de la carta MockCard 12" [ref=e89] [cursor=pointer]:
            - img "MockCard 12" [ref=e90]
            - generic [ref=e91]:
              - generic [ref=e92]: MockCard 12
              - generic [ref=e93]: "ID: mock-012"
          - generic "Ver detalles de la carta MockCard 13" [ref=e94] [cursor=pointer]:
            - img "MockCard 13" [ref=e95]
            - generic [ref=e96]:
              - generic [ref=e97]: MockCard 13
              - generic [ref=e98]: "ID: mock-013"
          - generic "Ver detalles de la carta MockCard 14" [ref=e99] [cursor=pointer]:
            - img "MockCard 14" [ref=e100]
            - generic [ref=e101]:
              - generic [ref=e102]: MockCard 14
              - generic [ref=e103]: "ID: mock-014"
          - generic "Ver detalles de la carta MockCard 15" [ref=e104] [cursor=pointer]:
            - img "MockCard 15" [ref=e105]
            - generic [ref=e106]:
              - generic [ref=e107]: MockCard 15
              - generic [ref=e108]: "ID: mock-015"
          - generic "Ver detalles de la carta MockCard 16" [ref=e109] [cursor=pointer]:
            - img "MockCard 16" [ref=e110]
            - generic [ref=e111]:
              - generic [ref=e112]: MockCard 16
              - generic [ref=e113]: "ID: mock-016"
          - generic "Ver detalles de la carta MockCard 17" [ref=e114] [cursor=pointer]:
            - img "MockCard 17" [ref=e115]
            - generic [ref=e116]:
              - generic [ref=e117]: MockCard 17
              - generic [ref=e118]: "ID: mock-017"
          - generic "Ver detalles de la carta MockCard 18" [ref=e119] [cursor=pointer]:
            - img "MockCard 18" [ref=e120]
            - generic [ref=e121]:
              - generic [ref=e122]: MockCard 18
              - generic [ref=e123]: "ID: mock-018"
          - generic "Ver detalles de la carta MockCard 19" [ref=e124] [cursor=pointer]:
            - img "MockCard 19" [ref=e125]
            - generic [ref=e126]:
              - generic [ref=e127]: MockCard 19
              - generic [ref=e128]: "ID: mock-019"
          - generic "Ver detalles de la carta MockCard 20" [ref=e129] [cursor=pointer]:
            - img "MockCard 20" [ref=e130]
            - generic [ref=e131]:
              - generic [ref=e132]: MockCard 20
              - generic [ref=e133]: "ID: mock-020"
        - button "Cargar más" [ref=e135] [cursor=pointer]
    - dialog [active] [ref=e136]:
      - generic [ref=e137]:
        - button "Cerrar" [ref=e138] [cursor=pointer]: X
        - generic [ref=e139]:
          - img "MockCard 01" [ref=e140]
          - generic [ref=e141]:
            - generic [ref=e142]: Nombre de la carta
            - generic [ref=e144]: PS 120
            - generic [ref=e145]:
              - generic [ref=e146]: "Tipo:"
              - generic [ref=e147]:
                - generic [ref=e148]: Agua
                - img "Tipo Agua" [ref=e149]
            - generic [ref=e150]:
              - generic [ref=e151]: "Rareza:"
              - generic [ref=e152]: Rare
            - generic [ref=e153]:
              - generic [ref=e154]: "Ataques:"
              - generic [ref=e155]: • Hydro Pump (60) ⚔️
              - generic [ref=e156]: • Water Gun (30) ⚔️
            - generic [ref=e157]:
              - generic [ref=e158]: "Debilidades:"
              - generic [ref=e159]:
                - generic [ref=e160]: • Rayo ×2
                - img "Tipo Rayo" [ref=e161]
            - generic [ref=e162]: "Descripción:"
            - generic [ref=e163]: A powerful water Pokémon mock card.
          - link "Más Información" [ref=e164] [cursor=pointer]:
            - /url: /cartas/info-carta
  - contentinfo [ref=e165]:
    - generic [ref=e166]:
      - heading "TCG Pokemon" [level=2] [ref=e167]
      - paragraph [ref=e168]: 2025 TCG Pokemon web. Desarrollado por Hanner Hernández, Alejando Vielma, Alejandro Rosas y Daniel Carreño
      - paragraph [ref=e169]: Pokemon y todas las marcas relacionadas son propiedad de Nintendo, Game Freak y Creatures Inc
```

# Test source

```ts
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
> 332 |     await expect(modal.getByText(String(MOCK_CARD_DETAIL.hp))).toBeVisible();
      |                                                                ^ Error: expect(locator).toBeVisible() failed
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