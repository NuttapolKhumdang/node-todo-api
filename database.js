const sqlite = require('node:sqlite');
const path = require('path');

function initialDatabase(...DatabaseModelFunc) {
    const database = getDatabase();

    for (let databaseFunc of DatabaseModelFunc) {
        console.log('intialDatabase', databaseFunc.name);
        databaseFunc(database);
    }
}

function getDatabase() {
    return new sqlite.DatabaseSync(path.resolve(__dirname, 'database.sqlite3'));
}

module.exports = {
    getDatabase,
    initialDatabase,
}