const express = require('express');
const cors = require('cors');
const StateRepository = require('./repository/StateRepository');
const { connectDB } = require('./db');

const app = express();
const repo = new StateRepository();

app.use(cors());
app.use(express.json());

// =====================================================
// Asegurar estructura (MISMO CONTRATO DE SIEMPRE)
// =====================================================
function ensureStructure(data) {
    if (!data.users) data.users = {};

    if (!data.routines) {
        data.routines = {
            '1': { morning: [], afternoon: [], night: [] },
            '2': { morning: [], afternoon: [], night: [] }
        };
    }

    if (!data.dailyState) data.dailyState = {};

    ['1', '2'].forEach(id => {
        if (!data.dailyState[id]) {
            data.dailyState[id] = {
                doneBy: {},
                selectedBy: {},
                dayLocked: false,
                lastUpdate: Date.now()
            };
        }

        if (!data.dailyState[id].lastUpdate) {
            data.dailyState[id].lastUpdate = Date.now();
        }
    });

    if (!data.history) data.history = {};

    if (!data.goals) {
        data.goals = {
            individual: { '1': [], '2': [] },
            shared: []
        };
    }

    if (!data.goalsHistory) {
        data.goalsHistory = {
            '1': [],
            '2': []
        };
    }

    return data;
}

// =====================================================
// ESTADO GLOBAL
// =====================================================
app.get('/state', async (req, res) => {
    const data = ensureStructure(await repo.read());
    await repo.write(data);
    res.json(data);
});

app.post('/state', async (req, res) => {
    const data = ensureStructure(req.body);
    await repo.write(data);
    res.sendStatus(200);
});

// =====================================================
// USUARIOS
// =====================================================
app.post('/users', async (req, res) => {
    const { userId, name } = req.body;

    if (!userId || !name) {
        return res.status(400).json({ error: 'userId y name requeridos' });
    }

    const data = ensureStructure(await repo.read());
    data.users[userId] = { name: name.trim() };

    await repo.write(data);
    res.json({ ok: true });
});

// =====================================================
// METAS
// =====================================================
const {
    addGoal,
    editGoal,
    completeGoal
} = require('./services/goalsService');

app.post('/goals', async (req, res) => {
    const { userId, type, title, badge } = req.body;
    const data = ensureStructure(await repo.read());

    addGoal(data, { userId, type, title, badge });
    await repo.write(data);

    res.json({ ok: true });
});

app.put('/goals/:goalId', async (req, res) => {
    const { goalId } = req.params;
    const { userId, title } = req.body;
    const data = ensureStructure(await repo.read());

    editGoal(data, { userId, goalId, title });
    await repo.write(data);

    res.json({ ok: true });
});

app.post('/goals/:goalId/complete', async (req, res) => {
    const { goalId } = req.params;
    const { userId } = req.body;
    const data = ensureStructure(await repo.read());

    completeGoal(data, { userId, goalId });
    await repo.write(data);

    res.json({ ok: true });
});

// =====================================================
// HISTORIAL DE METAS
// =====================================================
app.get('/goals-history/:userId', async (req, res) => {
    const { userId } = req.params;
    const data = ensureStructure(await repo.read());

    res.json(data.goalsHistory[userId] || []);
});

// =====================================================
// ESTADÍSTICAS
// =====================================================
const { calculateStats } = require('./services/statsService');

app.get('/stats/:userId', async (req, res) => {
    const { userId } = req.params;
    const data = ensureStructure(await repo.read());

    if (!data.history || Object.keys(data.history).length === 0) {
        return res.json({
            totalDays: 0,
            validDays: 0,
            currentStreak: 0,
            completionRate: 0
        });
    }

    const stats = calculateStats(data.history, userId);
    res.json(stats);
});

// =====================================================
// ARRANQUE CONTROLADO
// =====================================================
const PORT = process.env.PORT || 3000;

connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log('🚀 Backend running on port', PORT);
        });
    })
    .catch(err => {
        console.error('❌ MongoDB connection failed', err);
    });
