import { Image, StyleSheet, Text, View, type ViewProps } from "react-native";
import * as colours from '@/constants/colours';

export type HomeTitleComponentProps = ViewProps

export function HomeTitleComponent({style}: HomeTitleComponentProps) {
return (
    <View style={[styles.container, style]}>
        <Image
            source={require("../assets/images/home-header.png")}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
        />

        <Text style={styles.title}>PALABRA</Text>
    </View>
)}

const styles = StyleSheet.create({
    container: {
        height: 130,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        width: "100%"
    },
    title: {
        fontSize: 44,
        color: colours.WHITEITEM,
        fontWeight: "bold",
    },
})
