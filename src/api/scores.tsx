import { getUserID } from '@/src/api/auth';
import { add, get, queryDocs } from '@/src/api/store';
import { where } from '@react-native-firebase/firestore';

const firestoreName = 'Scores';

export interface Score {
  id?: string;
  User: string;
  Value?: string;
  Workout: string;
  Notes: string;
  Bumps: number;
}

interface FormattedScore {
  name: string;
  score: string;
  // units: string;
  notes: string;
  id: string;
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
    Workout: workoutId,
    Bumps: 0
  };

  try {
    await add(firestoreName, data);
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

