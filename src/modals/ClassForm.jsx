import { useColors } from '@/constants/theme';
import { create, getById, join } from '@/src/api/classes';
import { Button } from "@/src/components/Button";
import { ModalHeader } from "@/src/components/ModalHeader";
import { TextField } from "@/src/components/TextField";
import { ClassView } from "@/src/modals/ClassView";
import Ionicons from "@expo/vector-icons/Ionicons";
import { useState } from "react";
import { FlatList, Modal, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import SwitchSelector from "react-native-switch-selector";

const options = [
    { label: "Join", value: "Join" },
    { label: "Create", value: "Create" },
    { label: "Manage", value: "Manage" }
];

export function ClassForm({ visible, onClose, classes }) {
    const theme = useColors();
    const style = createStyle(theme);

    const [joinCode, setJoinCode] = useState("");
    const [name, setName] = useState("");
    const [page, setPage] = useState("Join");

    const [updating, setUpdating] = useState(false);
    const [viewing, setViewing] = useState(false);
    const [targetClass, setTargetClass] = useState(null);

    const handleClose = () => {
        setUpdating(false);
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

    async function onViewClass(current) {
        const data = await getById(current.id)
        if (!data) return;

        setTargetClass(data)
        setViewing(true);
    }

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={style.container}>
                <ClassView
                    visible={viewing}
                    onClose={() => setViewing(false)}
                    data={targetClass}
                />
                <ModalHeader title={"Manage Classes"} onClose={onClose} />
                <View style={style.userInputCont}>
                    <SwitchSelector
                        initial={0}
                        onPress={value => setPage(value)}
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
                        (page == "Create") && (
                            <>
                                <TextField
                                    placeholder="Name"
                                    header="Class Name"
                                    updating={updating}
                                    onChangeText={(text) => { setName(text) }}
                                />
                                <Button onPress={onSubmitClassInfo} text={"Create"} />
                            </>
                        ) || (page == "Join") && (
                            <>
                                <TextField
                                    placeholder="Code"
                                    header="Class Code"
                                    updating={updating}
                                    onChangeText={(text) => { setJoinCode(text) }}
                                />
                                <Button onPress={onSubmitCode} text={"Join"} />
                            </>
                        ) || (page == "Manage") && (
                            <View>
                                <Text style={style.classHeader}>Class list:</Text>
                                <View style={style.divider} />

                                {
                                    (!classes || classes.length == 0) && (
                                        <Text style={style.emptyText}>No classes <Ionicons style={style.emptyText} name="sad-outline"/></Text>
                                    ) || (
                                        <FlatList
                                            data={classes}
                                            renderItem={
                                                ({ item }) =>
                                                    <TouchableOpacity style={style.classButton} onPress={() => { onViewClass(item) }}>
                                                        <Text style={style.classBtnText}>{item.name} {<Ionicons style={style.caretArrow} size={20} name="caret-forward-outline" />}</Text>
                                                        <View style={style.divider} />
                                                    </TouchableOpacity>
                                            }
                                            keyExtractor={item => item.id}
                                        />
                                    )
                                }
                            </View>
                        )
                    }
                </View>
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
    classHeader: {
        color: theme.text,
        fontWeight: 'bold',
        marginBottom: 10,
        fontSize: 30,
    },
    pageToggle: {
        marginBottom: 40,
    },
    classButton: {
        alignSelf: 'center',
        width: '100%',
        flexxDirection: 'row',
        height: 50,
    },
    classBtnText: {
        color: theme.text,
        marginLeft: 5,
        marginBottom: 10,
        marginTop: 10,
        fontWeight: 'bold',
        fontSize: 25,
    },
    caretArrow: {
        color: theme.text,
        position: 'absolute',
        right: 20,
        top: 5,
    },
    divider: {
        width: '100%',
        height: 2,
        backgroundColor: '#c4c4c49a',
    },
    emptyText: {
        color: '#ffffff5b',
        fontSize: 18,
        marginLeft: 20,
        marginTop: 15,
    },
});