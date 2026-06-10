import { Touch } from '../../cocos/input/types/touch';
import { Vec2 } from '../../cocos/core/math/vec2';

describe('Touch', () => {
    test('constructor sets initial position and id', () => {
        const touch = new Touch(100, 200, 1);
        expect(touch.getLocationX()).toBe(100);
        expect(touch.getLocationY()).toBe(200);
        expect(touch.getID()).toBe(1);
    });

    test('constructor defaults id to 0', () => {
        const touch = new Touch(50, 60);
        expect(touch.getID()).toBe(0);
    });

    test('getLocation returns current position', () => {
        const touch = new Touch(10, 20);
        const loc = touch.getLocation();
        expect(loc.x).toBe(10);
        expect(loc.y).toBe(20);
    });

    test('getLocation with out parameter reuses object', () => {
        const touch = new Touch(10, 20);
        const out = new Vec2();
        const result = touch.getLocation(out);
        expect(result).toBe(out);
        expect(out.x).toBe(10);
        expect(out.y).toBe(20);
    });

    test('getStartLocation returns initial touch position', () => {
        const touch = new Touch(30, 40, 0);
        const startLoc = touch.getStartLocation();
        expect(startLoc.x).toBe(30);
        expect(startLoc.y).toBe(40);
    });

    test('start location does not change after setTouchInfo updates', () => {
        const touch = new Touch(30, 40, 0);
        touch.setTouchInfo(0, 100, 200);
        const startLoc = touch.getStartLocation();
        expect(startLoc.x).toBe(30);
        expect(startLoc.y).toBe(40);
    });

    test('getPreviousLocation returns the previous position', () => {
        const touch = new Touch(10, 20, 0);
        touch.setTouchInfo(0, 50, 60);
        const prevLoc = touch.getPreviousLocation();
        expect(prevLoc.x).toBe(10);
        expect(prevLoc.y).toBe(20);
    });

    test('getDelta returns difference between current and previous', () => {
        const touch = new Touch(10, 20, 0);
        touch.setTouchInfo(0, 50, 80);
        const delta = touch.getDelta();
        expect(delta.x).toBe(40);
        expect(delta.y).toBe(60);
    });

    test('getDelta with out parameter reuses object', () => {
        const touch = new Touch(10, 20, 0);
        touch.setTouchInfo(0, 30, 40);
        const out = new Vec2();
        const result = touch.getDelta(out);
        expect(result).toBe(out);
        expect(out.x).toBe(20);
        expect(out.y).toBe(20);
    });

    test('setPoint with x,y updates location', () => {
        const touch = new Touch(0, 0, 0);
        touch.setPoint(99, 88);
        expect(touch.getLocationX()).toBe(99);
        expect(touch.getLocationY()).toBe(88);
    });

    test('setPoint with Vec2 updates location', () => {
        const touch = new Touch(0, 0, 0);
        touch.setPoint(new Vec2(77, 66));
        expect(touch.getLocationX()).toBe(77);
        expect(touch.getLocationY()).toBe(66);
    });

    test('setPrevPoint with x,y updates previous location', () => {
        const touch = new Touch(10, 20, 0);
        touch.setPrevPoint(5, 10);
        const prev = touch.getPreviousLocation();
        expect(prev.x).toBe(5);
        expect(prev.y).toBe(10);
    });

    test('setPrevPoint with Vec2 updates previous location', () => {
        const touch = new Touch(10, 20, 0);
        touch.setPrevPoint(new Vec2(3, 7));
        const prev = touch.getPreviousLocation();
        expect(prev.x).toBe(3);
        expect(prev.y).toBe(7);
    });

    test('getStartLocation with out parameter', () => {
        const touch = new Touch(15, 25, 0);
        const out = new Vec2();
        const result = touch.getStartLocation(out);
        expect(result).toBe(out);
        expect(out.x).toBe(15);
        expect(out.y).toBe(25);
    });

    test('getPreviousLocation with out parameter', () => {
        const touch = new Touch(10, 20, 0);
        touch.setTouchInfo(0, 30, 40);
        const out = new Vec2();
        const result = touch.getPreviousLocation(out);
        expect(result).toBe(out);
        expect(out.x).toBe(10);
        expect(out.y).toBe(20);
    });

    test('multiple setTouchInfo calls track positions correctly', () => {
        const touch = new Touch(0, 0, 5);
        touch.setTouchInfo(5, 10, 20);
        touch.setTouchInfo(5, 30, 40);

        expect(touch.getLocationX()).toBe(30);
        expect(touch.getLocationY()).toBe(40);

        const prev = touch.getPreviousLocation();
        expect(prev.x).toBe(10);
        expect(prev.y).toBe(20);

        const start = touch.getStartLocation();
        expect(start.x).toBe(0);
        expect(start.y).toBe(0);
    });
});
