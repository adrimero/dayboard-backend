const fs = require('fs');
const path = require('path');

const FILE = path.join(__dirname, '../data/state.json');

class StateRepository {
    read() {
        return JSON.parse(fs.readFileSync(FILE, 'utf-8'));
    }

    write(data) {
        // Actualizar timestamp por usuario
        if (data.dailyState) {
            Object.values(data.dailyState).forEach(ds => {
                ds.lastUpdate = Date.now();
            });
        }

        fs.writeFileSync(FILE, JSON.stringify(data, null, 2));
    }
}

module.exports = StateRepository;

/*
CAMBIO:
- lastUpdate ahora es coherente con dailyState por usuario
- No se rompe la estructura
*/