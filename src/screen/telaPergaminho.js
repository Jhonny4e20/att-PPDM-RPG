import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";

export default function TelaPergaminho({ navigation, route }) {
  const missao = route?.params?.missao;

  const adicionarMissao = route?.params?.adicionarMissao;
  const atualizarMissao = route?.params?.atualizarMissao;
  const excluirMissao = route?.params?.excluirMissao;

  const [titulo, setTitulo] = useState("");
  const [xp, setXp] = useState("");

  useEffect(() => {
    if (missao) {
      setTitulo(missao.titulo);
      setXp(String(missao.XP));
    }
  }, [missao]);

  const salvar = () => {
    if (missao) {
      atualizarMissao({
        id: missao.id,
        titulo,
        XP: Number(xp),
      });
    } else {
      adicionarMissao({
        id: Date.now().toString(),
        titulo,
        XP: Number(xp),
      });
    }

    navigation.goBack();
  };

  const excluir = () => {
    Alert.alert("⚠️ Excluir missão", "Deseja realmente excluir?", [
      { text: "Cancelar", style: "cancel" },
      {
        text: "Excluir",
        style: "destructive",
        onPress: () => {
          excluirMissao(missao.id);
          navigation.goBack();
        },
      },
    ]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.titulo}>
          {missao ? "✏️ Editar Missão" : "📜 Nova Missão"}
        </Text>

        <Text style={styles.label}>Nome da missão</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: Derrotar o Dragão"
          placeholderTextColor="#64748B"
          value={titulo}
          onChangeText={setTitulo}
        />

        <Text style={styles.label}>XP da recompensa</Text>
        <TextInput
          style={styles.input}
          placeholder="Ex: 500"
          placeholderTextColor="#64748B"
          value={xp}
          onChangeText={setXp}
          keyboardType="numeric"
        />

        <TouchableOpacity style={styles.botaoSalvar} onPress={salvar}>
          <Text style={styles.textoBotao}>Salvar Missão</Text>
        </TouchableOpacity>

        {missao && (
          <TouchableOpacity style={styles.botaoExcluir} onPress={excluir}>
            <Text style={styles.textoBotao}>Excluir Missão</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    justifyContent: "center",
    padding: 20,
  },

  card: {
    backgroundColor: "#1E293B",
    padding: 20,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: "#334155",
  },

  titulo: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#F8FAFC",
    textAlign: "center",
    marginBottom: 20,
  },

  label: {
    color: "#CBD5E1",
    marginBottom: 6,
    marginTop: 10,
  },

  input: {
    backgroundColor: "#0F172A",
    borderWidth: 1,
    borderColor: "#334155",
    borderRadius: 12,
    padding: 12,
    color: "#FFF",
  },

  botaoSalvar: {
    backgroundColor: "#4F46E5",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 15,
  },

  botaoExcluir: {
    backgroundColor: "#EF4444",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  textoBotao: {
    color: "#FFF",
    fontWeight: "bold",
  },
});