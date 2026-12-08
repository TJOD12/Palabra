import { Image, StyleSheet, Text, View, type ViewProps } from "react-native";
import * as colours from '@/constants/colours';

export type LoadingComponentProps = {
    message: string;
}

export function LoadingComponent({message}: LoadingComponentProps) {
return (
    <View style={styles.container}>
        <Text style={styles.loadingText}>Loading....</Text>
        <Text style={styles.loadingText}>{message}</Text>
    </View>
)}

const styles = StyleSheet.create({
    container: {
        height: 200,
        width: 240,
        position: 'absolute',
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: colours.WHITEITEM,
        borderColor: colours.PINKITEM,
        borderWidth: 3,
        borderRadius: 20,
        zIndex: 10
    },
    loadingText: {
        fontSize: 24,
        fontWeight: 'normal'
    }
})