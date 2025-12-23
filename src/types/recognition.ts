import { UserRecord } from './user';

export interface RecognitionResult {
    recognized: boolean;
    user?: UserRecord;
    confidence: number;
    distance: number;
    error?: string;
}
