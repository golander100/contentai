import { proxyActivities } from '@temporalio/workflow';
import type * as activities from '../activities/index.js';

const { fetchTrendData, generateScript, synthesizeVoice, renderAsset } = proxyActivities<typeof activities>({
    startToCloseTimeout: '10 minutes',
});

export async function GenerationWorkflow(projectId: string, prompt: string): Promise<string> {
    // 1. Fetch trend intelligence data
    const trendData = await fetchTrendData(prompt);

    // 2. Generate script using LLM
    const script = await generateScript(projectId, prompt, trendData);

    // 3. Synthesize voice (mocked initially)
    const voiceAssetId = await synthesizeVoice(projectId, script);

    // 4. Render asset stub
    const assetId = await renderAsset(projectId, voiceAssetId);

    return assetId;
}
