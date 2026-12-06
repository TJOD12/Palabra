import { Pressable, StyleSheet, Text, View, type ViewProps } from "react-native";
import { router } from 'expo-router';
import * as colours from '@/constants/colours'

export type VocabCardComponentProps = ViewProps & {
    path: string;
    children: React.ReactNode;
}

export function VocabCardComponent({style, path, children}: VocabCardComponentProps) {
return (
    <Pressable onPress={() => router.push({
        pathname: '/vocab/[path]',
        params: {path: path}
    })}>
        <View style={[styles.cardContainer, style]}>
            <Text style={styles.cardTitle}>{children}</Text>
        </View>
    </Pressable>
)}

const styles = StyleSheet.create({
    cardContainer: {
        width: 100,
        height: 70,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        padding: 8,
        borderWidth: 2,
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