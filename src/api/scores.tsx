import { getUserID } from '@/src/api/auth';
import { add, get, queryDocs } from '@/src/api/store';
import { Callback } from '@react-native-async-storage/async-storage/lib/typescript/types';
import { Timestamp, where } from '@react-native-firebase/firestore';

const firestoreName = 'Scores';
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export interface Score {
  id?: string;
  User: string;
  Value?: string;
  Workout: string;
  Date: Timestamp;
  Notes: string;
  Bumps: number;
}

export interface FormattedScore {
  name: string;
  icon: string;
  score: string;
  // units: string;
  notes: string;
  id: string;
}

export interface ReportDataPoint {
  value: number;
  label: string;
}

// Listeners
const listeners = new Set()

const notify = () => {
  listeners.forEach((listener: any) => listener());
}

// Subscribes to the scores updated listener
export function subscribeToUpdate(listener: any): Callback {
    listeners.add(listener);
    return () => listeners.delete(listener);
}


// Utility for formatting a note ex: "Very long..."
const formatNote = (input: string, limit: number) => {
  if (!input) return '';
  if (input.length <= limit) return input;

  const trimmed = input.substring(0, limit);
  const lastSpace = trimmed.lastIndexOf(' ');
  if (lastSpace > 0) {
    return trimmed.substring(0, lastSpace) + '...';
  }
  return trimmed + '...';
}

// Creates a workout score via the workoutid and score value.
export async function log(
  workoutId: string,
  value: string,
  notes: string
): Promise<void> {
  if (value.length == 0) {
    alert("Please enter a valid score!");
    return;
  };

  const data: Omit<Score, 'id'> = {
    User: getUserID(),
    Value: value,
    Notes: notes,
    Date: Timestamp.fromDate(new Date()),
    Workout: workoutId,
    Bumps: 0
  };

  try {
    await add(firestoreName, data);
    notify();
  } catch (e: any) {
    throw Error(String(e));
  }
}

// Returns a list of scores via the given workout id
export async function getScoresByWorkout(
  workoutId: string
): Promise<Array<Score> | null> {
  try {
    const scores = await queryDocs(
      firestoreName,
      where('Workout', '==', workoutId),
    );

    if (!scores || scores.length === 0) return null;
    return scores as [];
  } catch (e: any) {
    throw Error(String(e));
  }
}

export async function format(
  scores: Array<Score>
): Promise<Array<FormattedScore>> {
  if (!scores || !Array.isArray(scores)) {
    return [];
  }
  const formatted: Array<FormattedScore> = [];
  for (const info of scores) {
    const userId = info.User;
    try {
      const userData: any = await get('Users', userId)
      if (!userData) {
        console.warn(`User data not found for ID: ${userId}`);
        continue;
      }
      const data: FormattedScore = {
        name: userData.Name,
        icon: userData.Icon,
        notes: formatNote(info.Notes, 10),
        id: userId,
        score: info.Value ?? ""
      };
      formatted.push(data)
    } catch (e) {
      console.error(e);
      continue;
    }
  }
  return formatted
}

// Return a compiled data table of all the workouts logged during the month per week
export async function getReport(): Promise<Array<ReportDataPoint>> {
  const now = new Date();
  const start = Timestamp.fromDate(new Date(now.getFullYear(), now.getMonth(), 1));
  const end = Timestamp.fromDate(new Date(now.getFullYear(), now.getMonth() + 1, 0));

  const userId = getUserID();
  const scores = await queryDocs(
    firestoreName,
    where('User', '==', userId),
    where("Date", ">=", start),
    where("Date", "<", end)
  );
  if (!scores || scores.length <= 0) return [];
  const plot: ReportDataPoint[] = [
    { value: 0, label: "Mon" },
    { value: 0, label: "Tue" },
    { value: 0, label: "Wed" },
    { value: 0, label: "Thu" },
    { value: 0, label: "Fri" },
    { value: 0, label: "Sat" },
    { value: 0, label: "Sun" },
  ];

  scores.forEach((info: Score) => {
    const date = info.Date.toDate();
    const day = days[date.getDay()];
    const point = plot.find(item => item.label === day);

    point && (point.value += 1);
  })

  return plot;
}
