import { useState, useEffect, useCallback } from 'react';
import { AppState, FaceEmbedding, UserRecord } from '../types';
import { loadEnrolledUsers, enrollAndPersistUser } from '../services';

export function useAppState() {
    const [state, setState] = useState<AppState>({
        mode: 'recognition',
        isProcessing: false,
        statusMessage: 'Ready',
        enrolledUsers: [],
    });

    const [pendingEmbedding, setPendingEmbedding] = useState<FaceEmbedding | null>(null);

    useEffect(() => {
        const loadSavedUsers = async () => {
            try {
                const savedUsers = await loadEnrolledUsers();
                setState(prev => ({
                    ...prev,
                    enrolledUsers: savedUsers,
                    statusMessage: savedUsers.length > 0
                        ? `Loaded ${savedUsers.length} enrolled user(s)`
                        : 'Ready - Tap Capture to start',
                }));
            } catch (error) {
                setState(prev => ({ ...prev, statusMessage: 'Ready' }));
            }
        };
        loadSavedUsers();
    }, []);

    const updateStatus = useCallback((message: string) => {
        setState(prev => ({ ...prev, statusMessage: message }));
    }, []);

    const setProcessing = useCallback((isProcessing: boolean) => {
        setState(prev => ({ ...prev, isProcessing }));
    }, []);

    const toggleMode = useCallback(() => {
        setState(prev => ({
            ...prev,
            mode: prev.mode === 'enrollment' ? 'recognition' : 'enrollment',
        }));
    }, []);

    const enrollUser = useCallback(async (name: string): Promise<boolean> => {
        if (!pendingEmbedding || !name.trim()) return false;

        const newUser: UserRecord = {
            id: `user_${Date.now()}`,
            name: name.trim(),
            embedding: pendingEmbedding,
            enrolledAt: Date.now(),
        };

        const updatedUsers = await enrollAndPersistUser(newUser, state.enrolledUsers);
        setState(prev => ({ ...prev, enrolledUsers: updatedUsers }));
        setPendingEmbedding(null);
        return true;
    }, [pendingEmbedding, state.enrolledUsers]);

    return {
        state,
        pendingEmbedding,
        setPendingEmbedding,
        updateStatus,
        setProcessing,
        toggleMode,
        enrollUser,
    };
}
