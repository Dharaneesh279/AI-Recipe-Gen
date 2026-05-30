import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import pool from './config/db.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runMigration() {

    // Get dedicated client connection from pool
    const client = await pool.connect();

    try {
        console.log('Running DB migration');

        // Read schema.sql file
        const schemaPath = path.join(__dirname, 'config', 'schema.sql');

        const schemaSql = fs.readFileSync(schemaPath, 'utf8');

        // Execute SQL schema
        await client.query(schemaSql);

        console.log('DB migration completed');
        console.log('Tables Created:');
        console.log('   - users');
        console.log('   - user_preferences');
        console.log('   - pantry_items');
        console.log('   - recipes');
        console.log('   - recipe_ingredients');
        console.log('   - recipe_nutrition');
        console.log('   - meal_plans');
        console.log('   - shopping_list_items');

    } catch (error) {

        console.log('Migration Failed:', error.message);

        process.exit(1);

    } finally {

        // Release client back to pool
        client.release();

        // Close all pool connections
        await pool.end();
    }
}

runMigration();