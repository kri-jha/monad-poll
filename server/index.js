import express from 'express';
import sqlite3 from 'sqlite3';
import cors from 'cors';
import bodyParser from 'body-parser';
import { open } from 'sqlite';

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Database connection
const dbPromise = open({
    filename: './polls.db',
    driver: sqlite3.Database
});

// Initialize Database
async function initDb() {
    const db = await dbPromise;
    await db.exec(`
    CREATE TABLE IF NOT EXISTS polls (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      question TEXT NOT NULL,
      creator TEXT NOT NULL,
      created_at INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS options (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      poll_id INTEGER NOT NULL,
      text TEXT NOT NULL,
      vote_count INTEGER DEFAULT 0,
      FOREIGN KEY (poll_id) REFERENCES polls (id)
    );

    CREATE TABLE IF NOT EXISTS votes (
      poll_id INTEGER NOT NULL,
      user_id TEXT NOT NULL,
      option_index INTEGER NOT NULL,
      PRIMARY KEY (poll_id, user_id),
      FOREIGN KEY (poll_id) REFERENCES polls (id)
    );
  `);
    console.log('Database initialized');
}

initDb();

// Routes

// Get all polls
app.get('/api/polls', async (req, res) => {
    try {
        const db = await dbPromise;
        const polls = await db.all('SELECT * FROM polls ORDER BY created_at DESC');

        // Fetch options for each poll
        const pollsWithOptions = await Promise.all(polls.map(async (poll) => {
            const options = await db.all('SELECT text, vote_count FROM options WHERE poll_id = ? ORDER BY id', poll.id);

            // Calculate total votes
            const totalVotes = options.reduce((sum, opt) => sum + opt.vote_count, 0);

            return {
                pollId: poll.id,
                question: poll.question,
                options: options.map(o => o.text),
                voteCounts: options.map(o => o.vote_count),
                creator: poll.creator,
                isActive: true, // Always active for now
                createdAt: poll.created_at,
                totalVotes
            };
        }));

        res.json(pollsWithOptions);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Get single poll
app.get('/api/polls/:id', async (req, res) => {
    try {
        const db = await dbPromise;
        const pollId = req.params.id;
        const poll = await db.get('SELECT * FROM polls WHERE id = ?', pollId);

        if (!poll) {
            return res.status(404).json({ error: 'Poll not found' });
        }

        const options = await db.all('SELECT text, vote_count FROM options WHERE poll_id = ? ORDER BY id', pollId);
        const totalVotes = options.reduce((sum, opt) => sum + opt.vote_count, 0);

        const formattedPoll = {
            pollId: poll.id,
            question: poll.question,
            options: options.map(o => o.text),
            voteCounts: options.map(o => o.vote_count),
            creator: poll.creator,
            isActive: true,
            createdAt: poll.created_at,
            totalVotes
        };

        res.json(formattedPoll);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Create poll
app.post('/api/polls', async (req, res) => {
    const { question, options, creator } = req.body;

    if (!question || !options || options.length < 2) {
        return res.status(400).json({ error: 'Invalid poll data' });
    }

    try {
        const db = await dbPromise;
        const result = await db.run(
            'INSERT INTO polls (question, creator, created_at) VALUES (?, ?, ?)',
            question, creator || 'Anonymous', Date.now()
        );

        const pollId = result.lastID;

        const optionPromises = options.map(optText => {
            return db.run('INSERT INTO options (poll_id, text) VALUES (?, ?)', pollId, optText);
        });

        await Promise.all(optionPromises);

        res.status(201).json({ pollId, message: 'Poll created successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Vote
app.post('/api/polls/:id/vote', async (req, res) => {
    const pollId = req.params.id;
    const { optionIndex, userId } = req.body;

    if (optionIndex === undefined || !userId) {
        return res.status(400).json({ error: 'Missing optionIndex or userId' });
    }

    try {
        const db = await dbPromise;

        // Check if user already voted
        const existingVote = await db.get('SELECT * FROM votes WHERE poll_id = ? AND user_id = ?', pollId, userId);
        if (existingVote) {
            return res.status(403).json({ error: 'User already voted on this poll' });
        }

        // Get option ID
        const options = await db.all('SELECT id FROM options WHERE poll_id = ? ORDER BY id', pollId);
        if (!options[optionIndex]) {
            return res.status(404).json({ error: 'Option not found' });
        }
        const optionId = options[optionIndex].id;

        // Record vote
        await db.run('INSERT INTO votes (poll_id, user_id, option_index) VALUES (?, ?, ?)', pollId, userId, optionIndex);

        // Update count
        await db.run('UPDATE options SET vote_count = vote_count + 1 WHERE id = ?', optionId);

        res.json({ message: 'Vote cast successfully' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
