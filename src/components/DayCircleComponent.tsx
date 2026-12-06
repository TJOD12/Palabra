import { Image, StyleSheet, Text, View, type ViewProps } from "react-native";
import * as colours from '@/constants/colours';

export type DayCircleComponentProps = ViewProps & {
    children: React.ReactNode;
}

export function DayCircleComponent({children, style}: DayCircleComponentProps) {
return (
    <View style={[styles.circleCommon, style]}>
        <Text style={styles.day}>{children}</Text>
    </View>
)}


const styles = StyleSheet.create({
    day: {
        color: colours.GREYITEM,
        fontWeight: "bold",
    },
    circleCommon: {
        marginHorizontal: 5,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden"
    }
})