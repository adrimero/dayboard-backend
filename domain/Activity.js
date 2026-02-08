class Activity {
    constructor({ id, text, type, block, options = [] }) {
        this.id = id;
        this.text = text;
        this.type = type;
        this.block = block;
        this.options = options;
    }
}

module.exports = Activity;

/*
CAMBIO:
- Eliminado JSON mal pegado
- Entidad de dominio pura
*/