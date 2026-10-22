import { getUrl, upload } from '@/src/api/storage';
import { add, get, update } from '@/src/api/store';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

var profileCacheName = "cachedProfile";
var pictureStoragePath = "/icons/";
var firestoreName = "Users";
var updateInterval = 2000;

// Cached data
const profileCache = {
    lastUpdated: null,
    currentUser: null,
    formattedClasses: null,
    cachedProfile: null,
    initailized: false
}

// Listeners
const listeners = new Set()

const notify = (profile) => {
    listeners.forEach(listener => listener(profile));
}

// Gets the cached user
const getCachedUser = () => {
    const user = profileCache.currentUser;
    if (!user) {
        throw Error("User is not currently set or is null");
    }
    return user;
}

// Setter method that updates the profile and its cache
const updateCache = async (updated) => {
    if (!canUpdate()) {
        console.warn("Failed to update profile, must have a delay in between updates!");
        return;
    }
    try {
        const convertedJson = JSON.stringify(updated);
        await AsyncStorage.setItem(profileCacheName, convertedJson);

        notify(updated);
        profileCache.lastUpdated = Date.now();
        profileCache.cachedProfile = updated;
    } catch (e) {
        throw Error(e);
    }
}

// Creates a new user doc in the given firestore collection
const createDatabase = async (data) => {
    const user = getCachedUser();
    if (!user) return;

    try {
        return await add(
            firestoreName,
            data,
            user.uid
        );
    } catch (e) {
        throw Error(e);
    }
}

// Retrives the users profile doc from the given collection
const getDatabase = async () => {
    const user = getCachedUser();
    if (!user) return;

    try {
        return await get(
            firestoreName,
            user.uid
        )
    } catch (e) {
        return;
    }
}

// Returns a boolean value which is based off of the last profile update
const canUpdate = () => {
    const now = Date.now();
    const last = profileCache.lastUpdated;
    return (!last || now - last >= updateInterval);
}

// Subscribes to the profile update listener
export function subscribe(listener) {
    listeners.add(listener);
    return () => listeners.delete(listener);
}
// Cache function for storing the current user
export function cacheUser(user) {
    profileCache.currentUser = user;
}

// Removes the cached profile
export async function remove() {
    if (!profileCache.cachedProfile) return;

    await updateCache(null);
    profileCache.initailized = false;
}

// Returns the cached profile, if not currently stored retrives it from async storage
export async function getCache() {
    var profile = profileCache.cachedProfile;
    if (!profile) {
        try {
            const jsonVal = await AsyncStorage.getItem(profileCacheName);
            profile = (jsonVal != null ? JSON.parse(jsonVal) : null);
        } catch (e) {
            throw Error("Error getting profile: ", e);
        }
    }
    return profile;
}

// Initailization function, creates a new profile if one does not exsist
export async function initailize() {
    if(profileCache.initailized) return;
    
    const user = getCachedUser();
    if (!user) return;

    var profile = await getDatabase();
    if (!profile) {
        console.log("Profile for the current user does not exsist, creating a new one!");

        //* Edit data template here *
        profile = await createDatabase({
            Name: user.displayName,
            Icon: "",
            Classes: []
        });
    }

    await updateCache(profile);
    profileCache.initailized = true;
}

// Updates the database and cache with the new data
export async function updateProfile(updates) {
    if (!canUpdate()) return;

    const user = getCachedUser();
    if (!user) return;

    try {
        await update(
            firestoreName,
            updates,
            user.uid
        );

        const current = await getCache();
        const final = { ...current, ...updates };
        await updateCache(final);
    } catch (e) {
        throw Error(e);
    }
}

// Updates the user profile picture creating a reference via firbase storage
export async function updateIcon(icon) {
    const user = getCachedUser();
    if (!user) return;

    var path = null
    try {
        path = await upload(icon, user.uid, pictureStoragePath);

        if (!path) return;
        const url = await getUrl(path);
        updateProfile(
            {
                Icon: url
            }
        )
    } catch (e) {
        throw Error(e);
    }
}

// Allows pages and components to access the users profile
export function useProfile() {
    const [profile, setProfile] = useState(null);
    const [loadingProfile, setLoadingProfile] = useState(true);

    useEffect(() => {
        let mounted = true;
        const load = async () => {
            if (!mounted) return;
            const data = await getCache();
            setProfile(data);
            setLoadingProfile(false);
        }

        const unsubscribe = subscribe((updated) => {
            setProfile(updated);
        })

        load();

        return () => {
            mounted = false;
            unsubscribe();
        }
    }, []);

    return { profile, loadingProfile }
}

