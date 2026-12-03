import { StyleSheet, Text, View, type ViewProps } from "react-native";
import { DayCircleComponent } from "./DayCircleComponent";
import { CurrentDateComponent } from "./CurrentDateComponent";

export type WeeklyProgressComponentProps = ViewProps

export function WeeklyProgressComponent({style}: WeeklyProgressComponentProps) {
return (
    <View style={style}>
        <CurrentDateComponent style={styles.date}></CurrentDateComponent>
        <View style={styles.circlesRow}>
            <DayCircleComponent>M</DayCircleComponent>
            <DayCircleComponent>T</DayCircleComponent>
            <DayCircleComponent>W</DayCircleComponent>
            <DayCircleComponent>T</DayCircleComponent>
            <DayCircleComponent>F</DayCircleComponent>
            <DayCircleComponent>S</DayCircleComponent>
            <DayCircleComponent>S</DayCircleComponent>
        </View>
    </View>
)}

const styles = StyleSheet.create({
    circlesRow: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-around',
        marginTop: 30
    },
    date: {
        position: 'absolute',
        top: 5,
        left: 0
    }
})