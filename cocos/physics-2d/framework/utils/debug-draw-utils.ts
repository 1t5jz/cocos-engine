/*
 Copyright (c) 2022-2023 Xiamen Yaji Software Co., Ltd.

 https://www.cocos.com/

 Permission is hereby granted, free of charge, to any person obtaining a copy
 of this software and associated documentation files (the "Software"), to deal
 in the Software without restriction, including without limitation the rights to
 use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies
 of the Software, and to permit persons to whom the Software is furnished to do so,
 subject to the following conditions:

 The above copyright notice and this permission notice shall be included in
 all copies or substantial portions of the Software.

 THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
 IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
 FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
 AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
 LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
 OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
 THE SOFTWARE.
*/

import { EDITOR_NOT_IN_PREVIEW } from 'internal:constants';
import { CCObjectFlags, Vec3, errorID } from '../../../core';
import { Node, find } from '../../../scene-graph';
import { director } from '../../../game';
import type { Graphics } from '../../../2d/components/graphics';

/**
 * @en Creates a debug draw graphics node for 2D physics visualization.
 * Shared between box2d and builtin physics backends.
 * @zh 为 2D 物理可视化创建调试绘图节点，供 box2d 和 builtin 物理后端共享。
 * @returns The created Graphics component, or null if creation failed.
 */
export function createPhysics2DDebugDrawNode (lineWidth: number): Graphics | null {
    if (EDITOR_NOT_IN_PREVIEW) return null;

    let canvas = find('Canvas');
    if (!canvas) {
        const scene = director.getScene();
        if (!scene) {
            return null;
        }
        canvas = new Node('Canvas');
        canvas.addComponent('cc.Canvas');
        canvas.parent = scene;
    }

    let node: Node | null = new Node('PHYSICS_2D_DEBUG_DRAW');
    node.hideFlags |= CCObjectFlags.DontSave;
    node.parent = canvas;
    node.worldPosition = Vec3.ZERO;

    let graphics: Graphics | null = null;
    try {
        graphics = node.addComponent('cc.Graphics') as Graphics;
        graphics.lineWidth = lineWidth;
    } catch (e: any) {
        errorID(4501, e.message as string);
        node.destroy();
        node = null;
    }

    return graphics;
}

/**
 * @en Ensures the debug graphics node is on top of its parent's children.
 * @zh 确保调试绘图节点在其父节点子节点列表的最上方。
 */
export function bringDebugGraphicsToTop (graphics: Graphics | null): void {
    if (graphics) {
        const parent = graphics.node.parent!;
        graphics.node.setSiblingIndex(parent.children.length - 1);
    }
}
