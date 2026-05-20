import axios from 'axios';

export class AuthService {
    async login(email: string, password: string): Promise<string> {
        console.log(`Logging in user: ${email}...`);
        // Mocked JWT for now
        return 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIxMjMiLCJPcmciOiJjb250ZW50YWkifQ';
    }

    async getCurrentUser(): Promise<any> {
        // Return mock user info
        return {
            id: '123',
            name: 'Content Architect',
            email: 'builder@contentai.com',
            org: 'AI Labs',
        };
    }
}

export const authService = new AuthService();
