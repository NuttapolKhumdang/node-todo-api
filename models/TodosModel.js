module.exports = function todosModel(database) {
    database.exec(`CREATE TABLE IF NOT EXISTS todos(
    id INTEGER PRIMARY KEY,
    title TEXT NOT NULL,
    is_done INTEGER DEFAULT 0
) STRICT;`);
}