import * as SQLite from "expo-sqlite";

const db = SQLite.openDatabaseSync("friends.db");

export const initDB = () => {
  db.execSync(`
    CREATE TABLE IF NOT EXISTS friends (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      phone TEXT,
      email TEXT
    );
  `);
};

export const insertFriend = (name: string, phone: string, email: string) => {
  db.runSync(
    "INSERT INTO friends (name, phone, email) VALUES (?, ?, ?);",
    [name, phone, email]
  );
};

export const getAllFriends = () => {
  const result = db.getAllSync("SELECT * FROM friends;");
  return result;
};