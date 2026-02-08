function calculateStats(history, userId) {
    const dates = Object.keys(history).sort(); // orden cronológico

    let totalDays = 0;
    let validDays = 0;
    let currentStreak = 0;
    let tempStreak = 0;

    for (let i = dates.length - 1; i >= 0; i--) {
        const day = history[dates[i]][userId];
        if (!day) continue;

        totalDays++;

        if (day.validDay) {
            validDays++;
            tempStreak++;
            if (i === dates.length - 1 || tempStreak > currentStreak) {
                currentStreak = tempStreak;
            }
        } else {
            tempStreak = 0;
        }
    }

    const completionRate = totalDays === 0
        ? 0
        : Math.round((validDays / totalDays) * 100);

    return {
        totalDays,
        validDays,
        currentStreak,
        completionRate
    };
}

module.exports = { calculateStats };