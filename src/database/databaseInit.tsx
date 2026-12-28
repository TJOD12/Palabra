import type { SQLiteDatabase } from 'expo-sqlite';
import { categoriesData } from './categories/categories';
import * as data from '@/database/vocabulary/data'
import { VocabCardComponentProps } from '@/components/VocabCardComponent';
import { Vocab } from '@/types';
import { defaultTabsSlotRender } from 'expo-router/build/ui/TabSlot.js';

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
            learned INTEGER NOT NULL DEFAULT 0,
            FOREIGN KEY (category_id) REFERENCES category(id)
        );
    `);

    if (await isEmpty(db)) {
        let categories = categoriesData
        await Promise.all(
            categories.map(element =>
                insertCategory(db, element.name, element.category)
            )
        );

        let vocabLists = [data.casa, data.comida, data.cuerpo, data.entorno, data.animales, data.color, data.trabajo, data.enfermo, data.paises]
        for (let list of vocabLists) {
            await Promise.all (
                list.map(element =>
                    insertVocab(db, element.category, element.spanish, element.english)
                )
            );
        }
    }
}

async function isEmpty(db: SQLiteDatabase) {
    try {
        const result = await db.getFirstAsync<{ count: number }>(
            `SELECT COUNT(*) as count FROM category`
        );

        if (result?.count === 0) {
            return true;
        } else {
            console.log('Table is populated');
            return false;
        }
    } catch (error) {
        console.log('Failed to check table populated: ', error);
        return false;
    }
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
    return result.id;
}

export async function getCategoryName(db: SQLiteDatabase, path: string) {
    const result = await db.getFirstAsync<{ name: string }>(
        `SELECT name FROM category WHERE route = ?`,
        [path]
    );
    if (!result) {
        throw new Error(`id Category name "${path}" not found`);
    }
    return result.name
}


async function insertVocab(db: SQLiteDatabase, category: string, spanish: string, english: string) {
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

export async function getVocabByCategory(db: SQLiteDatabase, category: string) {
    const categoryId = await getCategoryID(db, category);
    const result = await db.getAllAsync<{ spanish: string; english: string }>(
        `SELECT spanish, english FROM vocabulary WHERE category_id = ?`,
        [categoryId]
    );
    
    return result;
}

export async function getVocabWord(db: SQLiteDatabase, word: Vocab) { 
    const result = await db.getFirstAsync<{ id: number }>(
        `SELECT id FROM vocabulary WHERE spanish = ? AND english = ?`,
        [word.spanish, word.english]
    );
    if (!result) {
        throw new Error(`Couldn't get id for this word "${word}"`);
    }
    return result.id
}

export async function getVocabTotal(db: SQLiteDatabase) {
    const result = await db.getAllAsync<{ spanish: string; english: string }>(
        `SELECT spanish, english FROM vocabulary`
    );

    return result.length;
}

export async function setVocabLearned(db: SQLiteDatabase, word: Vocab) {
    try {
        const id = await getVocabWord(db, word);
        const result =  await db.runAsync(
            `UPDATE vocabulary SET learned = 1 WHERE id = ?`,
            [id]
        );
        console.log("Successfully updated to learned: ", word)
    } catch(error) {
        console.log("failed to update word as learned")
    }
}

export async function getVocabCurrent(db: SQLiteDatabase) {
    const result = await db.getAllAsync<{ spanish: string; english: string }>(
        `SELECT spanish, english FROM vocabulary WHERE learned = 1`
    );

    return result.length;
}

// export async function checkVocabAnswer(db: SQLiteDatabase, userInput: string, spanish: boolean, word: Vocab) {
//     // If span ish is set to true, then the user input will be english so we must fetch the english of that spanish word and compare to the user input
//     if (spanish) {
//         try {
//             const result = await db.getFirstAsync<{ english: string }>(
//                 `SELECT english FROM vocabulary WHERE english = ?`,
//                 []
//             );
//             return result?.english === userInput;
//         } catch (error) {
//             console.log('Failed to check word ', error)
//         }
//     } else {
//         try {
//             const result = await db.getFirstAsync<{ english: string }>(
//                 `SELECT id FROM vocabulary WHERE english LIKE '%?%'`,
//                 [word]
//             );
//             return result?.english
//         } catch (error) {
//             console.log('Failed to check word ', error)
//         }
//     }
// }