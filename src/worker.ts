import { Worker } from '@temporalio/worker';
import * as activities from './activities/index.js';
import { URL } from 'node:url';

async function run() {
    const worker = await Worker.create({
        workflowsPath: new URL('./workflows/generation.workflow.ts', import.meta.url).pathname,
        activities,
        taskQueue: 'generation-tasks',
    });

    console.log('Worker started');
    await worker.run();
}

run().catch((err) => {
    console.error(err);
    process.exit(1);
});
