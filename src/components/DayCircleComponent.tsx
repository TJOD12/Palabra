import { Image, StyleSheet, Text, View, type ViewProps } from "react-native";
import * as colours from '@/constants/colours';

export type DayCircleComponentProps = ViewProps & {
    children: React.ReactNode;
}

export function DayCircleComponent({children, style}: DayCircleComponentProps) {
return (
    <View style={styles.circle}>
        <Text style={styles.day}>{children}</Text>
    </View>
)}


const styles = StyleSheet.create({
    circle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colours.ORANGEITEM,
        marginHorizontal: 5,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden"
    },
    day: {
        color: colours.GREYITEM,
        fontWeight: "bold"
    }
})