import { Connection, Client } from '@temporalio/client';
import dotenv from 'dotenv';

dotenv.config();

const temporalAddress = process.env.TEMPORAL_ADDRESS || 'localhost:7233';

let client: Client | null = null;

export async function getTemporalClient(): Promise<Client> {
    if (client) return client;

    const connection = await Connection.connect({ address: temporalAddress });
    client = new Client({
        connection,
    });

    return client;
}
