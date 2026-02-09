const State = require('../models/State');

class StateRepository {

    async read() {
        let state = await State.findOne();

        if (!state) {
            state = await State.create({ data: {} });
        }

        return state.data;
    }

    async write(data) {
        // Actualizar timestamp por usuario
        if (data.dailyState) {
            Object.values(data.dailyState).forEach(ds => {
                ds.lastUpdate = Date.now();
            });
        }

        await State.findOneAndUpdate(
            {},
            { data },
            { upsert: true, new: true }
        );
    }
}

module.exports = StateRepository;
