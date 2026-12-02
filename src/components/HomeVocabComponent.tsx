import { Text, View, type ViewProps } from "react-native";

export type HomeVocabComponentProps = ViewProps

export function HomeVocabComponent({style}: HomeVocabComponentProps) {
return (
    <View style={style}>
        <Text>Vocab</Text>
    </View>
)}