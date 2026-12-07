import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState} from 'react'
import { Pressable, StyleSheet, Switch, Text, View, type ViewProps } from "react-native";
import { useSQLiteContext } from 'expo-sqlite';
import { getVocabByCategory } from '@/database/databaseInit';
import { Casa } from './Casa';

type Vocab = {
    spanish: string;
    english: string;
};

export default function VocabScreen() {
    const { path } = useLocalSearchParams<{ path: string }>();
    const db = useSQLiteContext();

        // let data;
    // let page;
    // if (path === "casa") {
    //     page = <Casa></Casa>
    // }

    const [vocab, setVocab] = useState<Vocab[]>([])
    useEffect(() => {
        async function fetchVocab() {
            try {
                //setLoading(true)
                const fetchedVocab = await getVocabByCategory(db, path);

                setVocab(fetchedVocab)
            } catch (error) {
                console.log(`Error fetching vocab: ${error}`)
            }
        }

        fetchVocab();
    })

    return (
        <View>
            {
                vocab.map((word, index) => (
                    <View key={index}>
                        <Text>{word.english} {word.spanish}</Text>
                    </View>
                ))
            }
        </View>
    );
}