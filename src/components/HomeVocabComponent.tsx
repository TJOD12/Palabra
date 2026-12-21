import { StyleSheet, Text, View, type ViewProps } from "react-native";
import { VocabCardComponent } from "./VocabCardComponent";
import * as cardData from "@/constants/cardDataArrays"
import * as colours from "@/constants/colours"
import { VocabProgressBarComponent } from "@/components/VocabProgressBarComponent";

export type HomeVocabComponentProps = ViewProps

export function HomeVocabComponent({style}: HomeVocabComponentProps) {
return (
    <View style={style}>
        <Text style={styles.vocabTitle}>Vocab</Text>
        <VocabProgressBarComponent></VocabProgressBarComponent>
        <View style={styles.gridLayout}>
            {
                cardData.vocabData.map((vocab, index) => (
                    <VocabCardComponent key={index} path={vocab.category}>{vocab.name}</VocabCardComponent>
                ))
            }
        </View>
    </View>
)}

const styles = StyleSheet.create({
    gridLayout: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center'
    },
    vocabTitle: {
        color: colours.WHITEITEM,
        fontSize: 20,
        fontWeight: "bold",
    }
})