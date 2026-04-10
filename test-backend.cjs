// Simple test script for backend
const http = require('http');

function request(options, data) {
    return new Promise((resolve, reject) => {
        const req = http.request(options, (res) => {
            let body = '';
            res.on('data', (chunk) => body += chunk);
            res.on('end', () => resolve({ status: res.statusCode, body: JSON.parse(body || '{}') }));
        });
        req.on('error', reject);
        if (data) req.write(JSON.stringify(data));
        req.end();
    });
}

async function runTests() {
    try {
        console.log('1. Creating Poll...');
        const createRes = await request({
            hostname: 'localhost',
            port: 3000,
            path: '/api/polls',
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, {
            question: 'Test Poll',
            options: ['A', 'B'],
            creator: 'Tester'
        });
        console.log('Result:', createRes.body);

        if (!createRes.body.pollId) throw new Error('Failed to create poll');
        const pollId = createRes.body.pollId;

        console.log('\n2. Fetching Polls...');
        const listRes = await request({
            hostname: 'localhost',
            port: 3000,
            path: '/api/polls',
            method: 'GET'
        });
        console.log('Polls found:', listRes.body.length);

        console.log('\n3. Voting...');
        const voteRes = await request({
            hostname: 'localhost',
            port: 3000,
            path: `/api/polls/${pollId}/vote`,
            method: 'POST',
            headers: { 'Content-Type': 'application/json' }
        }, {
            optionIndex: 0,
            userId: 'test_user_1'
        });
        console.log('Result:', voteRes.body);

        console.log('\n✅ BACKEND VERIFICATION SUCCESSFUL');
    } catch (err) {
        console.error('\n❌ VERIFICATION FAILED:', err);
    }
}

// Wait for server to start
setTimeout(runTests, 1000);
