import { StyleSheet, Text, View, type ViewProps } from "react-native";
import { useState, useEffect } from "react";
import { useSQLiteContext } from 'expo-sqlite';
import * as colours from "@/constants/colours"
import { getVocabCurrent, getVocabTotal } from "@/database/databaseInit";
import { useFocusEffect } from 'expo-router';
import { useCallback } from 'react';
import { ProgressBar } from "./ProgressBar";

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
        <View style={styles.container}>
            <View style={styles.progressBarContainer}>
                <ProgressBar progress={vocabCurrent/100}></ProgressBar>
            </View>
            <View style={styles.progressTextContainer}>
                <Text style={styles.progressText}>{vocabCurrent} / {vocabTotal}</Text>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'column',
        alignItems: 'center',
        width: '50%',
        margin: 10
    },
    progressBarContainer: {
        flex: 1,
        width: '100%'
    },
    progressText: {
        color: colours.WHITEITEM
    },
    progressTextContainer: {
        margin: 10
    }
})