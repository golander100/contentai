import axios from 'axios';
import FormData from 'form-data';
import dotenv from 'dotenv';

dotenv.config();

export class MediaService {
    /**
     * Generates voiceover using ElevenLabs API
     */
    async synthesizeVoice(text: string, voiceId: string = '21m00Tcm4llvDq8ikWAM'): Promise<Buffer> {
        console.log(`Synthesizing voice with ElevenLabs for text: ${text.substring(0, 30)}...`);

        if (!process.env.ELEVENLABS_API_KEY) {
            console.warn('ELEVENLABS_API_KEY not found, returning mock buffer');
            return Buffer.from('mock-audio-content');
        }

        const response = await axios.post(
            `https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
            { text },
            {
                headers: {
                    'xi-api-key': process.env.ELEVENLABS_API_KEY,
                    'Content-Type': 'application/json',
                },
                responseType: 'arraybuffer',
            }
        );

        return Buffer.from(response.data);
    }

    /**
     * Generates avatar video using HeyGen API
     */
    async generateAvatarVideo(script: string, avatarId: string = 'josh_lite_20220901'): Promise<string> {
        console.log(`Generating avatar video with HeyGen...`);

        if (!process.env.HEYGEN_API_KEY) {
            console.warn('HEYGEN_API_KEY not found, returning mock video url');
            return 'https://storage.googleapis.com/mock-bucket/heygen-avatar.mp4';
        }

        const response = await axios.post(
            'https://api.heygen.com/v2/video/generate',
            {
                video_inputs: [
                    {
                        character: {
                            type: 'avatar',
                            avatar_id: avatarId,
                            avatar_style: 'normal',
                        },
                        voice: {
                            type: 'text',
                            input_text: script,
                            voice_id: 'en-US-Wavenet-A', // Default voice
                        },
                    },
                ],
                dimension: {
                    width: 1080,
                    height: 1920,
                },
            },
            {
                headers: {
                    'X-Api-Key': process.env.HEYGEN_API_KEY,
                    'Content-Type': 'application/json',
                },
            }
        );

        const videoId = response.data.data.video_id;
        console.log(`HeyGen video generation started: ${videoId}`);
        return videoId;
    }
}

export const mediaService = new MediaService();
