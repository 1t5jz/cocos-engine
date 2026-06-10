
# 2D-Only Engine Configuration

This fork of Cocos Creator Engine is configured for **2D-only** development by default.
All 3D-related features are disabled out of the box, reducing build size and complexity.

## What Changed

The following features have been set to `"default": false` in `editor/engine-features/render-config.json`:

| Feature | Category | Description |
|---------|----------|-------------|
| `3d` | 3d | Core 3D module (meshes, materials, models) |
| `particle` | 3d | 3D particle system |
| `terrain` | 3d | Terrain rendering |
| `light-probe` | 3d | Light probe system |
| `primitive` | 3d | 3D primitive shapes (box, sphere, etc.) |
| `skeletal-animation` | animation | Skeletal animation (primarily used for 3D) |

The `3d` category itself is also set to `"default": false`.

Features that were already disabled remain unchanged:
`occlusion-query`, `geometry-renderer`, `debug-renderer`, `xr`.

## Enabled by Default (2D Features)

| Feature | Description |
|---------|-------------|
| `2d` | Core 2D rendering |
| `ui` | UI components (Button, Label, Layout, etc.) |
| `rich-text` | Rich text rendering |
| `mask` | Mask component |
| `graphics` | 2D graphics drawing |
| `ui-skew` | UI skew transform |
| `affine-transform` | Affine transform utilities |
| `particle-2d` | 2D particle system |
| `tiled-map` | Tiled map support |
| `spine` | Spine animation |
| `dragon-bones` | DragonBones animation |
| `intersection-2d` | 2D intersection detection |
| `physics-2d` | 2D physics (Box2D / builtin) |

General-purpose features also remain enabled:
`animation`, `audio`, `video`, `webview`, `tween`, `profiler`, `websocket`.

## Re-enabling 3D Features

If you need 3D features for a specific project, you can re-enable them in two ways:

### Via Cocos Creator Editor
1. Open **Project Settings** → **Feature Cropping**
2. Check the **3D** category or individual 3D features
3. Save and rebuild

### Via Configuration Files
Edit `editor/engine-features/render-config.json` and set `"default": true` for the features you need.

## Build-Time Constant

The `USE_3D` constant (defined in `cc.config.json`) is `false` by default.
When the `3d` feature is enabled, it is automatically overridden to `true`.
Code guarded by `USE_3D` checks will be tree-shaken out of 2D-only builds.
