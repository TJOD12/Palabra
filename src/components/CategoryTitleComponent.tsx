import { Image, StyleSheet, Text, View, type ViewProps } from "react-native";
import * as colours from '@/constants/colours';

export type CategoryTitleComponentProps = {
    path: string
    title: string
}

export function CategoryTitleComponent({path, title}: CategoryTitleComponentProps) {
    const categoryHeaders: Record<string, number> = {
        casa: require('../assets/images/category-headers/casa.png'),
        comida: require('../assets/images/category-headers/comida.png'),
        cuerpo: require('../assets/images/category-headers/cuerpo.png'),
        entorno: require('../assets/images/category-headers/entorno.png'),
        animales: require('../assets/images/category-headers/animales.png'),
        color: require('../assets/images/category-headers/colors.png'),
        trabajo: require('../assets/images/category-headers/trabajo.png'),
        enfermo: require('../assets/images/category-headers/enfermo.png')
    };

    return (
        <View style={styles.header}>
            <Image
                    source={categoryHeaders[path]}
                    style={styles.backgroundImage}
                    resizeMode="cover"
                />
            <View style={styles.titleOverlay}>
                <Text style={styles.titleText}>{ title }</Text>
            </View>
        </View>
    )}

const styles = StyleSheet.create({
    header: {
        height: 180,
        borderWidth: 2,
        borderColor: colours.PINKITEM,
        width: "100%"
    },
    backgroundImage: {
        height: "100%",
        width: "100%"
    },
    titleText: {
        fontSize: 44,
        color: colours.WHITEITEM,
        fontWeight: "bold",
    },
    titleOverlay: {
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        justifyContent: "center",
        alignItems: "center",
        zIndex: 1,
    }
})