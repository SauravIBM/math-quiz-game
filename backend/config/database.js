const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');

let db = null;
let SQL = null;

/**
 * Initialize SQL.js
 */
async function initSQL() {
    if (!SQL) {
        SQL = await initSqlJs();
    }
    return SQL;
}

/**
 * Get database connection (singleton pattern)
 */
async function getDatabase() {
    if (!db) {
        await initSQL();
        const dbPath = path.join(__dirname, '../database/quiz_game.db');
        
        try {
            // Try to load existing database
            const buffer = fs.readFileSync(dbPath);
            db = new SQL.Database(buffer);
            console.log('Database connection established (loaded from file)');
        } catch (error) {
            // Create new database if file doesn't exist
            db = new SQL.Database();
            console.log('Database connection established (new database)');
        }
    }
    return db;
}

/**
 * Save database to file
 */
async function saveDatabase() {
    if (db) {
        const dbPath = path.join(__dirname, '../database/quiz_game.db');
        const data = db.export();
        const buffer = Buffer.from(data);
        fs.writeFileSync(dbPath, buffer);
    }
}

/**
 * Close database connection
 */
function closeDatabase() {
    if (db) {
        saveDatabase();
        db.close();
        db = null;
        console.log('Database connection closed');
    }
}

/**
 * Execute a query with parameters
 */
async function query(sql, params = []) {
    const database = await getDatabase();
    const stmt = database.prepare(sql);
    stmt.bind(params);
    
    const results = [];
    while (stmt.step()) {
        results.push(stmt.getAsObject());
    }
    stmt.free();
    
    await saveDatabase();
    return results;
}

/**
 * Execute a single row query
 */
async function queryOne(sql, params = []) {
    const database = await getDatabase();
    const stmt = database.prepare(sql);
    stmt.bind(params);
    
    let result = null;
    if (stmt.step()) {
        result = stmt.getAsObject();
    }
    stmt.free();
    
    return result;
}

/**
 * Execute an insert/update/delete query
 */
async function execute(sql, params = []) {
    const database = await getDatabase();
    const stmt = database.prepare(sql);
    stmt.bind(params);
    stmt.step();
    stmt.free();
    
    await saveDatabase();
    
    // Return info object similar to better-sqlite3
    return {
        changes: database.getRowsModified(),
        lastInsertRowid: database.exec("SELECT last_insert_rowid() as id")[0]?.values[0]?.[0] || 0
    };
}

/**
 * Execute multiple statements in a transaction
 */
async function transaction(callback) {
    const database = await getDatabase();
    
    try {
        database.run('BEGIN TRANSACTION');
        await callback();
        database.run('COMMIT');
        await saveDatabase();
    } catch (error) {
        database.run('ROLLBACK');
        throw error;
    }
}

/**
 * Execute raw SQL (for initialization)
 */
async function exec(sql) {
    const database = await getDatabase();
    database.run(sql);
    await saveDatabase();
}

module.exports = {
    getDatabase,
    closeDatabase,
    query,
    queryOne,
    execute,
    transaction,
    exec,
    saveDatabase
};

// Made with Bob
