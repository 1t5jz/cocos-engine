import { EventMouse } from '../../cocos/input/types/event/event-mouse';
import { SystemEventType } from '../../cocos/input/types/event-enum';
import { Vec2 } from '../../cocos/core/math/vec2';
import { Event } from '../../cocos/input/types/event/event';

describe('EventMouse', () => {
    test('constructor sets eventType and bubbles', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_DOWN, true);
        expect(evt.type).toBe(SystemEventType.MOUSE_DOWN);
        expect(evt.bubbles).toBe(true);
    });

    test('constructor defaults bubbles to false', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_MOVE);
        expect(evt.bubbles).toBe(false);
    });

    test('inherits from Event', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_DOWN);
        expect(evt).toBeInstanceOf(Event);
    });

    test('setLocation and getLocation', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_MOVE);
        evt.setLocation(150, 250);
        const loc = evt.getLocation();
        expect(loc.x).toBe(150);
        expect(loc.y).toBe(250);
    });

    test('getLocation with out parameter', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_MOVE);
        evt.setLocation(100, 200);
        const out = new Vec2();
        const result = evt.getLocation(out);
        expect(result).toBe(out);
        expect(out.x).toBe(100);
        expect(out.y).toBe(200);
    });

    test('getLocationX and getLocationY', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_MOVE);
        evt.setLocation(42, 84);
        expect(evt.getLocationX()).toBe(42);
        expect(evt.getLocationY()).toBe(84);
    });

    test('setScrollData and getScrollX/getScrollY', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_WHEEL);
        evt.setScrollData(10, -20);
        expect(evt.getScrollX()).toBe(10);
        expect(evt.getScrollY()).toBe(-20);
    });

    test('setButton and getButton', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_DOWN);
        evt.setButton(EventMouse.BUTTON_LEFT);
        expect(evt.getButton()).toBe(EventMouse.BUTTON_LEFT);

        evt.setButton(EventMouse.BUTTON_RIGHT);
        expect(evt.getButton()).toBe(EventMouse.BUTTON_RIGHT);
    });

    test('button defaults to BUTTON_MISSING', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_DOWN);
        expect(evt.getButton()).toBe(EventMouse.BUTTON_MISSING);
    });

    test('getPreviousLocation returns previous location', () => {
        const prevLoc = new Vec2(10, 20);
        const evt = new EventMouse(SystemEventType.MOUSE_MOVE, false, prevLoc);
        const prev = evt.getPreviousLocation();
        expect(prev.x).toBe(10);
        expect(prev.y).toBe(20);
    });

    test('getDelta returns difference between current and previous', () => {
        const prevLoc = new Vec2(100, 200);
        const evt = new EventMouse(SystemEventType.MOUSE_MOVE, false, prevLoc);
        evt.setLocation(150, 280);
        const delta = evt.getDelta();
        expect(delta.x).toBe(50);
        expect(delta.y).toBe(80);
    });

    test('getDeltaX and getDeltaY', () => {
        const prevLoc = new Vec2(50, 100);
        const evt = new EventMouse(SystemEventType.MOUSE_MOVE, false, prevLoc);
        evt.setLocation(70, 130);
        expect(evt.getDeltaX()).toBe(20);
        expect(evt.getDeltaY()).toBe(30);
    });

    test('getDelta with out parameter', () => {
        const prevLoc = new Vec2(10, 10);
        const evt = new EventMouse(SystemEventType.MOUSE_MOVE, false, prevLoc);
        evt.setLocation(30, 40);
        const out = new Vec2();
        const result = evt.getDelta(out);
        expect(result).toBe(out);
        expect(out.x).toBe(20);
        expect(out.y).toBe(30);
    });

    test('static button constants', () => {
        expect(EventMouse.BUTTON_MISSING).toBe(-1);
        expect(EventMouse.BUTTON_LEFT).toBe(0);
        expect(EventMouse.BUTTON_MIDDLE).toBe(1);
        expect(EventMouse.BUTTON_RIGHT).toBe(2);
        expect(EventMouse.BUTTON_4).toBe(3);
        expect(EventMouse.BUTTON_5).toBe(4);
        expect(EventMouse.BUTTON_6).toBe(5);
        expect(EventMouse.BUTTON_7).toBe(6);
        expect(EventMouse.BUTTON_8).toBe(7);
    });

    test('movementX and movementY default to 0', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_MOVE);
        expect(evt.movementX).toBe(0);
        expect(evt.movementY).toBe(0);
    });

    test('windowId from constructor', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_DOWN, false, undefined, 42);
        expect(evt.windowId).toBe(42);
    });

    test('windowId defaults to 0', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_DOWN);
        expect(evt.windowId).toBe(0);
    });

    test('preventSwallow defaults to false', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_DOWN);
        expect(evt.preventSwallow).toBe(false);
    });

    test('deprecated eventType getter returns event type', () => {
        const evt = new EventMouse(SystemEventType.MOUSE_MOVE);
        expect(evt.eventType).toBe(SystemEventType.MOUSE_MOVE);
    });
});
