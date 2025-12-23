import { UserRecord } from './user';

export type AppMode = 'enrollment' | 'recognition';

export interface AppState {
    mode: AppMode;
    isProcessing: boolean;
    statusMessage: string;
    enrolledUsers: UserRecord[];
}
