import { Image, StyleSheet, Text, View, type ViewProps } from "react-native";
import * as colours from '@/constants/colours';

export type HomeTitleComponentProps = ViewProps

export function HomeTitleComponent({style}: HomeTitleComponentProps) {
return (
    <View style={[styles.container, style]}>
        <Image
            source={require("../assets/images/home-header.png")}
            style={styles.backgroundImage}
            resizeMode="cover"
        />

        <Text style={styles.title}>PALABRA</Text>
    </View>
)}

const styles = StyleSheet.create({
    container: {
        height: 200,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        width: "100%"
    },
    backgroundImage: {
        height: "100%",
        width: "100%"
    },
    title: {
        position: 'absolute',
        zIndex: 1,  
        fontSize: 44,
        color: colours.WHITEITEM,
        fontWeight: "bold",
    },
})
