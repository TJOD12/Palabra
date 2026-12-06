import { StyleSheet, Text, View, type ViewProps } from "react-native";
import { DayCircleComponent } from "./DayCircleComponent";
import { CurrentDateComponent } from "./CurrentDateComponent";
import * as cardData from "@/constants/cardDataArrays"
import * as colours from '@/constants/colours';

export type WeeklyProgressComponentProps = ViewProps

function getCircleColours() {
    const today = new Date();
    const dayNumber = today.getDay();
    return dayNumber;
}

export function WeeklyProgressComponent({style}: WeeklyProgressComponentProps) {
return (
    <View style={style}>
        <CurrentDateComponent style={styles.date}></CurrentDateComponent>
        <View style={styles.circlesRow}>
            {
                cardData.daysData.map((day, index) => (
                    index === getCircleColours() ?
                    <DayCircleComponent key={index} style={styles.circleToday}>{day}</DayCircleComponent> 
                    : <DayCircleComponent key={index} style={styles.circleNotToday}>{day}</DayCircleComponent> 
                ))
            }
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
        left: 0,
        top: 5
    }, 
    circleNotToday: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colours.ORANGEITEM
    },
    circleToday: {
        width: 50,
        height: 50,
        borderRadius: 25,
        backgroundColor: colours.YELLOWSELECTED,
    },
})