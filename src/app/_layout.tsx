import { Stack } from "expo-router";
import { SQLiteProvider } from 'expo-sqlite'
import { databaseInit } from "@/database/databaseInit";

export default function RootLayout() {
  return (
    <SQLiteProvider databaseName='palabra.db' onInit={databaseInit} >
      <Stack />
    </SQLiteProvider>
  );
}
