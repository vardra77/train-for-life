import { add, get, queryDocs } from '@/src/api/store';
import { Timestamp, where } from '@react-native-firebase/firestore';

const firestoreName = 'Workouts';

export interface Workout {
  id: string;
  Name: string;
  Description: string;
  Units: string;
  Date: Timestamp;
  Class: string;
  Results: Array<Record<string, unknown>>;
}

// Returns a range with two dates the min date and max date
const getDate = (date: Date): Timestamp => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  return Timestamp.fromDate(start);
};

// Return the data for the workout via its uuid
const getById = async (id: string): Promise<Workout | null> => {
  try {
    const data = await get(firestoreName, id);
    if (!data) return null;
    return data as Workout;
  } catch (e: any) {
    throw Error(String(e));
  }
};

// Creates the given workout, takes in the class id and other identfying parameters
export async function create(
  date: Date,
  name: string,
  description: string,
  units: string,
  classID: string
): Promise<void> {
  const timeStamp: Timestamp = getDate(date);
  const data: Omit<Workout, 'id'> = {
    Name: name,
    Description: description,
    Units: units,
    Date: timeStamp,
    Class: classID,
    Results: []
  };

  try {
    await add(firestoreName, data);
  } catch (e: any) {
    throw Error(String(e));
  }
}

// Return the data for the workout via its date and classID association
export async function getByDate(
  date: Date,
  classID: string
): Promise<Workout | null> {
  const targetDate = getDate(date);
  try {
    const workouts = await queryDocs(
      firestoreName,
      where('Class', '==', classID),
      where('Date', '==', targetDate)
    );

    if (!workouts || workouts.length === 0) return null;
    return workouts[0] as Workout;
  } catch (e: any) {
    throw Error(String(e));
  }
}
