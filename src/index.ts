import type { TpPlugin } from 'tweakpane'
import { TweakpaneThumbnailListPlugin } from './plugin'
import pluginCss from './styles/plugin.scss?inline'

export const id = 'thumbnail-list'

// The annotation keeps css a local binding. The export-from form that unicorn/prefer-export-from
// suggests without it makes the bundled .d.ts import an unshipped chunk for the ?inline module.
// eslint-disable-next-line ts/no-unnecessary-type-annotations
export const css: string = pluginCss

export const plugins: TpPlugin[] = [TweakpaneThumbnailListPlugin]

export type { Thumbnail } from './controller'
export type { PluginInputParams } from './plugin'
