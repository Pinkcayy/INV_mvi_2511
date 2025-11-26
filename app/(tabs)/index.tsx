import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, Image, Pressable } from "react-native";
import { moodIntent } from "../intent";

export default function HomeScreen() {
  const [state, setState] = useState(moodIntent.getState());

  useEffect(() => {
    const id = setInterval(() => {
      setState(moodIntent.getState());
    }, 150);
    return () => clearInterval(id);
  }, []);

  let imageSource;
  if (state.mood <= 20) {
    imageSource = require("../../assets/images/gato_triste.jpg");
  } else if (state.mood >= 80) {
    imageSource = require("../../assets/images/gato_feliz.jpg");
  } else {
    imageSource = require("../../assets/images/gato_neutro.jpg");
  }

  let moodText = "";
  if (state.mood <= 20) {
    moodText = "Muy triste";
  } else if (state.mood <= 40) {
    moodText = "Triste";
  } else if (state.mood <= 60) {
    moodText = "Neutro";
  } else if (state.mood <= 80) {
    moodText = "Contento";
  } else {
    moodText = "Muy feliz";
  }

  let moodDescription = "";
  if (state.mood <= 20 && state.energy <= 3) {
    moodDescription = "Tu gato está muy triste y agotado. Necesita descanso urgente.";
  } else if (state.mood <= 20) {
    moodDescription = "Tu gato está muy triste. Necesita descanso y momentos divertidos.";
  } else if (state.mood <= 40) {
    moodDescription = "Tu gato está algo decaído. Un buen descanso o diversión ayudarían.";
  } else if (state.mood <= 60) {
    moodDescription = "Tu gato está neutro. Lo que hagas ahora puede mejorar o empeorar su ánimo.";
  } else if (state.mood <= 80) {
    moodDescription = "Tu gato está de buen ánimo. Mantén un equilibrio entre estudio y descanso.";
  } else if (state.energy <= 3) {
    moodDescription = "Tu gato está muy feliz, pero casi sin energía. Es momento de descansar.";
  } else {
    moodDescription = "Tu gato está muy feliz y con buena energía. ¡Sigue así!";
  }

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Mood Cat</Text>
        <Text style={styles.subtitle}>Tu estado emocional reflejado en tu gatito</Text>

        <Image source={imageSource} style={styles.catImage} />

        <Text style={styles.infoLabel}>Ánimo actual:</Text>
        <Text style={styles.moodText}>{moodText} ({state.mood}/100)</Text>

        <Text style={styles.infoLabel}>Energía:</Text>
        <Text style={styles.energyText}>{state.energy} / 10</Text>

        <Text style={styles.description}>{moodDescription}</Text>
      </View>

      <View style={styles.buttons}>
        <Pressable style={styles.buttonBeige} onPress={moodIntent.studiedALot}>
          <Text style={styles.buttonText}>Estudié mucho</Text>
        </Pressable>
        <Pressable style={styles.buttonBeige} onPress={moodIntent.tookARest}>
          <Text style={styles.buttonText}>Descansé</Text>
        </Pressable>
        <Pressable style={styles.buttonBeige} onPress={moodIntent.hadFun}>
          <Text style={styles.buttonText}>Me divertí</Text>
        </Pressable>
      </View>
    </View>
  );
}

const BEIGE_BG = "#f7ebdc";
const BEIGE_CARD = "#f3ddc3";
const BROWN_TEXT = "#5b4636";
const SOFT_BROWN = "#7a5a44";
const BUTTON_BEIGE = "#e6c8a8";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: "center",
    alignItems: "center",
    gap: 20,
    backgroundColor: BEIGE_BG,
  },
  card: {
    width: "100%",
    borderRadius: 20,
    padding: 20,
    alignItems: "center",
    backgroundColor: BEIGE_CARD,
    elevation: 3,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: BROWN_TEXT,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 13,
    color: SOFT_BROWN,
    textAlign: "center",
    marginBottom: 10,
  },
  catImage: {
    width: 200,
    height: 200,
    marginVertical: 10,
    borderRadius: 16,
  },
  infoLabel: {
    fontSize: 14,
    color: SOFT_BROWN,
    marginTop: 6,
  },
  moodText: {
    fontSize: 18,
    fontWeight: "bold",
    color: BROWN_TEXT,
  },
  energyText: {
    fontSize: 18,
    fontWeight: "bold",
    color: BROWN_TEXT,
  },
  description: {
    marginTop: 10,
    fontSize: 14,
    textAlign: "center",
    color: SOFT_BROWN,
  },
  buttons: {
    width: "100%",
    gap: 10,
    marginTop: 10,
  },
  buttonBeige: {
    backgroundColor: BUTTON_BEIGE,
    paddingVertical: 12,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: BROWN_TEXT,
    fontSize: 16,
    fontWeight: "600",
  },
});
