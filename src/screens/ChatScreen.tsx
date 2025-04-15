import React, { useEffect, useState, useCallback } from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    TextInput,
    TouchableOpacity,
    FlatList,
    KeyboardAvoidingView,
    Platform
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRoute } from "@react-navigation/native";
import io from "socket.io-client";

interface MessageData {
    _id: string;        // identifiant unique
    text: string;       // contenu du message
    userId: string;     // identifiant de l’auteur
    userName: string;   // nom de l’auteur
    userAvatar?: string;
    createdAt: string;  // date/heure d’envoi
    roomId: string;     // conversation associée
}

const ChatScreen = () => {
    // Récupère des paramètres : ex. { roomId, currentUser }
    const route = useRoute<any>();
    const { roomId, currentUser } = route.params;

    const [messages, setMessages] = useState<MessageData[]>([]);
    const [inputText, setInputText] = useState("");

    // Initialiser Socket.IO
    const socket = io("http://votre-domaine-ou-ip:3001", {
        transports: ["websocket"],
        reconnectionAttempts: 10,
    });

    useEffect(() => {
        // Rejoindre la room correspondant à la conversation
        socket.emit("joinRoom", roomId);

        // Écouter les nouveaux messages
        socket.on("newMessage", (newMsg: MessageData) => {
            setMessages((prev) => [...prev, newMsg]);
        });

        // Nettoyage : se déconnecter quand on quitte l'écran
        return () => {
            socket.disconnect();
        };
    }, [roomId]);

    // Envoyer un message
    const handleSend = useCallback(() => {
        if (!inputText.trim()) return;

        const newMessage: MessageData = {
            _id: Date.now().toString(),
            text: inputText,
            userId: currentUser.id,
            userName: currentUser.name,
            userAvatar: currentUser.avatar,
            createdAt: new Date().toISOString(),
            roomId,
        };

        // Émettre l’événement vers le serveur
        socket.emit("sendMessage", newMessage);

        // Ajouter immédiatement le message côté client
        setMessages((prev) => [...prev, newMessage]);
        setInputText("");
    }, [inputText]);

    // Rendu d’un item (message)
    const renderMessageItem = ({ item }: { item: MessageData }) => {
        const isMe = item.userId === currentUser.id;

        return (
            <View style={[styles.messageRow, isMe ? styles.myRow : styles.otherRow]}>
                {/* Avatar à gauche/droite selon si c'est moi ou pas */}
                {!isMe && item.userAvatar && (
                    <Image source={{ uri: item.userAvatar }} style={styles.avatar} />
                )}
                <View style={[styles.bubble, isMe ? styles.myBubble : styles.otherBubble]}>
                    {/* Nom de l'utilisateur (si nécessaire) */}
                    {!isMe && (
                        <Text style={styles.userName}>{item.userName}</Text>
                    )}
                    <Text style={styles.messageText}>{item.text}</Text>
                    {/* Date/heure */}
                    <Text style={styles.timeText}>{formatTime(item.createdAt)}</Text>
                </View>
                {isMe && item.userAvatar && (
                    <Image source={{ uri: item.userAvatar }} style={styles.avatar} />
                )}
            </View>
        );
    };

    return (
        <KeyboardAvoidingView
            style={styles.container}
            behavior={Platform.OS === "ios" ? "padding" : undefined}
            keyboardVerticalOffset={90} // Ajustez si nécessaire
        >
            {/* Header customisé (en-tête) */}
            <View style={styles.header}>
                <TouchableOpacity style={styles.backButton}>
                    <Ionicons name="arrow-back" size={24} color="#fff" />
                </TouchableOpacity>
                <Text style={styles.headerTitle}>{currentUser?.contactName ?? "Tiksfon"}</Text>
                {/* Icons à droite, ex. maison, etc. */}
                <View style={styles.headerRight}>
                    <Ionicons name="home" size={24} color="#fff" style={{ marginRight: 15 }} />
                    <Ionicons name="camera" size={24} color="#fff" />
                </View>
            </View>

            {/* Liste des messages */}
            <FlatList
                data={messages}
                keyExtractor={(item) => item._id}
                renderItem={renderMessageItem}
                contentContainerStyle={styles.listContainer}
            />

            {/* Zone de saisie */}
            <View style={styles.inputContainer}>
                <TextInput
                    style={styles.input}
                    placeholder="Type a message"
                    placeholderTextColor="#999"
                    value={inputText}
                    onChangeText={setInputText}
                />
                <TouchableOpacity style={styles.sendButton} onPress={handleSend}>
                    <Ionicons name="send" size={20} color="#fff" />
                </TouchableOpacity>
            </View>
        </KeyboardAvoidingView>
    );
};

// Petite fonction utilitaire pour formater l’heure
function formatTime(isoString: string) {
    const date = new Date(isoString);
    // ex. 10:45 AM
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#0C2643", // exemple : fond bleu nuit
    },
    header: {
        backgroundColor: "#1F4779", // ou un gradient si vous le souhaitez
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 10,
        paddingVertical: 15,
    },
    backButton: {
        marginRight: 10,
    },
    headerTitle: {
        flex: 1,
        color: "#fff",
        fontSize: 18,
        fontWeight: "600",
    },
    headerRight: {
        flexDirection: "row",
        alignItems: "center",
    },
    listContainer: {
        paddingHorizontal: 10,
        paddingVertical: 10,
    },
    messageRow: {
        flexDirection: "row",
        marginVertical: 5,
        alignItems: "flex-end",
    },
    myRow: {
        justifyContent: "flex-end",
    },
    otherRow: {
        justifyContent: "flex-start",
    },
    bubble: {
        maxWidth: "70%",
        padding: 10,
        borderRadius: 15,
        marginHorizontal: 5,
    },
    myBubble: {
        backgroundColor: "#1F4779", // Bulle de l’utilisateur (droite)
    },
    otherBubble: {
        backgroundColor: "#fff", // Bulle du contact (gauche)
    },
    messageText: {
        fontSize: 14,
        color: "#fff", // pour myBubble
    },
    userName: {
        fontSize: 12,
        color: "#333",
        marginBottom: 2,
    },
    timeText: {
        fontSize: 10,
        color: "#ccc",
        marginTop: 5,
        alignSelf: "flex-end",
    },
    avatar: {
        width: 32,
        height: 32,
        borderRadius: 16,
    },
    inputContainer: {
        flexDirection: "row",
        backgroundColor: "#fff",
        padding: 10,
        alignItems: "center",
    },
    input: {
        flex: 1,
        fontSize: 14,
        color: "#000",
        paddingHorizontal: 10,
        backgroundColor: "#f1f1f1",
        borderRadius: 20,
        marginRight: 10,
    },
    sendButton: {
        backgroundColor: "#1F4779",
        borderRadius: 20,
        padding: 10,
    },
});

export default ChatScreen;
