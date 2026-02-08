const { randomUUID } = require('crypto');

function addGoal(data, { userId, type, title, badge }) {
    const goal = {
        id: randomUUID(),
        title,
        badge,
        createdAt: Date.now()
    };

    if (type === 'shared') {
        data.goals.shared.push(goal);
    } else {
        data.goals.individual[userId].push(goal);
    }
}

function editGoal(data, { userId, goalId, title }) {
    const allGoals = [
        ...data.goals.shared,
        ...data.goals.individual[userId]
    ];

    const goal = allGoals.find(g => g.id === goalId);
    if (goal) {
        goal.title = title;
    }
}

function completeGoal(data, { userId, goalId }) {
    let goal;
    let type = 'individual';

    // buscar en compartidas
    const sharedIndex = data.goals.shared.findIndex(g => g.id === goalId);
    if (sharedIndex !== -1) {
        goal = data.goals.shared.splice(sharedIndex, 1)[0];
        type = 'shared';
    } else {
        const userGoals = data.goals.individual[userId];
        const idx = userGoals.findIndex(g => g.id === goalId);
        if (idx !== -1) {
            goal = userGoals.splice(idx, 1)[0];
        }
    }

    if (!goal) return;

    data.goalsHistory[userId].push({
        ...goal,
        type,
        completedAt: new Date().toISOString().slice(0, 10)
    });
}

module.exports = {
    addGoal,
    editGoal,
    completeGoal
};