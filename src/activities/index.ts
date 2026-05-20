import { prisma } from '../lib/prisma.js';
import { trendService } from '../services/trend.service.js';
import { aiService } from '../services/ai.service.js';
import { mediaService } from '../services/media.service.js';
import { storageService } from '../services/storage.service.js';
import { renderService } from '../services/render.service.js';

export async function fetchTrendData(prompt: string): Promise<any> {
    console.log(`Fetching trend data for: ${prompt}`);
    const trends = await trendService.discoverTrends('all');
    return trends[0];
}

export async function generateScript(projectId: string, prompt: string, trendData: any): Promise<string> {
    console.log(`Generating script for project: ${projectId}`);
    return await aiService.generateScript(prompt, trendData);
}

export async function synthesizeVoice(projectId: string, script: string): Promise<string> {
    console.log(`Synthesizing voice for project: ${projectId}`);
    const audioBuffer = await mediaService.synthesizeVoice(script);
    const audioUrl = await storageService.uploadAsset(`audio/${projectId}-${Date.now()}.mp3`, audioBuffer, 'audio/mpeg');

    const asset = await prisma.asset.create({
        data: {
            projectId,
            name: 'Voiceover',
            type: 'AUDIO',
            url: audioUrl,
            metadata: { script },
        },
    });

    return asset.id;
}

export async function renderAsset(projectId: string, voiceAssetId: string): Promise<string> {
    console.log(`Rendering final video asset for project: ${projectId}`);

    // In a real scenario, we'd fetch the voiceAsset first and some intent data
    const videoPath = await renderService.renderVideo('HelloWorld', {
        titleText: 'Generated Video',
        titleColor: '#000000',
    });

    // Upload the rendered video to storage
    // (In local dev, we might just use the local path if needed, but storage is better)
    const videoUrl = await storageService.uploadAsset(`video/${projectId}-${Date.now()}.mp4`, videoPath, 'video/mp4');

    const asset = await prisma.asset.create({
        data: {
            projectId,
            name: 'Final Video',
            type: 'VIDEO',
            url: videoUrl,
            metadata: { voiceAssetId, videoPath },
        },
    });

    return asset.id;
}
