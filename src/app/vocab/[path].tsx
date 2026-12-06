import { useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View, type ViewProps } from "react-native";

export default function VocabScreen() {
    const { path } = useLocalSearchParams<{ path: string }>();

    return (
        <View>
            <Text>Hello { path }</Text>
        </View>
    );
}