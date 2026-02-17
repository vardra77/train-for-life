import { useColors } from '@/constants/theme';
import { Button } from "@/src/components/Button";
import { ModalHeader } from "@/src/components/ModalHeader";
import { TextFeild } from "@/src/components/TextField";
import { useState } from "react";
import { Modal, ScrollView, StyleSheet, View } from "react-native";

export function ClassForm({ visible, onClose }) {
    const theme = useColors();
    const style = createStyle(theme);

    const [joinCode, setJoinCode] = useState("");
    const [updating, setUpdating] = useState(false);

    async function onSubmitCode() {

        onClose();
    }

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={style.container}>
                <ModalHeader title={"Join Class"} onClose={onClose} />
                <ScrollView contentContainerStyle={style.userInputCont}>
                    <TextFeild
                        placeholder="Code"
                        header="Class Code"
                        updating={updating}
                        onChangeText={(text) => { setJoinCode(text) }}
                    />
                    <Button onPress={onSubmitCode} text="Join" />
                </ScrollView>
            </View>
        </Modal>
    );
}

const createStyle = (theme) => StyleSheet.create({
    container: {
        backgroundColor: theme.background,
        height: '100%',
        width: '100%',
        paddingTop: 40,
        zIndex: 2,
    },
    userInputCont: {
        width: '80%',
        height: 'auto',
        alignSelf: 'center',
        marginTop: 30,
        borderRadius: 10,
        paddingVertical: 10,
        flexDirection: 'column',
    }
});