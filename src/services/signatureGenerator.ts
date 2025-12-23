import { EmbeddingResult } from '../types';
import { detectSingleFace } from './singleFaceDetection';
import { generateLandmarkSignature } from './landmarkSignature';

export async function getFaceSignature(imagePath: string, face?: any): Promise<EmbeddingResult> {
    try {
        let detectedFace = face;

        if (!detectedFace) {
            const faceResult = await detectSingleFace(imagePath);
            if (!faceResult.isValid || !faceResult.face) {
                return { success: false, error: faceResult.error || 'No face detected' };
            }
            detectedFace = faceResult.face;
        }

        const signature = generateLandmarkSignature(detectedFace);
        return { success: true, embedding: signature };
    } catch (error) {
        const errorMessage = error instanceof Error ? error.message : 'Unknown error';
        return { success: false, error: errorMessage };
    }
}
