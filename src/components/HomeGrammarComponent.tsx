import { Text, View, type ViewProps } from "react-native";

export type HomeGrammarComponentProps = ViewProps

export function HomeGrammarComponent({style}: HomeGrammarComponentProps) {
return (
    <View style={style}>
        <Text>Grammar</Text>
    </View>
)}