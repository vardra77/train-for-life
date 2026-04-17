import { useColors } from '@/constants/theme';
import { log } from '@/src/api/scores';
import { create } from "@/src/api/workouts";
import { Button } from "@/src/components/Button";
import { DropDown } from '@/src/components/DropDown';
import { ModalHeader } from "@/src/components/ModalHeader";
import { TextField } from "@/src/components/TextField";
import { useEffect, useState } from "react";
import { Modal, StyleSheet, View } from "react-native";

const resultTypes = [
    { name: 'Time' },
    { name: 'Weight' },
    { name: 'Reps' },
    { name: 'Distance' },
    { name: 'Other' },
]

export function WorkoutForm({ visible, date, data, classId, onClose }) {
    const theme = useColors();
    const style = createStyle(theme);

    // Creation
    const [name, setName] = useState("");
    const [type, setType] = useState("");
    const [desc, setDesc] = useState("");

    // Logging
    const [score, setScore] = useState("");
    const [notes, setNotes] = useState("");

    // States
    const [updating, setUpdating] = useState(false);

    // Handlers
    const onSubmitForm = async () => {
        setUpdating(true);
        try {
            if (!data && classId) {
                await create(
                    date,
                    name,
                    desc,
                    type,
                    classId
                )
            } else {
                await log(
                    data.id,
                    score,
                    notes
                )
            }
        } catch (e) {
            return;
        } finally {
            onClose();
        }
    }

    useEffect(() => {
        if (!visible) {
            setUpdating(false);
        }
    }, [visible]);

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={style.container}>
                <ModalHeader title={data && "Log Score" || "Create Workout"} onClose={onClose} />
                <View style={style.userInputCont}>
                    {
                        (data) && (
                            <>
                                <TextField
                                    placeholder={data.Units}
                                    header="Workout Score"
                                    loading={updating}
                                    onChangeText={(text) => { setScore(text) }}
                                />
                                <TextField
                                    placeholder="Notes"
                                    header="Workout Notes"
                                    loading={updating}
                                    onChangeText={(text) => { setNotes(text) }}
                                />
                            </>

                        ) || (
                            <>
                                <TextField
                                    placeholder="Name"
                                    header="Workout Name"
                                    loading={updating}
                                    onChangeText={(text) => { setName(text) }}
                                />
                                <DropDown
                                    items={resultTypes}
                                    placeholderText="Select Result Type"
                                    onUpdate={(item) => { setType(item) }}
                                    header="Result Type"
                                />
                                <TextField
                                    placeholder="Description"
                                    header="Workout Description"
                                    loading={updating}
                                    onChangeText={(text) => { setDesc(text) }}
                                />
                            </>
                        )
                    }
                    <Button text={data && "Log" || "Create"} onPress={onSubmitForm} />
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
    pageToggle: {
        marginBottom: 75,
    }
});