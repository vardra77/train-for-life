import { getUserID } from '@/src/api/auth';
import { getCache, updateProfile } from '@/src/api/profile';
import { add, get, queryDocs, update } from '@/src/api/store';
import { where } from '@react-native-firebase/firestore';

var firestoreName = "Classes";
var codeMin = 7;

// Generates a unique code that is different 
const generateCode = async () => {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < codeMin; i++) {
        result += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    if (await getByJoinCode(result)) {
        return await generateCode();
    }

    return result;
}

// Returns the data for the class via its join code parameter
const getByJoinCode = async (code) => {
    try {
        const classes = await queryDocs(
            firestoreName,
            where("JoinCode", "==", code)
        );
        return classes[0];
    } catch (e) {
        throw Error(e);
    }
}

// Removes the specified class from the users classes
const removeClassFromUser = async (userId, id) => {
    try {
        const userData = await get("Users", userId);
        if (!userData) return;

        const newClassList = userData.Classes.filter(classId => classId !== id);
        await update(
            "Users",
            {
                Classes: newClassList
            },
            userId
        );
    } catch (e) {
        throw Error(e);
    }

}

// Return the data for the class via its uuid
export async function getById(id) {
    try {
        const data = await get(
            firestoreName,
            id
        )
        return data;
    } catch (e) {
        throw Error(e);
    }
}

// Joins the user to the given class via its join code
export async function join(
    code
) {
    if (code.length < codeMin) {
        alert("Please enter a valid join code!");
        return;
    }
    const profile = await getCache();
    const classData = await getByJoinCode(code);

    const classId = classData.id;
    if (profile.Classes.includes(classData.id)) {
        alert("You are already in this class!")
        return;
    }
    try {
        await updateProfile(
            {
                Classes: [...profile.Classes, classId]
            }
        );
    } catch (e) {
        throw Error(e);
    }

    const userID = getUserID();
    try {
        await update(
            firestoreName,
            {
                Users: [...classData.Users, userID]
            },
            classData.id
        )
    } catch {
        throw e;
    }
}

// Takes in a name and other inputs, and creates a new class
export async function create(
    name
) {
    if (!name || name == "") {
        alert("Enter a valid name!");
        return;
    }

    const userID = getUserID();
    const joinCode = await generateCode();

    const data = {
        Name: name,
        Owner: userID,
        JoinCode: joinCode,
        Users: [],
        Workouts: []
    }

    try {
        await add(
            firestoreName,
            data
        )
        await join(joinCode);
    } catch (e) {
        throw Error(e);
    }
}

// Removes the user and the relavant information from the data store
export async function removeUser(userId, classId) {
    const classData = await get(firestoreName, classId);
    if (!classData) return;

    const newUserList = classData.Users.filter(user => user !== userId);
    try {
        await update(
            firestoreName,
            {
                Users: newUserList
            },
            classId
        );
        await removeClassFromUser(userId, classId);
    } catch (e) {
        throw Error(e);
    }
}

// Takes in an array list of class id's and formats them into a usable list that the dropdown component can use
export async function format(
    ids
) {
    if (!ids || ids.length <= 0) return;

    const names = [];
    for (const id of ids) {
        const data = await getById(id);
        names.push(
            {
                name: data.Name,
                id: id
            }
        )
    }
    return names
}

export async function formatMembers(data) {
    const members = [];
    for (const userId of data?.Users || []) {
        const data = await get("Users", userId);
        if (!data) continue;

        members.push({
            name: data.Name,
            id: userId,
            icon: data.Icon
        });
    }

    return members;
}

// Takes in a list of classes and a name, and returns the id from the name of the class
export function getIDFromName(list, name) {
    for (const data of list) {
        if (data.name == name) {
            return data.id;
        }
    }
}
