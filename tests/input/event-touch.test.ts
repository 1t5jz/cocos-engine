import { EventTouch } from '../../cocos/input/types/event/event-touch';
import { Touch } from '../../cocos/input/types/touch';
import { SystemEventType } from '../../cocos/input/types/event-enum';
import { Vec2 } from '../../cocos/core/math/vec2';
import { Event } from '../../cocos/input/types/event/event';

describe('EventTouch', () => {
    test('constructor sets type and bubbles', () => {
        const touch = new Touch(10, 20, 0);
        const evt = new EventTouch([touch], true, SystemEventType.TOUCH_START);
        expect(evt.type).toBe(SystemEventType.TOUCH_START);
        expect(evt.bubbles).toBe(true);
    });

    test('inherits from Event', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_START);
        expect(evt).toBeInstanceOf(Event);
    });

    test('getTouches returns changed touches', () => {
        const t1 = new Touch(10, 20, 0);
        const t2 = new Touch(30, 40, 1);
        const evt = new EventTouch([t1, t2], false, SystemEventType.TOUCH_MOVE);
        expect(evt.getTouches()).toEqual([t1, t2]);
    });

    test('getAllTouches returns all touches', () => {
        const t1 = new Touch(10, 20, 0);
        const t2 = new Touch(30, 40, 1);
        const t3 = new Touch(50, 60, 2);
        const evt = new EventTouch([t1], false, SystemEventType.TOUCH_MOVE, [t1, t2, t3]);
        expect(evt.getTouches()).toEqual([t1]);
        expect(evt.getAllTouches()).toEqual([t1, t2, t3]);
    });

    test('getAllTouches defaults to empty array', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_START);
        expect(evt.getAllTouches()).toEqual([]);
    });

    test('getEventCode returns event type', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_END);
        expect(evt.getEventCode()).toBe(SystemEventType.TOUCH_END);
    });

    test('setLocation updates touch info', () => {
        const touch = new Touch(10, 20, 5);
        const evt = new EventTouch([touch], false, SystemEventType.TOUCH_MOVE);
        evt.touch = touch;
        evt.setLocation(100, 200);
        expect(touch.getLocationX()).toBe(100);
        expect(touch.getLocationY()).toBe(200);
    });

    test('getLocation delegates to touch', () => {
        const touch = new Touch(50, 60, 0);
        const evt = new EventTouch([touch], false, SystemEventType.TOUCH_START);
        evt.touch = touch;
        const loc = evt.getLocation();
        expect(loc.x).toBe(50);
        expect(loc.y).toBe(60);
    });

    test('getLocation returns zero Vec2 when no touch', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_START);
        const loc = evt.getLocation();
        expect(loc.x).toBe(0);
        expect(loc.y).toBe(0);
    });

    test('getID delegates to touch', () => {
        const touch = new Touch(10, 20, 7);
        const evt = new EventTouch([touch], false, SystemEventType.TOUCH_START);
        evt.touch = touch;
        expect(evt.getID()).toBe(7);
    });

    test('getID returns null when no touch', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_START);
        expect(evt.getID()).toBeNull();
    });

    test('getDelta delegates to touch', () => {
        const touch = new Touch(10, 20, 0);
        touch.setTouchInfo(0, 30, 50);
        const evt = new EventTouch([touch], false, SystemEventType.TOUCH_MOVE);
        evt.touch = touch;
        const delta = evt.getDelta();
        expect(delta.x).toBe(20);
        expect(delta.y).toBe(30);
    });

    test('getDelta returns zero Vec2 when no touch', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_MOVE);
        const delta = evt.getDelta();
        expect(delta.x).toBe(0);
        expect(delta.y).toBe(0);
    });

    test('getDeltaX and getDeltaY delegate to touch', () => {
        const touch = new Touch(10, 20, 0);
        touch.setTouchInfo(0, 50, 80);
        const evt = new EventTouch([touch], false, SystemEventType.TOUCH_MOVE);
        evt.touch = touch;
        expect(evt.getDeltaX()).toBe(40);
        expect(evt.getDeltaY()).toBe(60);
    });

    test('getDeltaX and getDeltaY return 0 when no touch', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_MOVE);
        expect(evt.getDeltaX()).toBe(0);
        expect(evt.getDeltaY()).toBe(0);
    });

    test('getLocationX and getLocationY delegate to touch', () => {
        const touch = new Touch(99, 88, 0);
        const evt = new EventTouch([touch], false, SystemEventType.TOUCH_START);
        evt.touch = touch;
        expect(evt.getLocationX()).toBe(99);
        expect(evt.getLocationY()).toBe(88);
    });

    test('getLocationX and getLocationY return 0 when no touch', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_START);
        expect(evt.getLocationX()).toBe(0);
        expect(evt.getLocationY()).toBe(0);
    });

    test('getPreviousLocation delegates to touch', () => {
        const touch = new Touch(10, 20, 0);
        touch.setTouchInfo(0, 30, 40);
        const evt = new EventTouch([touch], false, SystemEventType.TOUCH_MOVE);
        evt.touch = touch;
        const prev = evt.getPreviousLocation();
        expect(prev.x).toBe(10);
        expect(prev.y).toBe(20);
    });

    test('getPreviousLocation returns zero Vec2 when no touch', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_MOVE);
        const prev = evt.getPreviousLocation();
        expect(prev.x).toBe(0);
        expect(prev.y).toBe(0);
    });

    test('getStartLocation delegates to touch', () => {
        const touch = new Touch(5, 10, 0);
        touch.setTouchInfo(0, 50, 60);
        const evt = new EventTouch([touch], false, SystemEventType.TOUCH_MOVE);
        evt.touch = touch;
        const start = evt.getStartLocation();
        expect(start.x).toBe(5);
        expect(start.y).toBe(10);
    });

    test('getStartLocation returns zero Vec2 when no touch', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_MOVE);
        const start = evt.getStartLocation();
        expect(start.x).toBe(0);
        expect(start.y).toBe(0);
    });

    test('MAX_TOUCHES constant', () => {
        expect(EventTouch.MAX_TOUCHES).toBe(5);
    });

    test('simulate defaults to false', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_START);
        expect(evt.simulate).toBe(false);
    });

    test('windowId defaults to 0', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_START);
        expect(evt.windowId).toBe(0);
    });

    test('preventSwallow defaults to false', () => {
        const evt = new EventTouch([], false, SystemEventType.TOUCH_START);
        expect(evt.preventSwallow).toBe(false);
    });
});
