import { prisma } from '../lib/prisma.js';
import { getTemporalClient } from '../lib/temporal.js';
import { GenerationWorkflow } from '../workflows/generation.workflow.js';

export const resolvers = {
    Query: {
        projects: () => prisma.project.findMany({ include: { assets: true, schedules: true, intents: true } }),
        project: (_: any, { id }: { id: string }) => prisma.project.findUnique({ where: { id }, include: { assets: true, schedules: true, intents: true } }),
        trendSignals: () => prisma.trendSignal.findMany(),
    },
    Mutation: {
        createProject: (_: any, { name, description, workspaceId }: { name: string; description?: string; workspaceId: string }) =>
            prisma.project.create({
                data: { name, description, workspaceId },
            }),
        updateProject: (_: any, { id, name, description, status }: { id: string; name?: string; description?: string; status?: any }) =>
            prisma.project.update({
                where: { id },
                data: { name, description, status },
            }),
        deleteProject: async (_: any, { id }: { id: string }) => {
            await prisma.project.delete({ where: { id } });
            return true;
        },
        createIntent: async (_: any, { projectId, prompt, config }: { projectId: string; prompt: string; config?: string }) => {
            const intent = await prisma.intent.create({
                data: { projectId, prompt, config: config ? JSON.parse(config) : undefined },
            });

            const client = await getTemporalClient();
            await client.workflow.start(GenerationWorkflow, {
                args: [projectId, prompt],
                taskQueue: 'generation-tasks',
                workflowId: `generation-${intent.id}`,
            });

            return intent;
        },
        createAsset: (_: any, { projectId, name, type, url, metadata }: { projectId: string; name: string; type: any; url?: string; metadata?: string }) =>
            prisma.asset.create({
                data: { projectId, name, type, url, metadata: metadata ? JSON.parse(metadata) : undefined },
            }),
        createSchedule: (_: any, { projectId, platform, scheduledAt }: { projectId: string; platform: string; scheduledAt: string }) =>
            prisma.schedule.create({
                data: { projectId, platform, scheduledAt: new Date(scheduledAt) },
            }),
    },
};
