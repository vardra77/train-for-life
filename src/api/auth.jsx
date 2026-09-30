import { getApp } from '@react-native-firebase/app';
import { createUserWithEmailAndPassword, EmailAuthProvider, getAuth, reauthenticateWithCredential, sendPasswordResetEmail, signInWithEmailAndPassword, signOut, updatePassword, updateProfile } from '@react-native-firebase/auth';
import { Alert } from 'react-native';

// Variables
const MIN_PASSWORD_LEN = 7;

const auth = getAuth(getApp());

const getFormattedMsg = (message) => {
    return message?.replace(/^\[auth\/[^\]]+\]\s*/, "");
}

// Methods
export function get() {
    return auth;
}

export function getUserID() {
    return auth.currentUser.uid;
}

export async function register(email, password, username) {
    try {
        const credentials = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        const user = credentials.user;

        await updateProfile(user, {
            displayName: username
        });

        return credentials;

    } catch (e) {
        Alert.alert(
            "Error",
            getFormattedMsg(e?.message) || "An unknown error occurred."
        );

        return;
    }
}

export async function signIn(email, password) {
    try {
        const credentials = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );

        return credentials;

    } catch (e) {
        Alert.alert(
            "Error",
            getFormattedMsg(e?.message) || "An unknown error occurred."
        );

        return;
    }
}

export async function reauthenticateUser(password) {
    const user = auth.currentUser;
    if (!user) return;

    const credentials = EmailAuthProvider.credential(user.email, password);

    try {
        await reauthenticateWithCredential(user, credentials);
    } catch (e) {
        console.error("Error reauthenticating user: ", e);
        return;
    }
}

export async function updateUserPassword(newPassword) {
    const user = auth.currentUser;
    if (!user) return;

    if (newPassword.length < MIN_PASSWORD_LEN) {
        Alert.alert(`Password must be a minimum of ${MIN_PASSWORD_LEN} characters!`);
        return;
    }

    try {
        await updatePassword(user, newPassword);
    } catch (e) {
        console.error("Error setting password: ", e);
        Alert.alert("A problem occoured when resetting your password. Please try again later.")
        return;
    }
}

export async function logUserOut() {
    try {
        await signOut(auth);
    } catch(e) {
        console.error(`Error signing user out: ${e}`);
        return;
    }
}

export async function resetPassword() {
    const user = auth.currentUser;
    if (!user) return;

    try {
        await sendPasswordResetEmail(auth, user.email);
        Alert.alert(`A password reset email has been sent to ${user.email}.`)
    } catch (e) {
        console.error("Error sending password reset email:", e);
        return;
    }
}