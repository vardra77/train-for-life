import { useColors } from '@/constants/theme';
import { resetPassword, updateUserPassword } from '@/src/api/auth';
import { updateIcon, updateProfile } from '@/src/api/profile';
import { Message } from '@/src/components/Message';
import { ModalHeader } from "@/src/components/ModalHeader";
import { TextField } from "@/src/components/TextField";
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import * as ImagePicker from "expo-image-picker";
import { useState } from 'react';
import { ActivityIndicator, Alert, Modal, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { reauthenticateUser } from '../api/auth';

const PASSWORD_PLACEHOLDER = "Type here to change password";
const PLACEHOLDER_IMAGE = require('@/assets/images/icon.png');
const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2MB in bytes

export function ProfileForm({ profile, visible, onClose }) {
    const theme = useColors();
    const style = createStyle(theme);

    if (!profile) {
        return (
            <View style={style.container}>
                <ActivityIndicator size="large" />
            </View>
        );
    }

    const [name, setName] = useState(profile.Name);
    const [password, setPassword] = useState('');
    const [updatingPassword, setUpdatingPassword] = useState(false);
    const [updating, setUpdating] = useState(false);
    const [icon, setIcon] = useState(profile.Icon);

    async function onUpdateUsername() {
        setUpdating(true);
        await updateProfile(
            {
                Name: name
            }
        )
        setUpdating(false);
    }
    async function onUpdatePassword(oldPassword) {
        setUpdating(true);
        await reauthenticateUser(oldPassword);
        await updateUserPassword(password);
        setUpdating(false);
        setPassword('');
    }
    async function onResetPassword() {
        setUpdating(true);
        await resetPassword();
        setUpdating(false);
    }
    async function onPickImage() {
        let result = await ImagePicker.launchImageLibraryAsync(
            {
                allowsEditing: true,
                quality: 1
            }
        )
        if (!result.canceled) {
            const newImage = result.assets[0]
            if (newImage.fileSize > MAX_FILE_SIZE) {
                Alert.alert("Your image is to large!");
                return;
            };
            setIcon(newImage.uri);
            setUpdating(true);

            await updateIcon(newImage);

            setUpdating(false);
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
                <Message
                    visible={updatingPassword}
                    setVisible={setUpdatingPassword}
                    header={"Action needed"}
                    body={"Please enter your old password before resetting!"}
                    inputPlaceholder={"Enter your password"}
                    buttonText={"Submit"}
                    onSubmit={onUpdatePassword}
                    takesInput={true}
                />
                <ModalHeader title={"Edit Profile"} onClose={onClose} />
                <ScrollView contentContainerStyle={style.userInputCont}>
                    <View style={style.iconContainer}>
                        <Image
                            style={style.userIcon}
                            source={icon ? { uri: icon } : PLACEHOLDER_IMAGE}
                            cachePolicy="memory-disk"
                        />
                        <TouchableOpacity style={style.iconEdit} onPress={onPickImage}>
                            <Ionicons name="person-add" style={style.pencilIcon} />
                        </TouchableOpacity>
                    </View>
                    <TextField
                        header="Name"
                        onChangeText={setName}
                        loading={updating}
                        onSubmit={onUpdateUsername}
                        resetOnSubmit={true}
                        placeholder={profile.Name}
                    />
                    <TextField
                        header="Password"
                        placeholder={PASSWORD_PLACEHOLDER}
                        onChangeText={setPassword}
                        onSubmit={() => {
                            setUpdatingPassword(true)
                        }}
                        loading={updating}
                        resetOnSubmit={true}
                        secureTextEntry={true}
                    />
                    <TouchableOpacity style={style.resetPassBtn} onPress={onResetPassword}>
                        <Text style={style.resetPassText}>Forgot password?</Text>
                    </TouchableOpacity>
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
    },
    iconContainer: {
        width: '100%',
        marginBottom: 25
    },
    iconEdit: {
        backgroundColor: theme.button,
        width: 60,
        height: 60,
        position: 'absolute',
        alignSelf: 'center',
        borderRadius: 90,
        marginTop: 125,
        marginLeft: 125
    },
    pencilIcon: {
        color: 'white',
        fontSize: 37,
        alignSelf: 'center',
        marginTop: 12
    },
    userIcon: {
        width: 175,
        height: 175,
        borderRadius: 90,
        borderColor: 'white',
        borderWidth: 2,
        alignSelf: 'center',
    },
    resetPassBtn: {
        width: 175,
        height: 20,
        marginLeft: 5
    },
    resetPassText: {
        color: theme.text,
        fontWeight: 'bold'
    }
});