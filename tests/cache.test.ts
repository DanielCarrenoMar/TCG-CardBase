import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { memoryCache } from '../src/lib/cache/memoryCache';
import { localStorageCache } from '../src/lib/cache/localStorage';
import { CacheService } from '../src/lib/cache/cacheService';

describe('Módulo de Caché', () => {
    beforeEach(() => {
        // Limpiar el estado antes de cada prueba
        memoryCache.clear();
        localStorage.clear();
        vi.useFakeTimers();
    });

    afterEach(() => {
        vi.useRealTimers();
        vi.restoreAllMocks();
    });

    describe('MemoryCache', () => {
        it('Caso 1: debe guardar y recuperar datos simples y complejos', () => {
            const stringData = 'test-string';
            const objectData = { id: 1, name: 'Pikachu', types: ['Electric'] };
            const arrayData = [1, 2, 3];

            memoryCache.set('str', stringData);
            memoryCache.set('obj', objectData);
            memoryCache.set('arr', arrayData);

            expect(memoryCache.get<string>('str')).toBe(stringData);
            expect(memoryCache.get<typeof objectData>('obj')).toEqual(objectData);
            expect(memoryCache.get<number[]>('arr')).toEqual(arrayData);
        });

        it('Caso 2: debe retornar null para claves inexistentes', () => {
            expect(memoryCache.get('non-existent')).toBeNull();
        });

        it('Caso 3: debe eliminar elementos correctamente (delete)', () => {
            memoryCache.set('temp', 'some-value');
            expect(memoryCache.get('temp')).toBe('some-value');
            memoryCache.delete('temp');
            expect(memoryCache.get('temp')).toBeNull();
        });

        it('Caso 4: debe limpiar todos los elementos (clear)', () => {
            memoryCache.set('key1', 'value1');
            memoryCache.set('key2', 'value2');
            memoryCache.clear();
            expect(memoryCache.get('key1')).toBeNull();
            expect(memoryCache.get('key2')).toBeNull();
        });

        it('Caso 5: debe expirar los datos después del tiempo por defecto (15 minutos)', () => {
            const testData = { id: 1 };
            memoryCache.set('expire-default', testData);

            // Avanzar 14 minutos y 59 segundos (14 * 60 * 1000 + 59 * 1000 = 899000ms)
            vi.advanceTimersByTime(14 * 60 * 1000 + 59 * 1000);
            expect(memoryCache.get('expire-default')).toEqual(testData);

            // Avanzar a 15 minutos y 1 segundo (otros 2000ms)
            vi.advanceTimersByTime(2000);
            expect(memoryCache.get('expire-default')).toBeNull();
        });

        it('Caso 6: debe expirar los datos con tiempo de expiración personalizado', () => {
            const testData = { id: 2 };
            memoryCache.set('expire-custom', testData, 5000); // 5 segundos

            // Avanzar 4.9 segundos (4900ms)
            vi.advanceTimersByTime(4900);
            expect(memoryCache.get('expire-custom')).toEqual(testData);

            // Avanzar otros 200ms
            vi.advanceTimersByTime(200);
            expect(memoryCache.get('expire-custom')).toBeNull();
        });
    });

    describe('LocalStorageCache', () => {
        it('Caso 1: debe guardar y recuperar datos estructurados en localStorage', () => {
            const testData = { name: 'Charizard', hp: 120 };
            localStorageCache.set('charizard', testData);

            // Verificar que está en localStorage real como string
            const stored = localStorage.getItem('charizard');
            expect(stored).not.toBeNull();
            const parsed = JSON.parse(stored!);
            expect(parsed.data).toEqual(testData);
            expect(parsed.timestamp).toBeTypeOf('number');

            // Recuperar usando el cache
            expect(localStorageCache.get<typeof testData>('charizard')).toEqual(testData);
        });

        it('Caso 2: debe retornar null para claves inexistentes en localStorage', () => {
            expect(localStorageCache.get('non-existent')).toBeNull();
        });

        it('Caso 3: debe eliminar y limpiar elementos en localStorage (delete y clear)', () => {
            localStorageCache.set('key1', 'val1');
            localStorageCache.set('key2', 'val2');

            localStorageCache.delete('key1');
            expect(localStorageCache.get('key1')).toBeNull();
            expect(localStorageCache.get('key2')).toBe('val2');

            localStorageCache.clear();
            expect(localStorage.length).toBe(0);
            expect(localStorageCache.get('key2')).toBeNull();
        });

        it('Caso 4: debe expirar los datos después del tiempo por defecto (24 horas)', () => {
            const testData = { id: 10 };
            localStorageCache.set('expire-local', testData);

            // Avanzar 23 horas y 59 minutos
            vi.advanceTimersByTime(23 * 60 * 60 * 1000 + 59 * 60 * 1000);
            expect(localStorageCache.get('expire-local')).toEqual(testData);

            // Avanzar a 24 horas y 1 minuto
            vi.advanceTimersByTime(2 * 60 * 1000);
            expect(localStorageCache.get('expire-local')).toBeNull();
            expect(localStorage.getItem('expire-local')).toBeNull(); // Se debió remover
        });

        it('Caso 5: debe limpiar referencias circulares al guardar', () => {
            const circularObj: any = { name: 'Circular' };
            circularObj.self = circularObj; // Referencia circular

            // No debería arrojar error al hacer set
            expect(() => {
                localStorageCache.set('circular', circularObj);
            }).not.toThrow();

            const retrieved = localStorageCache.get<any>('circular');
            expect(retrieved).toBeDefined();
            expect(retrieved.name).toBe('Circular');
            expect(retrieved.self).toEqual({
                _type: 'circular_reference',
                id: 'unknown',
                originalType: 'Object'
            });
        });

        it('Caso 6: debe manejar gracefully excepciones por cuota excedida (QuotaExceededError)', () => {
            const consoleWarnSpy = vi.spyOn(console, 'warn').mockImplementation(() => { });

            // Forzar a setItem a lanzar un QuotaExceededError
            const setItemSpy = vi.spyOn(localStorage, 'setItem').mockImplementation(() => {
                throw new DOMException('Quota exceeded', 'QuotaExceededError');
            });

            expect(() => {
                localStorageCache.set('test-quota', { data: 'test' });
            }).not.toThrow();

            expect(consoleWarnSpy).toHaveBeenCalledWith(
                expect.stringContaining('Advertencia: El localStorage ha excedido la cuota')
            );

            setItemSpy.mockRestore();
            consoleWarnSpy.mockRestore();
        });

        it('Caso 7: debe retornar null y no romper la app si el JSON en localStorage está corrupto', () => {
            // Inyectamos basura directamente en el localStorage nativo
            localStorage.setItem('corrupted-key', '{ bad json : data }');

            // Espiamos el console.error para ver si el catch lo maneja (opcional)
            const consoleErrorSpy = vi.spyOn(console, 'error').mockImplementation(() => { });

            // Intentamos recuperarlo con nuestro caché
            let result;
            expect(() => {
                result = localStorageCache.get('corrupted-key');
            }).not.toThrow(); // La app NO debe crashear

            expect(result).toBeNull(); // Debe tratarlo como un "miss" de caché

            consoleErrorSpy.mockRestore();
        });
    });

    describe('CacheService (Orquestador)', () => {
        it('Caso 1: debe guardar en memoria y local storage al hacer set con useLocalStorage: true', () => {
            const testData = { name: 'Mewtwo' };
            CacheService.set('mewtwo', testData, { useLocalStorage: true });

            // Verificar en ambos
            expect(memoryCache.get('mewtwo')).toEqual(testData);
            expect(localStorageCache.get('mewtwo')).toEqual(testData);
        });

        it('Caso 2: debe guardar solo en memoria al hacer set con useLocalStorage: false', () => {
            const testData = { name: 'Mew' };
            CacheService.set('mew', testData, { useLocalStorage: false });

            // Verificar
            expect(memoryCache.get('mew')).toEqual(testData);
            expect(localStorageCache.get('mew')).toBeNull();
        });

        it('Caso 3: debe respetar la jerarquía de lectura (get)', () => {
            const testData = { name: 'Bulbasaur' };

            // Subcaso A: Existe en memoria -> No debe consultar a localStorage
            memoryCache.set('bulba', testData);
            const localStorageGetSpy = vi.spyOn(localStorageCache, 'get');

            const resultMem = CacheService.get('bulba');
            expect(resultMem).toEqual(testData);
            expect(localStorageGetSpy).not.toHaveBeenCalled();

            // Subcaso B: No existe en memoria pero sí en localStorage -> Promover a memoria
            memoryCache.clear();
            localStorageCache.set('bulba', testData);

            expect(memoryCache.get('bulba')).toBeNull(); // Seguro que no está en memoria

            const resultLocal = CacheService.get('bulba');
            expect(resultLocal).toEqual(testData);
            // Promocionado a memoria
            expect(memoryCache.get('bulba')).toEqual(testData);

            // Subcaso C: No existe en ninguno -> Retorna null
            memoryCache.clear();
            localStorageCache.clear();
            expect(CacheService.get('bulba')).toBeNull();
        });

        it('Caso 4: debe propagar delete y clear a ambos almacenes', () => {
            CacheService.set('k1', 'val1');
            CacheService.set('k2', 'val2');

            // Probar delete
            CacheService.delete('k1');
            expect(memoryCache.get('k1')).toBeNull();
            expect(localStorageCache.get('k1')).toBeNull();

            // Probar clear
            CacheService.clear();
            expect(memoryCache.get('k2')).toBeNull();
            expect(localStorageCache.get('k2')).toBeNull();
        });
    });
});
