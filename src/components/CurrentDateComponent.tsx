import React from 'react';
import { StyleSheet, Text, View, type ViewProps } from "react-native";
import * as colours from '@/constants/colours';

export type CurrentDateComponentProps = ViewProps

export function CurrentDateComponent({style}: CurrentDateComponentProps) {
    const current = new Date();
    const date = current.toDateString();
    //Date.prototype.getDay()

return (
    <View style={style}>
        <Text style={styles.date}>{ date }</Text>
    </View>
)}


const styles = StyleSheet.create({
    date: {
        position: 'absolute',
        top: 0,
        zIndex: 1,
        fontSize: 15,
        color: colours.ORANGEITEM,
    }
})