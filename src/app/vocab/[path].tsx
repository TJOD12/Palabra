import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState} from 'react'
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSQLiteContext } from 'expo-sqlite';
import { getVocabByCategory, getCategoryName } from '@/database/databaseInit';
import { LoadingComponent } from '@/components/LoadingComponent';
import { CategoryTitleComponent } from '@/components/CategoryTitleComponent'
import { LinearGradient } from 'expo-linear-gradient';
import * as colours from '@/constants/colours';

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
        <View style={styles.main}>
            <CategoryTitleComponent path={path} title={vocabName}></CategoryTitleComponent>
            <View style={styles.scrollContainer}>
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
        </View>
    );
}

const styles = StyleSheet.create({
    main: {
        flex: 1,
        alignItems: "center",
        backgroundColor: colours.NAVYBACKGROUND
    },
    scrollContainer: {
        flex: 1,
        width: "100%",
        paddingTop: 20
    }
})