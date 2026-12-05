import { StyleSheet, Text, View, type ViewProps } from "react-native";
import * as colours from '@/constants/colours'

export type VocabCardComponentProps = ViewProps & {
    children: React.ReactNode;
}

export function VocabCardComponent({style, children}: VocabCardComponentProps) {
return (
    <View style={[styles.cardContainer, style]}>
        <Text style={styles.cardTitle}>{children}</Text>
    </View>
)}

const styles = StyleSheet.create({
    cardContainer: {
        width: 100,
        height: 70,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        padding: 10,
        borderWidth: 1,
        borderColor: colours.ORANGEITEM,
        borderRadius: 15,
        margin: 10,
        marginBottom: 15,
        backgroundColor: colours.NAVYFOREGROUND
    },
    cardTitle: {
        color: colours.WHITEITEM,
        fontSize: 18,
        fontWeight: "bold",
    }
})