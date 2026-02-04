import { addDataToStore, getData, updateDataInStore } from '@/lib/firebase/firestore';
import { updateArray } from "@/lib/functions/UpdateArray";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';

var profileCacheName = "cachedProfile";
var firestoreName = "Users";
var updateInterval = 2000;

// Cached data
const profileCache = {
    lastUpdated : null,
    currentUser : null,
    formattedClasses : null,
    cachedProfile : null,
    initailized : false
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
const updateCache =  async (updated) => {
    if(!canUpdate()) {
        console.warn("Failed to update profile, must have a delay in between updates!");
        return;
    }
    try {
        const convertedJson = JSON.stringify(updated);
        await AsyncStorage.setItem(profileCacheName, convertedJson);
    } catch(e) {
        throw Error("Error updating cached profile: ", e);
    } finally {
        profileCache.cachedProfile = updated;
    }
}

// Creates a new user doc in the given firestore collection
const createDatabase = async (data) => {
    const user = getCachedUser();
    if (!user) return;

    try {
        return await addDataToStore(
            firestoreName,
            data,
            user.uid
        );
    } catch(e) {
        throw Error("Error creating firestore profile: ", e);
    }
}

// Retrives the users profile doc from the given collection
const getDatabase = async () => {
    const user = getCachedUser();
    if (!user) return;

    try {
        return await getData(
            firestoreName,
            user.uid
        )
    } catch(e) {
        return;
    }
}

// Returns a boolean value which is based off of the last profile update
const canUpdate = () => {
    const now = Date.now();
    const last = profileCache.lastUpdated;
    return (!last || now - last >= updateInterval);
}

// Cache function for storing the current user
export function cacheUser(user) {
    profileCache.currentUser = user;
}

// Removes the cached profile
export function remove() {
    if(profileCache.cachedProfile) return;

    updateCache(null);
    profileCache.initailized = false;
}

// Returns the cached profile, if not currently stored retrives it from async storage
export async function get() {
    var profile = profileCache.cachedProfile;
    if (!profile) {
        try {
            const jsonVal = await AsyncStorage.getItem(profileCacheName);
            console.log(JSON.parse(jsonVal));
            profile = (jsonVal != null ? JSON.parse(jsonVal) : null);
            console.log(profile)
        } catch(e) {
            throw Error("Error getting profile: ", e);
        }
    }
    return profile;
}

// Initailization function, creates a new profile if one does not exsist
export async function initailize() {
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

    updateCache(profile);
    profileCache.initailized = true;
}

// Updates the database and cache with the new data
export async function update(updates) {
    if (!canUpdate()) return;

    const user = getCachedUser();
    if (!user) return;

    try {
        await updateDataInStore(
            firestoreName,
            user.uid,
            updates
        );
    } catch(e) {
        throw Error("Error updating profile: ", e);
    } finally {
        const current = await get();
        const final = updateArray(current, updates)
        await updateCache(final);
    }
}

// Allows pages and components to access the users profile
export function use() {
    const [profile, setProfile] = useState(null);
    const [loadingProfile, setLoadingProfile] = useState(true);

    useEffect(() => {
        const load = async () => {
            const data = await get();
            setProfile(data);
            setLoadingProfile(false);
        }

        load();
    }, [profileCache.initailized]);

    return {profile, loadingProfile}
}

