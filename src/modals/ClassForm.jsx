import { useColors } from '@/constants/theme';
import { create, join } from '@/src/api/classes';
import { Button } from "@/src/components/Button";
import { ModalHeader } from "@/src/components/ModalHeader";
import { TextField } from "@/src/components/TextField";
import { useState } from "react";
import { Modal, ScrollView, StyleSheet, View } from "react-native";
import SwitchSelector from "react-native-switch-selector";

const options = [
    { label: "Join", value: false },
    { label: "Create", value: true },
];

export function ClassForm({ visible, onClose }) {
    const theme = useColors();
    const style = createStyle(theme);

    const [joinCode, setJoinCode] = useState("");
    const [name, setName] = useState("");

    const [updating, setUpdating] = useState(false);
    const [creating, setCreating] = useState(false);

    const handleClose = () => {
        setUpdating(false);
        setCreating(false);
        setName("")
        setJoinCode("");
        onClose();
    }

    async function onSubmitCode() {
        setUpdating(true);
        await join(joinCode);
        handleClose();
    }

    async function onSubmitClassInfo() {
        setUpdating(true);
        await create(name);
        handleClose();
    }

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={style.container}>
                <ModalHeader title={"Manage Classes"} onClose={onClose} />
                <ScrollView contentContainerStyle={style.userInputCont}>
                    <SwitchSelector
                        initial={0}
                        onPress={value => setCreating(value)}
                        hasPadding
                        options={options}
                        backgroundColor={theme.background}
                        buttonColor={theme.button}
                        textColor={theme.text}
                        testID="gender-switch-selector"
                        accessibilityLabel="gender-switch-selector"
                        style={style.pageToggle}
                    />

                    {
                        (creating) && (
                            <TextField
                                placeholder="Name"
                                header="Class Name"
                                updating={updating}
                                onChangeText={(text) => { setName(text) }}
                            />
                        ) || (
                             <TextField
                                placeholder="Code"
                                header="Class Code"
                                updating={updating}
                                onChangeText={(text) => { setJoinCode(text) }}
                            />
                        )
                    }
                    <Button onPress={creating && onSubmitClassInfo || onSubmitCode} text={creating && "Create" || "Join"} />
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
    },
    pageToggle: {
        marginBottom: 75,
    }
});