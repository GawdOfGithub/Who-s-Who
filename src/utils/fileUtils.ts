import * as RNFS from 'react-native-fs';

export async function copyToCache(imagePath: string): Promise<string> {
    let normalizedPath = imagePath;
    if (normalizedPath.startsWith('file://')) {
        normalizedPath = normalizedPath.replace('file://', '');
    }
    const fileName = `face_${Date.now()}.jpg`;
    const cachedPath = `${RNFS.CachesDirectoryPath}/${fileName}`;
    await RNFS.copyFile(normalizedPath, cachedPath);
    return cachedPath;
}

export async function cleanupCachedFile(cachedPath: string): Promise<void> {
    try {
        const exists = await RNFS.exists(cachedPath);
        if (exists) {
            await RNFS.unlink(cachedPath);
        }
    } catch (e) { }
}

export async function fileExists(path: string): Promise<boolean> {
    let normalizedPath = path;
    if (normalizedPath.startsWith('file://')) {
        normalizedPath = normalizedPath.replace('file://', '');
    }
    return RNFS.exists(normalizedPath);
}
