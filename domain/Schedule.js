class Schedule {
    constructor(routine, dailyState) {
        this.routine = routine;
        this.dailyState = dailyState;
    }

    resetDay() {
        this.dailyState.doneBy = {};
        this.dailyState.selectedBy = {};
        this.dailyState.dayLocked = false;
    }
}

module.exports = Schedule;

/*
CAMBIO:
Separación total entre estructura y estado diario.
Nuevo día no toca la rutina.
*/