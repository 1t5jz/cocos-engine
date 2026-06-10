import { EventKeyboard } from '../../cocos/input/types/event/event-keyboard';
import { SystemEventType } from '../../cocos/input/types/event-enum';
import { KeyCode } from '../../cocos/input/types/key-code';
import { Event } from '../../cocos/input/types/event/event';

describe('EventKeyboard', () => {
    test('construct with keyCode and eventType string', () => {
        const evt = new EventKeyboard(KeyCode.KEY_A, SystemEventType.KEY_DOWN);
        expect(evt.keyCode).toBe(KeyCode.KEY_A);
        expect(evt.type).toBe(SystemEventType.KEY_DOWN);
        expect(evt.isPressed).toBe(true);
    });

    test('KEY_UP sets isPressed to false', () => {
        const evt = new EventKeyboard(KeyCode.ESCAPE, SystemEventType.KEY_UP);
        expect(evt.isPressed).toBe(false);
        expect(evt.keyCode).toBe(KeyCode.ESCAPE);
    });

    test('KEY_DOWN sets isPressed to true', () => {
        const evt = new EventKeyboard(KeyCode.SPACE, SystemEventType.KEY_DOWN);
        expect(evt.isPressed).toBe(true);
    });

    test('construct with boolean isPressed=true maps to KEY_DOWN', () => {
        const evt = new EventKeyboard(KeyCode.ENTER, true);
        expect(evt.type).toBe(SystemEventType.KEY_DOWN);
        expect(evt.isPressed).toBe(true);
    });

    test('construct with boolean isPressed=false maps to KEY_UP', () => {
        const evt = new EventKeyboard(KeyCode.ENTER, false);
        expect(evt.type).toBe(SystemEventType.KEY_UP);
        expect(evt.isPressed).toBe(false);
    });

    test('bubbles parameter', () => {
        const evt = new EventKeyboard(KeyCode.TAB, SystemEventType.KEY_DOWN, true);
        expect(evt.bubbles).toBe(true);
    });

    test('inherits from Event', () => {
        const evt = new EventKeyboard(KeyCode.KEY_A, SystemEventType.KEY_DOWN);
        expect(evt).toBeInstanceOf(Event);
    });

    test('windowId defaults to 0', () => {
        const evt = new EventKeyboard(KeyCode.KEY_A, SystemEventType.KEY_DOWN);
        expect(evt.windowId).toBe(0);
    });

    test('PRESSING_KEY sets isPressed to true', () => {
        const evt = new EventKeyboard(KeyCode.SHIFT_LEFT, SystemEventType.KEY_PRESSING);
        expect(evt.isPressed).toBe(true);
    });
});
