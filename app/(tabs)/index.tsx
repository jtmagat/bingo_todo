import { Feather, Ionicons, MaterialIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
  Modal,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from "react-native";

export default function Index() {
  const pastelColors = [
    "#F8BBD0", // pink
    "#FFF9C4", // yellow
    "#D1C4E9", // lavender
    "#BBDEFB", // sky blue
    "#C8E6C9", // mint
    "#FFFFFF", // white
  ];

  const createCard = () => ({
    title: "Title",
    tasks: Array(20).fill(""),
    done: Array(20).fill(false),
    color: "#C8E6C9",
    headerColor: "#A5D6A7",
  });

  const [cards, setCards] = useState([createCard()]);
  const [currentCard, setCurrentCard] = useState(0);

  const [modalVisible, setModalVisible] = useState(false);
  const [colorModalVisible, setColorModalVisible] = useState(false);
  const [currentIndex, setCurrentIndex] = useState<number | null>(null);
  const [inputValue, setInputValue] = useState("");

  const toggleDone = (index: number) => {
    const updated = [...cards];
    updated[currentCard].done[index] = !updated[currentCard].done[index];
    setCards(updated);
  };

  const openEditor = (index: number) => {
    setCurrentIndex(index);
    setInputValue(cards[currentCard].tasks[index] || "");
    setModalVisible(true);
  };

  const saveTask = () => {
    if (currentIndex !== null) {
      const updated = [...cards];
      updated[currentCard].tasks[currentIndex] = inputValue;
      setCards(updated);
      setModalVisible(false);
    }
  };

  const deleteTask = () => {
    if (currentIndex !== null) {
      const updated = [...cards];
      updated[currentCard].tasks[currentIndex] = "";
      updated[currentCard].done[currentIndex] = false;
      setCards(updated);
      setModalVisible(false);
    }
  };

  const addCard = () => {
    setCards([...cards, createCard()]);
    setCurrentCard(cards.length); // jump to new card
  };

  const deleteCard = () => {
    if (currentCard > 0) {
      const updated = [...cards];
      updated.splice(currentCard, 1);
      setCards(updated);
      setCurrentCard(currentCard - 1);
    }
  };

  const applyColor = (color: string) => {
    const updated = [...cards];
    updated[currentCard].color = color;
    // header is slightly darker
    updated[currentCard].headerColor = color === "#FFFFFF" ? "#EEE" : color;
    setCards(updated);
    setColorModalVisible(false);
  };

  const card = cards[currentCard];

  return (
    <View style={styles.container}>
      {/* Card */}
      <View style={[styles.card, { backgroundColor: card.color }]}>
        {/* Header Bar */}
        <View style={[styles.headerBar, { backgroundColor: card.headerColor }]}>
          <Text style={styles.headerText}>TO DO LIST</Text>
        </View>

        {/* Editable Subtitle */}
        <TextInput
          style={styles.titleInput}
          value={card.title}
          onChangeText={(t) => {
            const updated = [...cards];
            updated[currentCard].title = t;
            setCards(updated);
          }}
          placeholder="Enter your board title..."
          placeholderTextColor="#aaa"
        />

        {/* Grid 4x5 */}
        <View style={styles.grid}>
          {card.tasks.map((task, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.cell,
                { backgroundColor: card.done[index] ? "#FFFACD" : "#FFF" },
              ]}
              onPress={() => toggleDone(index)}
              onLongPress={() => openEditor(index)}
            >
              <Text style={styles.taskText}>{task}</Text>
              {!task && <Text style={styles.caption}>Tap / Hold</Text>}
            </TouchableOpacity>
          ))}
        </View>

        {/* Card Controls */}
        <View style={styles.cardControls}>
          {currentCard > 0 && (
            <TouchableOpacity style={styles.ctrlBtn} onPress={deleteCard}>
              <MaterialIcons name="delete" size={22} color="#E74C3C" />
            </TouchableOpacity>
          )}
          {currentCard > 0 && (
            <TouchableOpacity
              style={styles.ctrlBtn}
              onPress={() => setColorModalVisible(true)}
            >
       <Feather name="edit-3" size={20} color="#2E7D32" />

            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Pagination + Add */}
      <View style={styles.pagination}>
        <TouchableOpacity
          onPress={() =>
            setCurrentCard((prev) => (prev > 0 ? prev - 1 : prev))
          }
          style={styles.pageBtn}
        >
          <Ionicons name="chevron-back" size={24} color="#2E7D32" />
        </TouchableOpacity>

        <Text style={styles.pageText}>
          {currentCard + 1} / {cards.length}
        </Text>

        <TouchableOpacity
          onPress={() =>
            setCurrentCard((prev) =>
              prev < cards.length - 1 ? prev + 1 : prev
            )
          }
          style={styles.pageBtn}
        >
          <Ionicons name="chevron-forward" size={24} color="#2E7D32" />
        </TouchableOpacity>

        <TouchableOpacity onPress={addCard} style={styles.addBtn}>
          <Feather name="plus" size={22} color="#FFF" />
        </TouchableOpacity>
      </View>

      {/* Modal for editing tasks */}
      <Modal transparent visible={modalVisible} animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Edit Task</Text>
            <TextInput
              style={styles.input}
              value={inputValue}
              onChangeText={setInputValue}
              placeholder="Enter task..."
              placeholderTextColor="#999"
            />
            <View style={styles.buttonRow}>
              <TouchableOpacity style={styles.smallBtn} onPress={saveTask}>
                <Feather name="check" size={20} color="#2E7D32" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.smallBtn} onPress={deleteTask}>
                <MaterialIcons name="delete" size={22} color="#E74C3C" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.smallBtn}
                onPress={() => setModalVisible(false)}
              >
                <Ionicons name="close" size={22} color="#555" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Modal for color picker */}
      <Modal transparent visible={colorModalVisible} animationType="fade">
        <View style={styles.modalContainer}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Pick a Color</Text>
            <View style={styles.colorRow}>
              {pastelColors.map((c, i) => (
                <TouchableOpacity
                  key={i}
                  style={[styles.colorSwatch, { backgroundColor: c }]}
                  onPress={() => applyColor(c)}
                />
              ))}
            </View>
            <TouchableOpacity
              style={[styles.smallBtn, { marginTop: 16 }]}
              onPress={() => setColorModalVisible(false)}
            >
              <Ionicons name="close" size={22} color="#555" />
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E8F5E9",
    justifyContent: "center",
    alignItems: "center",
  },
  card: {
    borderRadius: 2,
    padding: 8,
    width: "70%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  headerBar: {
    paddingVertical: 10,
    marginBottom: 10,
    borderRadius: 2,
  },
  headerText: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    color: "#2E7D32",
  },
  titleInput: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 15,
    textAlign: "center",
    borderBottomWidth: 2,
    borderColor: "#81C784",
    padding: 6,
    color: "#2E7D32",
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  cell: {
    width: "22%",
    aspectRatio: 1,
    margin: "0.8%",
    borderRadius: 2,
    borderWidth: 1,
    borderColor: "#A5D6A7",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFFFFF",
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  taskText: {
    color: "#2E7D32",
    fontSize: 13,
    fontWeight: "500",
    textAlign: "center",
  },
  caption: {
    color: "#666",
    fontSize: 10,
    marginTop: 4,
    textAlign: "center",
  },
  cardControls: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 8,
  },
  ctrlBtn: {
    backgroundColor: "#FFF",
    padding: 6,
    borderRadius: 4,
    marginLeft: 8,
  },
  pagination: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 16,
  },
  pageBtn: {
    padding: 8,
  },
  pageText: {
    fontSize: 16,
    fontWeight: "600",
    marginHorizontal: 8,
    color: "#2E7D32",
  },
  addBtn: {
    marginLeft: 12,
    backgroundColor: "#2E7D32",
    padding: 10,
    borderRadius: 6,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalBox: {
    backgroundColor: "#C8E6C9",
    padding: 20,
    borderRadius: 4,
    width: "80%",
    alignItems: "center",
  },
  modalTitle: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 12,
    color: "#2E7D32",
  },
  input: {
    borderWidth: 1,
    borderColor: "#A5D6A7",
    backgroundColor: "#FFF",
    width: "100%",
    padding: 8,
    borderRadius: 8,
    marginBottom: 15,
  },
  buttonRow: {
    flexDirection: "row",
    justifyContent: "center",
    width: "100%",
  },
  smallBtn: {
    backgroundColor: "#FFFFFF",
    width: 45,
    height: 45,
    borderRadius: 3,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 2,
    elevation: 1,
    marginHorizontal: 8,
  },
  colorRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
  },
  colorSwatch: {
    width: 40,
    height: 40,
    borderRadius: 20,
    margin: 6,
    borderWidth: 1,
    borderColor: "#999",
  },
});
