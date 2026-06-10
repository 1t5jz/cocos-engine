import { SortingLayers } from '../../cocos/sorting/sorting-layers';

describe('SortingLayers', () => {
    beforeEach(() => {
        // Reset internal state by setting up fresh layers via the public API
        // Use setLayer to put known state into the maps
        SortingLayers.setLayer(0, 'default', 0);
        SortingLayers.setLayer(1, 'foreground', 1);
        SortingLayers.setLayer(2, 'background', 2);
    });

    test('getSortingPriority computes deterministic priority', () => {
        const p1 = SortingLayers.getSortingPriority(0, 0);
        const p2 = SortingLayers.getSortingPriority(0, 1);
        const p3 = SortingLayers.getSortingPriority(1, 0);

        // Higher layer or higher order should yield higher priority
        expect(p2).toBeGreaterThan(p1);
        expect(p3).toBeGreaterThan(p2);
    });

    test('getSortingPriority returns unsigned integer', () => {
        const p = SortingLayers.getSortingPriority(0, 0);
        expect(p).toBeGreaterThanOrEqual(0);
        expect(p >>> 0).toBe(p);
    });

    test('getSortingPriority with negative order', () => {
        const pNeg = SortingLayers.getSortingPriority(0, -1);
        const pZero = SortingLayers.getSortingPriority(0, 0);
        expect(pNeg).toBeLessThan(pZero);
    });

    test('getDefaultPriority uses default layer and zero order', () => {
        const defaultPriority = SortingLayers.getDefaultPriority();
        const manualPriority = SortingLayers.getSortingPriority(0, 0);
        expect(defaultPriority).toBe(manualPriority);
    });

    test('getLayerName returns correct name', () => {
        expect(SortingLayers.getLayerName(0)).toBe('default');
        expect(SortingLayers.getLayerName(1)).toBe('foreground');
        expect(SortingLayers.getLayerName(2)).toBe('background');
    });

    test('getLayerName returns empty string for unknown layer', () => {
        expect(SortingLayers.getLayerName(999)).toBe('');
    });

    test('getLayerIndex returns correct index', () => {
        expect(SortingLayers.getLayerIndex(0)).toBe(0);
        expect(SortingLayers.getLayerIndex(1)).toBe(1);
        expect(SortingLayers.getLayerIndex(2)).toBe(2);
    });

    test('getLayerIndex returns 0 for unknown layer', () => {
        expect(SortingLayers.getLayerIndex(999)).toBe(0);
    });

    test('getLayerByName returns correct id', () => {
        expect(SortingLayers.getLayerByName('default')).toBe(0);
        expect(SortingLayers.getLayerByName('foreground')).toBe(1);
        expect(SortingLayers.getLayerByName('background')).toBe(2);
    });

    test('getLayerByName returns 0 for unknown name', () => {
        expect(SortingLayers.getLayerByName('nonexistent')).toBe(0);
    });

    test('getLayerIndexByName returns correct index', () => {
        expect(SortingLayers.getLayerIndexByName('default')).toBe(0);
        expect(SortingLayers.getLayerIndexByName('foreground')).toBe(1);
    });

    test('isLayerValid returns true for existing layers', () => {
        expect(SortingLayers.isLayerValid(0)).toBe(true);
        expect(SortingLayers.isLayerValid(1)).toBe(true);
    });

    test('isLayerValid returns false for non-existent layers', () => {
        expect(SortingLayers.isLayerValid(999)).toBe(false);
    });

    test('getBuiltinLayers returns array with default layer', () => {
        const builtins = SortingLayers.getBuiltinLayers();
        expect(builtins.length).toBe(1);
        expect(builtins[0]).toEqual({ id: 0, name: 'default', value: 0 });
    });

    test('setLayer adds new layer', () => {
        SortingLayers.setLayer(10, 'custom', 10);
        expect(SortingLayers.getLayerName(10)).toBe('custom');
        expect(SortingLayers.getLayerIndex(10)).toBe(10);
        expect(SortingLayers.isLayerValid(10)).toBe(true);
    });

    test('setLayer overwrites existing layer', () => {
        SortingLayers.setLayer(0, 'renamed', 5);
        expect(SortingLayers.getLayerName(0)).toBe('renamed');
        expect(SortingLayers.getLayerIndex(0)).toBe(5);
    });

    test('sorting priority ordering: layer takes precedence over order', () => {
        const lowLayerHighOrder = SortingLayers.getSortingPriority(0, 100);
        const highLayerLowOrder = SortingLayers.getSortingPriority(1, 0);
        expect(highLayerLowOrder).toBeGreaterThan(lowLayerHighOrder);
    });

    test('sorting priority ordering: same layer, different orders', () => {
        const order0 = SortingLayers.getSortingPriority(5, 0);
        const order1 = SortingLayers.getSortingPriority(5, 1);
        const order10 = SortingLayers.getSortingPriority(5, 10);
        expect(order1).toBeGreaterThan(order0);
        expect(order10).toBeGreaterThan(order1);
    });
});
