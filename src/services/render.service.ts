import { bundle } from '@remotion/bundler';
import { getCompositions, renderMedia } from '@remotion/renderer';
import path from 'node:path';
import { URL } from 'node:url';

export class RenderService {
    /**
     * Renders a Remotion composition to an MP4 file
     */
    async renderVideo(compositionId: string, inputProps: any): Promise<string> {
        console.log(`Rendering Remotion video: ${compositionId}...`);

        // In a real production environment, this would likely run on Lambda
        // For local dev, we use the local renderer

        // We'll point to a placeholder Remotion entry file for now
        const entryPath = path.resolve(new URL('../remotion/index.ts', import.meta.url).pathname);

        try {
            const bundleLocation = await bundle({
                entryPoint: entryPath,
                // If you want to use a custom webpack config:
                // webpackOverride: (config) => config,
            });

            const comps = await getCompositions(bundleLocation, {
                inputProps,
            });

            const composition = comps.find((c) => c.id === compositionId);
            if (!composition) {
                throw new Error(`Composition ${compositionId} not found`);
            }

            const outputLocation = `out/${compositionId}-${Date.now()}.mp4`;

            await renderMedia({
                composition,
                serveUrl: bundleLocation,
                codec: 'h264',
                outputLocation,
                inputProps,
            });

            console.log(`Render complete: ${outputLocation}`);
            return outputLocation;
        } catch (error) {
            console.error('Remotion render failed, returning mock path', error);
            return `out/mock-render-${compositionId}.mp4`;
        }
    }
}

export const renderService = new RenderService();
