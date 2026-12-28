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
import { ExerciseOverlayComponent } from '@/components/ExerciseOverlayComponent';
import { Vocab } from '@/types'

export default function VocabScreen() {
    const { path } = useLocalSearchParams<{ path: string }>();
    const db = useSQLiteContext();

    const [language, setLanguage] = useState<string>('all')
    const [vocab, setVocab] = useState<Vocab[]>([])
    const [vocabName, setVocabName] = useState<string>('')
    const [loading, setLoading] = useState(true)
    const [exerciseOverlay, setExerciseOverlay] = useState(false)
    const [selectedItem, setSelectedItem] = useState<Vocab>({spanish: '', english: ''})
    const [currentIndex, setCurrentIndex] = useState(0);
    const [currentArray, setCurrentArray] = useState<Vocab[]>([]);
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

    useEffect(() => {
        console.log("Selected item updated:", selectedItem);
    }, [selectedItem]);

    const handleFlagPress = (lang: string) => {
        setLanguage(lang);
    }

    const mid = Math.ceil(vocab.length / 2);
    const firstCol = vocab.slice(0, mid);
    const secondCol = vocab.slice(mid);

    const handleItemPress = (word: Vocab, firstArray: boolean, index: number) => {
        const selectedArray = firstArray ? firstCol : secondCol;
        setSelectedItem(word);
        setCurrentArray(selectedArray);
        setCurrentIndex(index);
        setExerciseOverlay(true);
        console.log("Selected Item:", word.english, word.spanish)
    };

    const displayNextWord = () => {
        const nextIndex = currentIndex + 1;

        if (nextIndex < currentArray.length) {
            setCurrentIndex(nextIndex);
            setSelectedItem(currentArray[nextIndex]);
        } else {
            setCurrentIndex(0);
            setSelectedItem(currentArray[0]);
        }
    };

    const vocabItemsFirst = firstCol.map((word, index) => (
        language === 'spanish' ? 
            <Pressable onPress={() => handleItemPress(word, true, index)} key={index}><View style={styles.item}>
                <Text style={[styles.english, styles.hidden]}>{word.english}</Text>
                <Text style={styles.spanish}>{word.spanish}</Text>
            </View></Pressable> : language === 'english' ?
            <Pressable onPress={() => handleItemPress(word, true, index)} key={index}><View style={styles.item}>
                <Text style={styles.english}>{word.english}</Text>
                <Text style={[styles.spanish, styles.hidden]}>{word.spanish}</Text>
            </View></Pressable> : 
            <Pressable onPress={() => handleItemPress(word, true, index)} key={index}><View style={styles.item}>
                <Text style={styles.english}>{word.english}</Text>
                <Text style={styles.spanish}>{word.spanish}</Text>
            </View></Pressable>
    ))

    const vocabItemsSecond = secondCol.map((word, index) => (
        language === 'spanish' ? 
            <Pressable onPress={() => handleItemPress(word, false, index)} key={index}><View style={styles.item}>
                <Text style={[styles.english, styles.hidden]}>{word.english}</Text>
                <Text style={styles.spanish}>{word.spanish}</Text>
            </View></Pressable> : language === 'english' ?
            <Pressable onPress={() => handleItemPress(word, false, index)} key={index}><View style={styles.item}>
                <Text style={styles.english}>{word.english}</Text>
                <Text style={[styles.spanish, styles.hidden]}>{word.spanish}</Text>
            </View></Pressable> : 
            <Pressable onPress={() => handleItemPress(word, false, index)} key={index}><View style={styles.item}>
                <Text style={styles.english}>{word.english}</Text>
                <Text style={styles.spanish}>{word.spanish}</Text>
            </View></Pressable>
    ))

    return (
        <View style={{ flex: 1 }}>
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
            {
                exerciseOverlay && (<ExerciseOverlayComponent word={selectedItem} spanish={language === 'spanish'} onClose={() => setExerciseOverlay(false)} onMoveOn={() => displayNextWord()}/>)
            }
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
        justifyContent: 'flex-start',
        padding: 10,
        columnGap: 10
    },
    listContainer: {
        flex: 1
    },  
    item: {
        flex: 1,
        flexDirection: 'row', 
        justifyContent: 'center',
        alignItems: 'center',
        marginTop: 5,
        marginBottom: 5,
        backgroundColor: colours.NAVYFOREGROUND,
        borderRadius: 15,
        height: 60,
        borderWidth: 1,
        borderColor: colours.ORANGEITEM
    },
    english: {
        fontSize: 14,
        color: colours.WHITEITEM,
        width: 85,
        flexWrap: 'wrap',
        textAlign: 'center'
    },
    spanish: {
        fontSize: 14,
        color: colours.ORANGEITEM,
        paddingLeft: 2,
        paddingRight: 2,
        width: 85,
        flexWrap: 'wrap',
        textAlign: 'center'
    },
    hidden: {
        opacity: 0
    }
})