import { useColors } from '@/constants/theme';
import { TextField } from "@/src/components/TextField";
import { useState } from 'react';
import { Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export function Message({
    visible,
    setVisible,
    header = "Header",
    body = "Body text goes here",
    buttonText = "Close",
    onSubmit = () => { setVisible(false) },
    inputPlaceholder = "Input stuff here",
    takesInput,
    secure = false
}) {
    const theme = useColors();
    const style = createStyle(theme);

    const [input, setInput] = useState('');

    const onClose = () => {
        onSubmit(input);
        setVisible(false);
    }

    return (
        <Modal
            animationType="fade"
            transparent
            visible={visible}
        >
            <View style={style.overlay}>
                <View style={style.popup}>
                    <Text style={style.header}>{header}</Text>
                    <Text style={style.bodyText}>{body}</Text>
                    {
                        takesInput && (
                            <>
                                <TextField
                                    placeholder={inputPlaceholder}
                                    onChangeText={setInput}
                                    onSubmit={onClose}
                                    resetOnSubmit
                                    secureTextEntry={secure}
                                />
                            </>
                        )
                    }
                    <TouchableOpacity onPress={onClose}>
                        <Text style={style.header}>{buttonText}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}

const createStyle = (theme) => StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: "rgba(0,0,0,0.45)",
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 20,
    },
    header: {
        color: theme.text,
        fontSize: 20,
        fontWeight: 'bold',
        alignSelf: 'center',
        marginBottom: 25
    },
    bodyText: {
        color: theme.icon,
        fontSize: 17,
        alignSelf: 'center',
        fontWeight: '600',
        marginBottom: 25
    },
    popup: {
        width: "100%",
        maxWidth: 420,
        backgroundColor: theme.background,
        borderRadius: 20,
        padding: 22,

        shadowColor: "#000",
        shadowOpacity: 0.25,
        shadowRadius: 20,
        shadowOffset: {
            width: 0,
            height: 10,
        },
        elevation: 12,
    },
});