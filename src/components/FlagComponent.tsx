import { Image, StyleSheet, Text, View, type ViewProps } from "react-native";
import * as colours from '@/constants/colours';

export type FlagComponentProps = {
    path: string,
    selected: boolean
}

export function FlagComponent({path, selected}: FlagComponentProps) {
    const flagSource: Record<string, number> = {
        spanish: require('../assets/images/flags/spanish.webp'),
        english: require('../assets/images/flags/english.webp'),
        all: require('../assets/images/globe.png'),
    }

    return (
        <View>
            <View style={[styles.container, selected && styles.selected]}>
                <Image
                    source={flagSource[path]}
                    style={styles.backgroundImage}
                    resizeMode="cover"
                />
            </View>
        </View>
    )}

    const styles = StyleSheet.create({
        container: {
            width: 80,
            height: 52,
            borderColor: colours.ORANGEITEM,
            borderWidth: 2,
            borderRadius: 15,
            overflow: 'hidden'
        },
        backgroundImage: {
            height: "100%",
            width: "100%"
        },
        selected: {
            width: 85,
            height: 55,
            borderColor: colours.YELLOWSELECTED,
        }
    })
