import * as cache from '@/src/api/cache';
import { collection, deleteDoc, doc, getDoc, getDocs, getFirestore, query, setDoc, updateDoc } from "@react-native-firebase/firestore";
import uuid from "react-native-uuid";

const db = getFirestore();

export async function add(
    store,
    data,
    docID = uuid.v4(),
    subStore
) {
    const ref = doc(db, store, docID);
    try {
        await setDoc(ref, data);
        cache.set(docID, (subStore || store), data);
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
        cache.remove(docID, store)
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
    const cached = cache.get(docID, store);
    try {
        await updateDoc(ref, data);

        if (cached) {
            cache.set(docID, store, {...cached, ...data});
        }
    } catch (e) {
        console.error("Error updating document, ", docID, " ", e);
        return;
    }
}

export async function get(
    store,
    docID
) {
    const cached = cache.get(docID, store)
    if(cached) {
        return {...cached, id: docID};;
    }
    const ref = doc(db, store, docID);
    try {
        const data = (await getDoc(ref)).data();
        cache.set(docID, store, data);
        return {...data, id: docID};
    } catch (e) {
        console.error("Error getting document, ", docID, " ", e);
        return;
    }
}

export async function queryDocs(
    store,
    ...fields
) {
    const collectionRef = collection(db, store);
    const q = query(collectionRef, ...fields);
    try {
        const querySnapshot = await getDocs(q);
        const docs = [];

        querySnapshot.forEach(doc => {
            docs.push({ id: doc.id, ...doc.data() });
        });
        return docs;
    } catch (e) {
            console.log(store);
        console.error("Error querying documents, ", e);
        return;
    }
}