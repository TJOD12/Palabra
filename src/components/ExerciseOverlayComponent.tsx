import {useState } from 'react';
import { Image, Pressable, StyleSheet, Text, TextInput, View, type ViewProps } from "react-native";
import * as colours from '@/constants/colours';
import { Vocab } from '@/types'

export type ExerciseOverlayComponentProps = ViewProps & {
    word: Vocab,
    spanish: boolean,
    onClose: () => void
}

export function ExerciseOverlayComponent({word, spanish, onClose}: ExerciseOverlayComponentProps) {
    const [answer, setAnswer] = useState('');

    const displayExercise = (spanish: boolean) => {
        return spanish ? 
        <View>
            <View style={styles.titleContainer}>
                <Text style={styles.titleText}>Ejercicio</Text>
            </View>
            <View style={styles.exerciseLine}>
                <Text>{ word.spanish }: </Text>
                <TextInput placeholder="inglés..." value={answer} onChangeText={setAnswer} style={styles.inputBox}></TextInput>
            </View>
        </View> :
        <View>
            <View style={styles.titleContainer}>
                <Text style={styles.titleText}>Exercise</Text>
            </View>
            <View style={styles.exerciseLine}>
                <Text style={styles.inputBoxLabel}>{ word.english }: </Text>
                <TextInput placeholder="spanish..." value={answer} onChangeText={setAnswer} style={styles.inputBox}></TextInput>
            </View>
        </View>
    }

    return (
        <View style={styles.main}>
            <View style={styles.exerciseCard}>
                <Pressable onPress={onClose}>
                    <Text>✕</Text>
                </Pressable>
                {displayExercise(spanish)}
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
        titleContainer: {
            justifyContent: 'center',
            alignItems: 'center',
            padding: 20
        },
        exerciseCard: {
            width: '80%',
            height: '30%',
            marginBottom: 30,
            paddingLeft: 40,
            paddingRight: 40, 
            borderWidth: 2,
            borderColor: colours.ORANGEITEM,
            borderRadius: 16,
            backgroundColor: colours.WHITEITEM
        },
        titleText: {
            fontSize: 30
        },
        spanish: {

        },
        exerciseLine: {
            flexDirection: 'row', 
            justifyContent: 'space-between',
            alignItems: 'center'
        },
        checkButton: {
            backgroundColor: '#3A7',
            justifyContent: 'flex-start',
            alignItems: 'center',
            padding: 10,
            borderRadius: 30
        },
        checkButtonText: {
            color: colours.WHITEITEM,
            fontWeight: 'bold',
            fontSize: 18
        },
        inputBoxLabel: {
            color: colours.NAVYBACKGROUND,
        },
        inputBox: {
            height: 50,
            backgroundColor: colours.WHITEITEM,
            borderRadius: 10,
            borderWidth: 2,
            borderColor: colours.PINKITEM,
            padding: 12,
            fontSize: 16,
            color: colours.NAVYBACKGROUND,
            width: '60%',
        }
    })
