import {useEffect, useState } from 'react';
import { Image, Keyboard, Pressable, StyleSheet, Text, TextInput, View, type ViewProps } from "react-native";
import { useSQLiteContext } from 'expo-sqlite';
import * as colours from '@/constants/colours';
import { Vocab } from '@/types'
import { setVocabLearned } from '@/database/databaseInit';
import { useAudioPlayer } from 'expo-audio';

export type ExerciseOverlayComponentProps = ViewProps & {
    word: Vocab,
    spanish: boolean,
    onClose: () => void,
    onMoveOn: () => void
}

export function ExerciseOverlayComponent({word, spanish, onClose, onMoveOn}: ExerciseOverlayComponentProps) {
    const db = useSQLiteContext();

    const [answer, setAnswer] = useState('');
    const [keyboardOpen, setKeyboardOpen] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);

    useEffect(() => {
        const moveUp = Keyboard.addListener('keyboardDidShow', () => {
            setKeyboardOpen(true);
        })

        const moveDown = Keyboard.addListener('keyboardDidHide', () => {
            setKeyboardOpen(false);
        })

        return () => {
            moveUp.remove();
            moveDown.remove();
        };
    }, []);

    const displayExercise = (spanish: boolean) => {
        return spanish ? 
        <View>
            <View style={styles.titleContainer}>
                <Text style={styles.titleText}>Ejercicio</Text>
            </View>
            <View style={styles.translateTextContainer}>
                <Text style={styles.translateText}>Traduce la siguiente palabra</Text>
            </View>
            <View style={styles.exerciseLine}>
                <Text style={styles.inputBoxLabel}>"{ word.spanish }" </Text>
                <TextInput placeholder="inglés..." value={answer} onChangeText={setAnswer} style={styles.inputBox}></TextInput>
            </View>
        </View> :
        <View>
            <View style={styles.titleContainer}>
                <Text style={styles.titleText}>Exercise</Text>
            </View>
            <View style={styles.translateTextContainer}>
                <Text style={styles.translateText}>Translate the following word</Text>
            </View>
            <View style={styles.exerciseLine}>
                <Text style={styles.inputBoxLabel}>"{ word.english }" </Text>
                <TextInput placeholder="spanish..." value={answer} onChangeText={setAnswer} style={styles.inputBox}></TextInput>
            </View>
        </View>
    }

    const handleCheckRequest = (userInput: string) => {
        if (isCorrect) {
            onMoveOn();
            setIsCorrect(false);
        } else {
            if (spanish) {
                if (userInput.toLowerCase().trim() === word.english.toLowerCase()) {
                    console.log('correct')
                    setVocabLearned(db, word);
                    setIsCorrect(true);
                } else {
                    console.log('incorrect')
                    setIsCorrect(false);
                }
            } else {
                if (userInput.toLowerCase().trim() === word.spanish.toLowerCase()) {
                    console.log('correct')
                    setVocabLearned(db, word);
                    setIsCorrect(true);
                } else {
                    console.log('incorrect', userInput.toLowerCase(), word.english.toLowerCase())
                    setIsCorrect(false);
                }
            }
            setAnswer("");
        }
    }

    //////////////////// Audio stuff //////////////////// 
    const audioPlayer = useAudioPlayer(null);

    const audioFilesSpanish = require.context(
        '../assets/audio/spanish',
        false,
        /\.mp3$/
    );

    const audioFilesEnglish = require.context(
        '../assets/audio/english',
        false,
        /\.mp3$/
    );

    const playAudio = (word: Vocab) => {
        console.log("Playing audio for this: ", word);
        //let filePath = spanish ? audioFilesSpanish : audioFilesEnglish;
        let filePath;
        let key;
        if (spanish) {
            filePath = audioFilesSpanish
            key = `./${word.spanish}.mp3`;
        } else {
            filePath = audioFilesEnglish
            key = `./${word.english}.mp3`;
        }

        if (!filePath.keys().includes(key)) {
            console.log("Audio file not found:", key);
            console.log(filePath.keys())
            return;
        }

        const resolvedFile = filePath(key);

        audioPlayer.replace(resolvedFile);
        audioPlayer.play();
    }
    //////////////////// //////////////////// //////////////////// 

    const feedbackMessage = 
        isCorrect === null ? '' :
        isCorrect ? '¡Correcto!' :
        '¡Incorrecto!';

    return (
        <View style={styles.main}>
            <View style={[styles.exerciseCard, { marginBottom: keyboardOpen ? 100 : 0 }]}>
                <View style={styles.xContainer}>
                    <Pressable onPress={onClose}>
                        <Text style={styles.xText}>✕</Text>
                    </Pressable>
                </View>
                { !isCorrect && (
                    <View style={styles.exerciseBody} >
                        {displayExercise(spanish)}
                    </View>
                )}
                { isCorrect && (
                    <View style={styles.successContainer} >
                        <View style={styles.titleContainer}>
                            <Text style={styles.titleText}>{feedbackMessage}</Text>
                        </View>
                        <View style={styles.translateTextContainer}>
                            <Text style={styles.correctAnswerLabel}>{spanish ? word.english : word.spanish}</Text>
                        </View>
                        <View>
                            <Text style={styles.translateText}>"{word.spanish}" = "{word.english}"</Text>
                        </View>
                    </View>
                )}
                <View style={styles.checkAudioButtons}>
                    <Pressable onPress={() => playAudio(word)}>
                        <View style={[styles.checkButton, isCorrect === true && styles.disappear]}>
                            <Text style={styles.checkButtonText}>Audio</Text>
                            <Image
                                source={require('../assets/images/audio.png')}
                                style={styles.audioImage}
                                resizeMode="cover"
                            />
                        </View>
                    </Pressable>
                    <Pressable onPress={() => handleCheckRequest(answer)}>
                        <View style={[styles.checkButton, isCorrect === true && styles.correct]}>
                            <Text style={styles.checkButtonText}>{isCorrect ? 'Next word →' : 'Check!'}</Text>
                        </View>
                    </Pressable>
                </View>
            </View>
        </View>
    )}

    const styles = StyleSheet.create({
        main: {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 20,
            elevation: 20,
            backgroundColor: 'rgba(42, 4, 94, 0.9)',
            justifyContent: 'center',
            alignItems: 'center',
        }, 
        xContainer: {
            justifyContent: 'center',
            alignItems: 'flex-end',
            paddingTop: 5
        },
        xText: {
            position: 'absolute',
            fontSize: 25,
            color: colours.ORANGEITEM,
            fontWeight: 'bold',
        },
        titleContainer: {
            justifyContent: 'center',
            alignItems: 'center',
            padding: 5,
            paddingBottom: 5
        },
        translateText: {
            color: colours.GREYITEM
        },
        translateTextContainer: {
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 10,
            marginBottom: 10
        },
        exerciseCard: {
            width: '80%',
            height: '35%',
            paddingLeft: 35,
            paddingRight: 35, 
            borderWidth: 2,
            borderColor: colours.ORANGEITEM,
            borderRadius: 16,
            backgroundColor: colours.WHITEITEM
        },
        titleText: {
            fontSize: 25
        },
        exerciseBody: {
            marginTop: 10,
            marginBottom: 10,
        },
        spanish: {

        },
        exerciseLine: {
            flexDirection: 'column', 
            alignItems: 'center',
            gap: 20,
            width: '100%'
        },
        checkAudioButtons: {
            flexDirection: 'row',
            gap: 10,
            justifyContent: 'center',
            alignItems: 'center',
        },
        checkButton: {
            flexDirection: 'row',
            gap: 10,
            backgroundColor: colours.PINKITEM,
            justifyContent: 'center',
            alignItems: 'center',
            padding: 10,
            borderRadius: 30,
            width: 130
        },
        correct: {
            backgroundColor: colours.GREENSUCCESS,
            width: '100%'
        },
        incorrect: {
            backgroundColor: 'rgb(212, 16, 32)',
        },
        checkButtonText: {
            color: colours.WHITEITEM,
            fontWeight: 'bold',
            fontSize: 18,
        },
        audioImage: {
            height: 25,
            width: 25,
            borderWidth: 1,
            borderColor: colours.WHITEITEM,
            borderRadius: 16,
        },
        inputBoxLabel: {
            color: colours.NAVYFOREGROUND,
            fontSize: 20,
            fontStyle: 'italic',
        },
        inputBox: {
            height: 50,
            backgroundColor: colours.WHITEITEM,
            borderRadius: 10,
            borderWidth: 2,
            borderColor: colours.ORANGEITEM,
            padding: 12,
            fontSize: 16,
            color: colours.NAVYBACKGROUND,
            width: '100%',
        },
        successContainer: {
            marginTop: 20,
            marginBottom: 20,
            flexDirection: 'column', 
            justifyContent: 'center',
            alignItems: 'center',
            gap: 10,
        },
        correctAnswerLabel: {
            color: colours.GREENSUCCESS,
            fontSize: 30,
            fontStyle: 'italic',
        },
        disappear: {
            display: 'none'
        }
    })
