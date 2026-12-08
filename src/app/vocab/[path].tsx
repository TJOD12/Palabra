import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState} from 'react'
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { useSQLiteContext } from 'expo-sqlite';
import { getVocabByCategory, getCategoryName } from '@/database/databaseInit';
import { LoadingComponent } from '@/components/LoadingComponent';

type Vocab = {
    spanish: string;
    english: string;
};

export default function VocabScreen() {
    const { path } = useLocalSearchParams<{ path: string }>();
    const db = useSQLiteContext();

    const [vocab, setVocab] = useState<Vocab[]>([])
    const [vocabName, setVocabName] = useState<string>('')
    const [loading, setLoading] = useState(true)
    useEffect(() => {
        async function fetchVocab() {
            try {
                //setLoading(true)
                const fetchedVocab = await getVocabByCategory(db, path);

                setVocab(fetchedVocab)
            } catch (error) {
                console.log(`Error fetching vocab: ${error}`)
            } finally {
                setLoading(false);
            }
        }
        fetchVocab();
    }, [db, path]);

    useEffect(() => {
        async function fetchVocabCategoryName() {
            try {
                //setLoading(true)
                const fetchedName = await getCategoryName(db, path);

                setVocabName(fetchedName);
            } catch (error) {
                console.log(`Error fetching category name: ${error}`)
            } finally {
                setLoading(false);
            }
        }
        fetchVocabCategoryName();
    }, [db, path]);

    return (
        <View>
            <View style={styles.titleContainer}>
                <Text style={styles.titleText}>{ vocabName }</Text>
            </View>
            <ScrollView>
                {loading && <LoadingComponent message='Fetching vocab lists'></LoadingComponent>}
                {
                    vocab.map((word, index) => (
                        <View key={index}>
                            <Text>{word.english} {word.spanish}</Text>
                        </View>
                    ))
                }
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    titleContainer: {
        justifyContent: "center",
        alignItems: "center",
        padding: 20
    },
    titleText: {
        fontSize: 38,
        fontWeight: 'bold'
    }
})