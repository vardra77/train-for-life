import { add, queryDocs } from '@/src/api/store';
import { Timestamp, where } from '@react-native-firebase/firestore';

const firestoreName = 'Classes';

export interface Workout {
  id: string;
  Name: string;
  Description: string;
  Units: string;
  Date: Timestamp;
  Class: string;
  Results: Array<Record<string, unknown>>;
}

const getPath = (id: string) => {
  return `${firestoreName}/${id}/workouts`;
}

// Returns a range with two dates the min date and max date
const getDate = (date: Date): Timestamp => {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);

  return Timestamp.fromDate(start);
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
    await add(getPath(classID), data, undefined, firestoreName);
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
      getPath(classID),
      where('Class', '==', classID),
      where('Date', '==', targetDate)
    );

    if (!workouts || workouts.length === 0) return null;
    return workouts[0] as Workout;
  } catch (e: any) {
    throw Error(String(e));
  }
}
