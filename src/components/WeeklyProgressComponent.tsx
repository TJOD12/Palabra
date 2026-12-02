import { Text, View, type ViewProps } from "react-native";

export type WeeklyProgressComponentProps = ViewProps

export function WeeklyProgressComponent({style}: WeeklyProgressComponentProps) {
return (
    <View style={style}>
        <Text>Weekly progress</Text>
    </View>
)}