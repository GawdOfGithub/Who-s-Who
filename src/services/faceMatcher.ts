import { FaceEmbedding, UserRecord, RecognitionResult } from '../types';
import { RECOGNITION_THRESHOLD } from '../config';
import { calculateEuclideanDistance } from './distanceCalculation';

export function findClosestMatch(
    embedding: FaceEmbedding,
    userDatabase: UserRecord[]
): { user: UserRecord | null; distance: number } {
    let closestUser: UserRecord | null = null;
    let minDistance = Infinity;

    for (const user of userDatabase) {
        const distance = calculateEuclideanDistance(embedding, user.embedding);
        if (distance < minDistance) {
            minDistance = distance;
            closestUser = user;
        }
    }

    return { user: closestUser, distance: minDistance };
}

export function recognizeFace(
    embedding: FaceEmbedding,
    userDatabase: UserRecord[],
    threshold: number = RECOGNITION_THRESHOLD
): RecognitionResult {
    if (userDatabase.length === 0) {
        return { recognized: false, confidence: 0, distance: Infinity, error: 'No users enrolled' };
    }

    const { user, distance } = findClosestMatch(embedding, userDatabase);

    if (!user) {
        return { recognized: false, confidence: 0, distance: Infinity };
    }

    const isMatch = distance < threshold;
    const confidence = isMatch ? Math.max(0, 1 - distance / threshold) : 0;

    return {
        recognized: isMatch,
        user: isMatch ? user : undefined,
        confidence,
        distance,
    };
}
