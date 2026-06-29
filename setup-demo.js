import fs from 'fs';
import path from 'path';

async function setup() {
    try {
        console.log("Logging in as Super Admin...");
        const loginRes = await fetch('http://localhost:5000/api/auth/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                username: 'admin',
                password: 'Admin@SecurePass2026!'
            })
        });

        const loginData = await loginRes.json();
        if (!loginRes.ok) {
            throw new Error(`Login failed: ${loginData.message}`);
        }

        // Get cookie header
        const cookieHeader = loginRes.headers.get('set-cookie');
        if (!cookieHeader) {
            throw new Error('Failed to retrieve authentication cookie');
        }

        console.log("Onboarding Client...");
        const onboardRes = await fetch('http://localhost:5000/api/admin/clients/onboard', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Cookie': cookieHeader
            },
            body: JSON.stringify({
                name: 'Demo Blog API Client',
                email: 'demo@example.com',
                description: 'Client for running the demo blog API project',
                website: 'http://localhost:3002'
            })
        });

        const onboardData = await onboardRes.json();
        if (!onboardRes.ok) {
            throw new Error(`Client onboarding failed: ${onboardData.message}`);
        }

        const clientId = onboardData.data._id;
        console.log(`Client onboarded successfully. ID: ${clientId}`);

        console.log("Generating API Key...");
        const keyRes = await fetch(`http://localhost:5000/api/admin/clients/${clientId}/api/keys`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Cookie': cookieHeader
            },
            body: JSON.stringify({
                name: 'Demo API Key',
                description: 'Key used by the demo blog API client',
                environment: 'development'
            })
        });

        const keyData = await keyRes.json();
        if (!keyRes.ok) {
            throw new Error(`API Key generation failed: ${keyData.message}`);
        }

        const apiKey = keyData.data.keyValue;
        console.log(`API Key generated: ${apiKey}`);

        // Write the demo .env file
        const envPath = path.resolve('demo/code_architecture/.env');
        const envContent = `# Environment Configuration
PORT=3002
SERVICE_NAME=blog-api

# Monitoring Configuration (To be filled after onboarding)
MONITORING_API_KEY=${apiKey}
MONITORING_ENDPOINT=http://localhost:5000/api/hit
MONITORING_ENABLED=true

# Application Settings
NODE_ENV=development
`;

        fs.writeFileSync(envPath, envContent, 'utf8');
        console.log(`Successfully created demo .env at ${envPath}`);
        console.log("Setup complete!");
    } catch (err) {
        console.error("Error setting up demo client:", err);
    }
}

setup();
