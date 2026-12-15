import {useEffect, useState } from 'react';
import { Image, Keyboard, Pressable, StyleSheet, Text, TextInput, View, type ViewProps } from "react-native";
import * as colours from '@/constants/colours';
import { Vocab } from '@/types'

export type ExerciseOverlayComponentProps = ViewProps & {
    word: Vocab,
    spanish: boolean,
    onClose: () => void
}

export function ExerciseOverlayComponent({word, spanish, onClose}: ExerciseOverlayComponentProps) {
    const [answer, setAnswer] = useState('');
    const [keyboardOpen, setKeyboardOpen] = useState(false);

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

    return (
        <View style={styles.main}>
            <View style={[styles.exerciseCard, { marginBottom: keyboardOpen ? 100 : 0 }]}>
                <View style={styles.xContainer}>
                    <Pressable onPress={onClose}>
                        <Text style={styles.xText}>✕</Text>
                    </Pressable>
                </View>
                <View style={styles.exerciseBody}>
                    {displayExercise(spanish)}
                </View>
                <Pressable>
                    <View style={styles.checkButton}>
                        <Text style={styles.checkButtonText}>Check!</Text>
                    </View>
                </Pressable>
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
        checkButton: {
            backgroundColor: colours.PINKITEM,
            justifyContent: 'flex-start',
            alignItems: 'center',
            padding: 12,
            borderRadius: 30
        },
        checkButtonText: {
            color: colours.WHITEITEM,
            fontWeight: 'bold',
            fontSize: 18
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
        }
    })
