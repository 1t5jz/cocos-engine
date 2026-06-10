import { PerfCounter } from '../../cocos/profiler/perf-counter';
import { ICounterOption, Counter } from '../../cocos/profiler/counter';

function makeOpts (overrides: Partial<ICounterOption> = {}): ICounterOption {
    const counter = null as unknown as Counter;
    return { desc: 'test', counter, ...overrides };
}

describe('PerfCounter', () => {
    test('inherits from Counter', () => {
        const pc = new PerfCounter('frame', makeOpts(), 0);
        expect(pc).toBeInstanceOf(Counter);
    });

    test('start and end measures elapsed time', () => {
        const pc = new PerfCounter('frame', makeOpts(), 0);
        pc.start(100);
        pc.end(116);
        expect(pc.value).toBe(16);
    });

    test('end without explicit start uses constructor time', () => {
        const pc = new PerfCounter('frame', makeOpts(), 50);
        pc.end(66);
        expect(pc.value).toBe(16);
    });

    test('tick calls end then start', () => {
        const pc = new PerfCounter('frame', makeOpts(), 0);
        pc.start(100);
        // tick() calls end() then start() with default 0
        // end(0): value = 0 - 100 = -100
        // start(0): sets time to 0
        pc.tick();
        // After tick, the value is set by end() with now=0
        expect(pc.value).toBe(-100);
    });

    test('frame computes FPS over time window', () => {
        const pc = new PerfCounter('fps', makeOpts({ average: 1000 }), 0);
        // Simulate 60 frames over 1001ms
        for (let i = 1; i <= 60; i++) {
            pc.frame(i * (1001 / 60));
        }
        // After the time window exceeds avg (1000ms), value = totalFrames * 1000 / elapsed
        // The value should be approximately 60 FPS
        const fps = pc.value;
        expect(fps).toBeGreaterThan(55);
        expect(fps).toBeLessThan(65);
    });

    test('frame does not update value before window elapses', () => {
        const pc = new PerfCounter('fps', makeOpts({ average: 1000 }), 0);
        pc.frame(100);
        pc.frame(200);
        // Window hasn't elapsed yet, value should still be 0
        expect(pc.value).toBe(0);
    });

    test('start and end with averaging', () => {
        const pc = new PerfCounter('render', makeOpts({ average: 100 }), 0);
        pc.start(0);
        pc.end(16);
        expect(pc.value).toBe(16);

        pc.start(20);
        pc.end(36);
        expect(pc.value).toBe(16);

        // Average hasn't been calculated yet (not enough time)
        expect(pc.human()).toBe(0);
    });

    test('human returns averaged value after window elapses', () => {
        const pc = new PerfCounter('render', makeOpts({ average: 50, isInteger: true }), 0);
        pc.start(0);
        pc.end(10); // value = 10
        pc.sample(10);

        pc.start(10);
        pc.end(30); // value = 20
        pc.sample(60); // window elapsed, average = (10 + 20) / 2 = 15

        expect(pc.human()).toBe(15);
    });

    test('multiple start/end cycles', () => {
        const pc = new PerfCounter('frame', makeOpts(), 0);
        pc.start(0);
        pc.end(10);
        expect(pc.value).toBe(10);

        pc.start(20);
        pc.end(25);
        expect(pc.value).toBe(5);

        pc.start(30);
        pc.end(48);
        expect(pc.value).toBe(18);
    });
});
