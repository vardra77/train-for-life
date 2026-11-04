import { useColors } from '@/constants/theme';
import { register, signIn } from "@/src/api/auth";
import { Button } from "@/src/components/Button";
import { ModalHeader } from "@/src/components/ModalHeader";
import { TextField } from "@/src/components/TextField";
import { Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { useState } from "react";

export function AccountForm({
    isCreating,
    visible,
    onClose
}
) {
    const theme = useColors();
    const style = createStyle(theme);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [updating, setUpdating] = useState(false);

    const buttonText = !isCreating ? "Sign in" : "Create";
    const headerText = !isCreating ? "Log in" : "Create account";

    const onSubmit = () => {
        setUpdating(true);
        if (isCreating) {
            if (name == "" || email == "" || password == "") {
                alert("Please fill in all fields to create an account.")
                return
            } else if (password.length < 8) {
                alert("Password must be at least 8 characters long.")
                return
            }

            register(
                email,
                password,
                name
            )
        } else {
            signIn(
                email,
                password
            )
        }
    }

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visible}
            onRequestClose={onClose}
        >
            <View style={style.container}>
                <ModalHeader title={headerText} onClose={onClose} />
                <ScrollView contentContainerStyle={style.contents}>
                    <TextField
                        placeholder="123@email.com"
                        header="Email Adress"
                        loading={updating}
                        onChangeText={(text) => { setEmail(text) }}
                    />

                    {
                        (isCreating) && (
                            <TextField
                                placeholder="Name"
                                header="Name"
                                loading={updating}
                                onChangeText={(text) => { setName(text) }}
                            />
                        )
                    }

                    <TextField
                        placeholder="Password"
                        header="Password"
                        secureTextEntry={true}
                        loading={updating}
                        onChangeText={(text) => { setPassword(text) }}
                    />

                    {
                        (!isCreating) && (
                            <TouchableOpacity style={style.passwordBtn} onPress={() => { resetPassword(email) }}>
                                <Text style={style.passwordText}>Forgot password?</Text>
                            </TouchableOpacity>
                        )
                    }

                    <Button style={style.button} onPress={onSubmit} text={buttonText} />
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
    contents: {
        width: '80%',
        height: 'auto',
        alignSelf: 'center',
        marginTop: 30,
        borderRadius: 10,
        paddingVertical: 10,
        flexDirection: 'column',
    },
    button: {
        width: '100%',
        height: 60,
        alignSelf: 'center',
        marginTop: 20,
        borderRadius: 15,
        backgroundColor: '#3c3b3bff'
    },
    passwordBtn: {
        width: 200,
        height: 30,
        marginBottom: 5
    },
    passwordText: {
        color: theme.tint,
        fontWeight: 'bold',
        marginLeft: 5,
        fontSize: 20
    }
})