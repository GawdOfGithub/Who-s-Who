import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserRecord } from '../types';
import { STORAGE_KEY } from '../config';

export async function saveEnrolledUsers(users: UserRecord[]): Promise<void> {
    const jsonValue = JSON.stringify(users);
    await AsyncStorage.setItem(STORAGE_KEY, jsonValue);
}

export async function loadEnrolledUsers(): Promise<UserRecord[]> {
    const jsonValue = await AsyncStorage.getItem(STORAGE_KEY);
    if (jsonValue === null) {
        return [];
    }
    return JSON.parse(jsonValue);
}

export async function clearEnrolledUsers(): Promise<void> {
    await AsyncStorage.removeItem(STORAGE_KEY);
}
