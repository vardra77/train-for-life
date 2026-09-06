import {
    getDownloadURL,
    getStorage,
    putFile,
    ref
} from '@react-native-firebase/storage';

const storage = getStorage();

const getExtension = (file) => {
    if (file.mimeType) {
        return file.mimeType.split('/')[1];
    }

    return file.uri.split('.').pop();
};

export async function upload(src, name, path) {
    const extension = getExtension(src);

    if (!extension) {
        console.error("Unable to determine file extension");
        return;
    }

    const storagePath = `${path}/${name}.${extension}`;
    const reference = ref(storage, storagePath);

    try {
        await putFile(reference, src.uri);

        return storagePath;
    } catch (e) {
        console.error("Error uploading file:", e);
        return;
    }
}

export async function getUrl(path) {
    const reference = ref(storage, path);

    try {
        return await getDownloadURL(reference);
    } catch (e) {
        console.error("Error getting URL:", e);
        return;
    }
}