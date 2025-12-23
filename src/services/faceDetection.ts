import FaceDetection from '@react-native-ml-kit/face-detection';
import { FaceDetectionResult } from '../types';
import { DEFAULT_DETECTION_OPTIONS } from '../config';
import { copyToCache, cleanupCachedFile, fileExists } from '../utils';

export async function detectFaces(imagePath: string): Promise<FaceDetectionResult> {
    let cachedPath: string | null = null;

    try {
        const exists = await fileExists(imagePath);
        if (!exists) {
            return { success: false, faceCount: 0, faces: [], error: 'Image not found' };
        }

        cachedPath = await copyToCache(imagePath);
        const detectPath = `file://${cachedPath}`;
        const faces = await FaceDetection.detect(detectPath, DEFAULT_DETECTION_OPTIONS);

        return { success: true, faceCount: faces.length, faces };
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return { success: false, faceCount: 0, faces: [], error: errorMessage };
    } finally {
        if (cachedPath) {
            await cleanupCachedFile(cachedPath);
        }
    }
}
