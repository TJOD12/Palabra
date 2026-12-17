import { Text, View, StyleSheet, ScrollView } from "react-native";
import { HomeTitleComponent } from "@/components/HomeTitleComponent"
import { WeeklyProgressComponent } from "@/components/WeeklyProgressComponent";
import { HomeVocabComponent } from "@/components/HomeVocabComponent";
import { HomeGrammarComponent } from "@/components/HomeGrammarComponent";
import * as colours from '@/constants/colours';
import { VocabProgressBarComponent } from "@/components/VocabProgressBarComponent";
import { useState, useEffect } from "react";

export default function Index() {
  return (
    <View style={styles.appcontainer}>
      <HomeTitleComponent></HomeTitleComponent>
      <VocabProgressBarComponent></VocabProgressBarComponent>
      
      <WeeklyProgressComponent style={styles.container}></WeeklyProgressComponent>

      <ScrollView style={styles.scrollContainer}>
        <HomeVocabComponent style={styles.container}></HomeVocabComponent>
        <HomeGrammarComponent style={styles.container}></HomeGrammarComponent>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  appcontainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colours.NAVYBACKGROUND,
    width: "100%"
  },
  container: {
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  scrollContainer: {
    paddingTop: 10
  }
});
