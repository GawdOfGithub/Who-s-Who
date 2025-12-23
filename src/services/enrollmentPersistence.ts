import { UserRecord } from '../types';
import { saveEnrolledUsers } from './userStorage';

export async function enrollAndPersistUser(
    newUser: UserRecord,
    existingUsers: UserRecord[]
): Promise<UserRecord[]> {
    const updatedUsers = [...existingUsers, newUser];
    await saveEnrolledUsers(updatedUsers);
    return updatedUsers;
}

export async function removeAndPersistUser(
    userId: string,
    existingUsers: UserRecord[]
): Promise<UserRecord[]> {
    const updatedUsers = existingUsers.filter(user => user.id !== userId);
    await saveEnrolledUsers(updatedUsers);
    return updatedUsers;
}
