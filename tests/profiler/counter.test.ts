import { Counter, ICounterOption } from '../../cocos/profiler/counter';

function makeOpts (overrides: Partial<ICounterOption> = {}): ICounterOption {
    const counter = null as unknown as Counter;
    return { desc: 'test', counter, ...overrides };
}

describe('Counter', () => {
    test('initial value is 0', () => {
        const c = new Counter('fps', makeOpts(), 0);
        expect(c.value).toBe(0);
    });

    test('get/set value', () => {
        const c = new Counter('fps', makeOpts(), 0);
        c.value = 60;
        expect(c.value).toBe(60);
    });

    test('human returns value rounded to 2 decimals', () => {
        const c = new Counter('time', makeOpts(), 0);
        c.value = 16.6667;
        expect(c.human()).toBe(16.67);
    });

    test('human returns integer when isInteger is set', () => {
        const c = new Counter('count', makeOpts({ isInteger: true }), 0);
        c.value = 59.7;
        expect(c.human()).toBe(60);
    });

    test('alarm returns false by default', () => {
        const c = new Counter('fps', makeOpts(), 0);
        c.value = 60;
        expect(c.alarm()).toBe(false);
    });

    test('alarm returns true when value is below threshold', () => {
        const c = new Counter('fps', makeOpts({ below: 30 }), 0);
        c.value = 20;
        expect(c.alarm()).toBe(true);
    });

    test('alarm returns false when value is above below threshold', () => {
        const c = new Counter('fps', makeOpts({ below: 30 }), 0);
        c.value = 40;
        expect(c.alarm()).toBe(false);
    });

    test('alarm returns true when value is over threshold', () => {
        const c = new Counter('mem', makeOpts({ over: 100 }), 0);
        c.value = 150;
        expect(c.alarm()).toBe(true);
    });

    test('alarm returns false when value is below over threshold', () => {
        const c = new Counter('mem', makeOpts({ over: 100 }), 0);
        c.value = 50;
        expect(c.alarm()).toBe(false);
    });

    test('sample with averaging computes average after window elapses', () => {
        const c = new Counter('fps', makeOpts({ average: 100 }), 0);
        c.value = 60;
        c.sample(50);
        // Window hasn't elapsed, human should return 0 (no average yet)
        expect(c.human()).toBe(0);

        c.value = 40;
        c.sample(110);
        // Window elapsed (110 - 0 >= 100), average = (60 + 40) / 2 = 50
        expect(c.human()).toBe(50);
    });

    test('sample without averaging does not change human output', () => {
        const c = new Counter('fps', makeOpts(), 0);
        c.value = 42;
        c.sample(100);
        expect(c.human()).toBe(42);
    });

    test('human with average option returns averaged value', () => {
        const c = new Counter('fps', makeOpts({ average: 50 }), 0);
        c.value = 10;
        c.sample(0);
        c.value = 20;
        c.sample(10);
        c.value = 30;
        c.sample(60);
        // Average was computed at t=60: (10 + 20 + 30) / 3 = 20
        expect(c.human()).toBe(20);
    });

    test('alarm with both below and over - below triggers', () => {
        const c = new Counter('fps', makeOpts({ below: 30, over: 120 }), 0);
        c.value = 10;
        expect(c.alarm()).toBe(true);
    });

    test('alarm with both below and over - over triggers', () => {
        const c = new Counter('fps', makeOpts({ below: 30, over: 120 }), 0);
        c.value = 130;
        expect(c.alarm()).toBe(true);
    });

    test('alarm with both below and over - in range', () => {
        const c = new Counter('fps', makeOpts({ below: 30, over: 120 }), 0);
        c.value = 60;
        expect(c.alarm()).toBe(false);
    });
});
