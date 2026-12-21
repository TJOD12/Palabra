import { StyleSheet, Text, View, type ViewProps } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import * as colours from "@/constants/colours"

export type ProgressBarProps = ViewProps & {
    progress: number
}

export function ProgressBar({ progress }: ProgressBarProps) {
    const percent = Math.max(0, Math.min(1, progress)) * 100

    return (
        <View style={{
            width: '100%',
            height: 12,
            borderRadius: 15,
            borderColor: colours.YELLOWUNSELECTED,
            borderWidth: .75,
            backgroundColor: colours.WHITEITEM,
            overflow: 'hidden'
        }}>
            <LinearGradient 
                colors={[colours.PINKITEM, colours.ORANGEITEM, colours.YELLOWSELECTED]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={{
                    width:`${percent}`,
                    height: '100%',
                }}
            />
            
        </View>
    )
}