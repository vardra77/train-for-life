import { collection, deleteDoc, doc, getDoc, getDocs, getFirestore, query, setDoc, updateDoc, where } from "@react-native-firebase/app/dist/module/internal/web/firebaseFirestore";
import uuid from "react-native-uuid";

const db = getFirestore();

export async function add(
    store,
    data,
    docID = uuid.v4()
) {
    const ref = doc(db, store, docID);
    try {
        await setDoc(ref, data);
        return;
    } catch (e) {
        console.error("Error setting document, ", docID, " ", e);
        return;
    }
}

export async function remove(
    store,
    docID
) {
    const ref = doc(db, store, docID);
    try {
        await deleteDoc(ref);
        return;
    } catch (e) {
        console.error("Error deleting document, ", docID, " ", e);
        return;
    }
}

export async function update(
    store,
    data,
    docID
) {
    const ref = doc(db, store, docID)
    try {
        await updateDoc(ref, data);
        return;
    } catch (e) {
        console.error("Error updating document, ", docID, " ", e);
        return;
    }
}

export async function get(
    store,
    docID
) {
    const ref = doc(db, store, docID);
    try {
        return await getDoc(ref);
    } catch (e) {
        console.error("Error getting document, ", docID, " ", e);
        return;
    }
}

export async function query(
    store,
    field,
    value
) {
    const collectionRef = collection(db, store);
    const q = query(collectionRef, where(field, "==", value));
    try {
        const querySnapshot = await getDocs(q);
        const docs = [];

        querySnapshot.forEach(doc => {
            docs.push({ id: doc.id, ...doc.data() });
        });
        return docs;
    } catch (e) {
        console.error("Error querying documents, ", e);
        return;
    }
}