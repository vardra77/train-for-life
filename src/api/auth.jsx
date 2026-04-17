import { getApp } from '@react-native-firebase/app';
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, updateProfile } from '@react-native-firebase/auth';

// Variables
const auth = getAuth(getApp());

// Methods
export function get() {
    return auth;
}

export function getUserID() {
    return auth.currentUser.uid;
}

export async function register(
    email,
    password,
    username
) {
    try {
        const credentatils = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        )

        await updateProfile(user, {
            displayName: displayName
        });
        return credentatils;
    } catch (e) {
        console.error("Error registering user: ", e);
        return;
    }
}

export async function signIn(
    email,
    password
) {
    try {
        const credentatils = await signInWithEmailAndPassword(email, password);
        return credentatils;
    } catch (e) {
        console.error("Error signing in: ", e);
        return;
    }
}