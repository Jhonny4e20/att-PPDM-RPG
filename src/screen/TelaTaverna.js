import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from "react-native";

export default function TelaTaverna({ navigation }) {
  const [missoes, setMissoes] = useState([
    { id: "1", titulo: "Derrotar o Bug Gigante", XP: 500 },
    { id: "2", titulo: "Refatorar o Código Legado", XP: 1000 },
  ]);

  const adicionarMissao = (missao) =>
    setMissoes((prev) => [missao, ...prev]);

  const atualizarMissao = (missaoAtualizada) =>
    setMissoes((prev) =>
      prev.map((m) =>
        m.id === missaoAtualizada.id ? missaoAtualizada : m
      )
    );

  const excluirMissao = (id) =>
    setMissoes((prev) => prev.filter((m) => m.id !== id));

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Quadro de Missões</Text>
      <Text style={styles.subtitulo}>
        Escolha uma missão ou crie uma nova aventura
      </Text>

      <FlatList
        data={missoes}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() =>
              navigation.navigate("Pergaminho", {
                missao: item,
                adicionarMissao,
                atualizarMissao,
                excluirMissao,
              })
            }
          >
            <View style={styles.cardHeader}>
              <Text style={styles.icone}>📜</Text>

              <View style={{ flex: 1 }}>
                <Text style={styles.nome}>{item.titulo}</Text>
                <Text style={styles.xp}>✨ {item.XP} XP</Text>
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        style={styles.botao}
        onPress={() =>
          navigation.navigate("Pergaminho", {
            adicionarMissao,
          })
        }
      >
        <Text style={styles.textoBotao}>+ Nova Missão</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0F172A",
    padding: 20,
  },

  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#F8FAFC",
    textAlign: "center",
    marginTop: 10,
  },

  subtitulo: {
    textAlign: "center",
    color: "#94A3B8",
    marginBottom: 20,
    marginTop: 5,
  },

  card: {
    backgroundColor: "#1E293B",
    padding: 18,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#334155",

    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },

  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
  },

  icone: {
    fontSize: 26,
    marginRight: 12,
  },

  nome: {
    fontSize: 17,
    fontWeight: "bold",
    color: "#F1F5F9",
  },

  xp: {
    marginTop: 4,
    color: "#FBBF24",
    fontWeight: "600",
  },

  botao: {
    backgroundColor: "#4F46E5",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  textoBotao: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
  },
});