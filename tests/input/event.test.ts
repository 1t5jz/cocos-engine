import { Event } from '../../cocos/input/types/event/event';

describe('Event', () => {
    test('constructor sets type and bubbles', () => {
        const evt = new Event('touch-start', true);
        expect(evt.type).toBe('touch-start');
        expect(evt.bubbles).toBe(true);
    });

    test('constructor defaults bubbles to false', () => {
        const evt = new Event('touch-end');
        expect(evt.bubbles).toBe(false);
    });

    test('initial state', () => {
        const evt = new Event('touch-start');
        expect(evt.target).toBeNull();
        expect(evt.currentTarget).toBeNull();
        expect(evt.eventPhase).toBe(0);
        expect(evt.propagationStopped).toBe(false);
        expect(evt.propagationImmediateStopped).toBe(false);
    });

    test('isStopped returns false by default', () => {
        const evt = new Event('touch-start');
        expect(evt.isStopped()).toBe(false);
    });

    test('isStopped returns true when propagationStopped is set', () => {
        const evt = new Event('touch-start');
        evt.propagationStopped = true;
        expect(evt.isStopped()).toBe(true);
    });

    test('isStopped returns true when propagationImmediateStopped is set', () => {
        const evt = new Event('touch-start');
        evt.propagationImmediateStopped = true;
        expect(evt.isStopped()).toBe(true);
    });

    test('unuse resets event state', () => {
        const evt = new Event('touch-start', true);
        evt.target = { name: 'node1' };
        evt.currentTarget = { name: 'node2' };
        evt.eventPhase = Event.AT_TARGET;
        evt.propagationStopped = true;
        evt.propagationImmediateStopped = true;

        evt.unuse();

        expect(evt.type).toBe(Event.NO_TYPE);
        expect(evt.target).toBeNull();
        expect(evt.currentTarget).toBeNull();
        expect(evt.eventPhase).toBe(Event.NONE);
        expect(evt.propagationStopped).toBe(false);
        expect(evt.propagationImmediateStopped).toBe(false);
    });

    test('reuse reinitializes the event', () => {
        const evt = new Event('touch-start');
        evt.unuse();
        evt.reuse('mouse-down', true);

        expect(evt.type).toBe('mouse-down');
        expect(evt.bubbles).toBe(true);
    });

    test('reuse defaults bubbles to false', () => {
        const evt = new Event('touch-start');
        evt.unuse();
        evt.reuse('key-down');
        expect(evt.bubbles).toBe(false);
    });

    test('getCurrentTarget returns currentTarget', () => {
        const evt = new Event('touch-start');
        const target = { name: 'test-node' };
        evt.currentTarget = target;
        expect(evt.getCurrentTarget()).toBe(target);
    });

    test('getType returns type', () => {
        const evt = new Event('touch-move');
        expect(evt.getType()).toBe('touch-move');
    });

    test('static phase constants', () => {
        expect(Event.NONE).toBe(0);
        expect(Event.CAPTURING_PHASE).toBe(1);
        expect(Event.AT_TARGET).toBe(2);
        expect(Event.BUBBLING_PHASE).toBe(3);
    });

    test('static type constants', () => {
        expect(Event.NO_TYPE).toBe('no_type');
        // TOUCH, MOUSE, KEYBOARD are marked as warning but retain original values
        expect(Event.TOUCH).toBe('touch');
        expect(Event.MOUSE).toBe('mouse');
        expect(Event.KEYBOARD).toBe('keyboard');
    });
});
