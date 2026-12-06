import type { SQLiteDatabase } from 'expo-sqlite';
import { categoriesData } from './categories/categories';

export async function databaseInit(db: SQLiteDatabase) {

    await db.execAsync(`
        PRAGMA journal_mode = WAL;
        PRAGMA foreign_keys = ON;

        CREATE TABLE IF NOT EXISTS category (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            route TEXT NOT NULL
        );

        CREATE TABLE IF NOT EXISTS vocabulary (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            category_id INTEGER NOT NULL,
            spanish TEXT NOT NULL,
            english TEXT NOT NULL,
            FOREIGN KEY (category_id) REFERENCES category(id)
        );
    `);

    let categories = categoriesData
    categories.map((element, index) => (
        insertCategory(db, element.name, element.category)
    ));
}

async function insertCategory(db: SQLiteDatabase, name: string, category: string): Promise<void> {
    try {
        const result = await db.runAsync(
            `INSERT INTO category (name, route) VALUES (?, ?)`,
            [name, category] 
        );

        if (result.changes > 0) {
            console.log('Category inserted successfully!');
        }
    } catch (error) {
        console.log('Failed to insert category ', error)
    }
}