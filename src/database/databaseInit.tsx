import type { SQLiteDatabase } from 'expo-sqlite';
import { categoriesData } from './categories/categories';
import * as casa from '@/database/vocabulary/casa'

export async function databaseInit(db: SQLiteDatabase) {

    await db.execAsync(`
        PRAGMA journal_mode = WAL;
        PRAGMA foreign_keys = ON;

        DROP TABLE category;
        DROP TABLE vocabulary;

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

    let casaVocab = casa.data
    casaVocab.map((element, index) => (
        insertCasaVocab(db, element.category, element.spanish, element.english)
    ))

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

async function getCategoryID(db: SQLiteDatabase, category: string) {
    const result = await db.getFirstAsync<{ id: number }>(
        `SELECT id FROM category WHERE route = ?`,
        [category]
    );
    if (!result) {
        throw new Error(`id Category "${category}" not found`);
    }
    console.log(result.id)
    return result.id;
}

async function insertCasaVocab(db: SQLiteDatabase, category: string, spanish: string, english: string) {
    try {
        const categoryId = await getCategoryID(db, category);
        const result = await db.runAsync(
            `INSERT INTO vocabulary (category_id, spanish, english) VALUES (?, ?, ?)`,
            [categoryId, spanish, english] 
        );

        if (result.changes > 0) {
            console.log('Vocab inserted successfully!');
        }
    } catch (error) {
        console.log('Failed to insert vocab ', error)
    }
}