
import Database from "better-sqlite3";
import path from "path";

const dbPath = path.join(process.cwd(), "gudeg.db");

const db = new Database(dbPath);

// Aktifkan foreign key
db.pragma("foreign_keys = ON");

export default db;
