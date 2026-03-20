


const sqlite3 = require("sqlite3").verbose();
const db = new sqlite3.Database("./fleet.sqlite");

db.serialize(() => {
  db.all("SELECT name FROM sqlite_master WHERE type='table'", [], (err, tables) => {
    if (err) throw err;
    console.log("Tables:", tables.map(t => t.name));

    tables.forEach(({ name }) => {
      db.all(`SELECT * FROM ${name}`, [], (err, rows) => {
        if (err) throw err;
        console.log(`\nTable ${name}:`);
        console.table(rows);
      });
    });
  });
});