import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState} from 'react'
import { Pressable, Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { useSQLiteContext } from 'expo-sqlite';
import { getVocabByCategory, getCategoryName } from '@/database/databaseInit';
import { LoadingComponent } from '@/components/LoadingComponent';
import { CategoryTitleComponent } from '@/components/CategoryTitleComponent'
import { LinearGradient } from 'expo-linear-gradient';
import * as colours from '@/constants/colours';
import { FlagComponent } from '@/components/FlagComponent';

type Vocab = {
    spanish: string;
    english: string;
};

export default function VocabScreen() {
    const { path } = useLocalSearchParams<{ path: string }>();
    const db = useSQLiteContext();

    const [language, setLanguage] = useState<string>('english')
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

    const handleFlagPress = (lang: string) => {
        setLanguage(lang);
    }

    const mid = Math.ceil(vocab.length / 2);
    const firstCol = vocab.slice(0, mid);
    const secondCol = vocab.slice(mid);

    const vocabItemsFirst = firstCol.map((word, index) => (
        language === 'spanish' ? 
            <View key={index} style={styles.item}>
                <Text style={[styles.english, styles.hidden]}>{word.english}</Text>
                <Text style={styles.spanish}>{word.spanish}</Text>
            </View> : language === 'english' ?
            <View key={index} style={styles.item}>
                <Text style={styles.english}>{word.english}</Text>
                <Text style={[styles.spanish, styles.hidden]}>{word.spanish}</Text>
            </View> : 
            <View key={index} style={styles.item}>
                <Text style={styles.english}>{word.english}</Text>
                <Text style={styles.spanish}>{word.spanish}</Text>
            </View>
    ))

    const vocabItemsSecond = secondCol.map((word, index) => (
        language === 'spanish' ? 
            <View key={index} style={styles.item}>
                <Text style={[styles.english, styles.hidden]}>{word.english}</Text>
                <Text style={styles.spanish}>{word.spanish}</Text>
            </View> : language === 'english' ?
            <View key={index} style={styles.item}>
                <Text style={styles.english}>{word.english}</Text>
                <Text style={[styles.spanish, styles.hidden]}>{word.spanish}</Text>
            </View> : 
            <View key={index} style={styles.item}>
                <Text style={styles.english}>{word.english}</Text>
                <Text style={styles.spanish}>{word.spanish}</Text>
            </View>
    ))

    return (
        <View style={styles.main}>
            <CategoryTitleComponent path={path} title={vocabName}></CategoryTitleComponent>
            <View style={styles.flagContainer}>
                <Pressable onPress={() => handleFlagPress('spanish')}>
                    <FlagComponent path='spanish' selected={language === 'spanish'}></FlagComponent>
                </Pressable>
                <Pressable onPress={() => handleFlagPress('all')}>
                    <FlagComponent path='all' selected={language === 'all'}></FlagComponent>
                </Pressable>
                <Pressable onPress={() => handleFlagPress('english')}>
                    <FlagComponent path='english' selected={language === 'english'}></FlagComponent>
                </Pressable>
            </View>
            <View style={styles.scrollContainer}>
                <ScrollView>
                    {loading && <LoadingComponent message='Fetching vocab lists'></LoadingComponent>}
                    <View style={styles.vocabContainer}>
                        <View style={styles.listContainer}>{vocabItemsFirst}</View>
                        <View style={styles.listContainer}>{vocabItemsSecond}</View>
                    </View>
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
    flagContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        columnGap: 15,
        paddingTop: 15,
        paddingBottom: 5
    },
    scrollContainer: {
        flex: 1,
        width: "100%",
        paddingTop: 5
    },
    vocabContainer: {
        flex: 1,
        flexDirection: 'row', 
        justifyContent: 'space-between',
        padding: 10,
        columnGap: 10
    },
    listContainer: {
        
    },  
    item: {
        flex: 1,
        flexDirection: 'row', 
        justifyContent: 'flex-start',
        alignItems: 'center',
        paddingTop: 10,
        paddingBottom: 10
        // borderColor: colours.YELLOWUNSELECTED,
        // borderBottomWidth: 1
    },
    english: {
        fontSize: 14,
        color: colours.WHITEITEM,
        paddingLeft: 5,
        paddingRight: 2,
        width: 85,
        flexWrap: 'wrap'
    },
    spanish: {
        fontSize: 14,
        color: colours.ORANGEITEM,
        paddingLeft: 2,
        paddingRight: 5,
        width: 85,
        flexWrap: 'wrap'
    },
    hidden: {
        opacity: 0
    }
})