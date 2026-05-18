const { getDatabase, exec, closeDatabase } = require('../config/database');
const fs = require('fs');
const path = require('path');

/**
 * Initialize the SQLite database with schema
 */
async function initializeDatabase() {
    try {
        // Create database directory if it doesn't exist
        const dbDir = path.join(__dirname);
        if (!fs.existsSync(dbDir)) {
            fs.mkdirSync(dbDir, { recursive: true });
        }

        // Database file path
        const dbPath = path.join(dbDir, 'quiz_game.db');
        
        console.log('Initializing database at:', dbPath);

        // Get database connection
        const db = await getDatabase();
        
        // Read schema file
        const schemaPath = path.join(__dirname, 'schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        // Execute schema
        await exec(schema);

        console.log('✓ Database schema created successfully');
        console.log('✓ Sample data inserted');
        
        // Verify tables were created
        const { query } = require('../config/database');
        const tables = await query(`
            SELECT name FROM sqlite_master 
            WHERE type='table' 
            ORDER BY name
        `);

        console.log('\nCreated tables:');
        for (const table of tables) {
            if (table.name !== 'sqlite_sequence') {
                const countResult = await query(`SELECT COUNT(*) as count FROM ${table.name}`);
                console.log(`  - ${table.name} (${countResult[0].count} rows)`);
            }
        }

        // Close database connection
        closeDatabase();
        
        console.log('\n✓ Database initialization complete!');
        return true;

    } catch (error) {
        console.error('Error initializing database:', error);
        return false;
    }
}

// Run initialization if called directly
if (require.main === module) {
    initializeDatabase().then(() => {
        process.exit(0);
    }).catch(error => {
        console.error(error);
        process.exit(1);
    });
}

module.exports = { initializeDatabase };

// Made with Bob
