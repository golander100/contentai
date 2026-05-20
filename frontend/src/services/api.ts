import axios from 'axios';

export const triggerIntent = async (projectId: string, prompt: string, config?: any) => {
    const query = `
        mutation CreateIntent($projectId: String!, $prompt: String!, $config: String) {
            createIntent(projectId: $projectId, prompt: $prompt, config: $config) {
                id
                prompt
            }
        }
    `;

    const response = await axios.post('/graphql', {
        query,
        variables: {
            projectId,
            prompt,
            config: config ? JSON.stringify(config) : undefined,
        },
    });

    return response.data.data.createIntent;
};
