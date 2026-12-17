import { StyleSheet, Text, View, type ViewProps } from "react-native";
import { useState, useEffect } from "react";
import { useSQLiteContext } from 'expo-sqlite';
import * as colours from "@/constants/colours"
import { getVocabCurrent, getVocabTotal } from "@/database/databaseInit";
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';

export type VocabProgressBarComponentProps = ViewProps

export function VocabProgressBarComponent({style}: VocabProgressBarComponentProps) {
    const db = useSQLiteContext();

    const [vocabCurrent, setVocabCurrent] = useState(0);
    const [vocabTotal, setVocabTotal] = useState(0);
    const [loading, setLoading] = useState(true)

    useFocusEffect(
        useCallback(() => {
            async function fetchProgress() {
                try {
                    const [total, current] = await Promise.all([
                        getVocabTotal(db),
                        getVocabCurrent(db)
                    ]);

                    setVocabTotal(total);
                    setVocabCurrent(current);

                } catch (error) {
                    console.log("Error fetching progress:", error);
                } finally {
                    setLoading(false);
                }
            }

            fetchProgress();
        }, [db])
    );

    return (
        <View>
            <View>
                <Text>Vocab </Text>
                <View></View>
                <View>
                    <Text>{vocabCurrent} / {vocabTotal}</Text>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({

})