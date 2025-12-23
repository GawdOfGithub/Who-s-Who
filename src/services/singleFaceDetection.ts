import { SingleFaceResult } from '../types';
import { detectFaces } from './faceDetection';
import { validateFaceQuality } from './faceQuality';

export async function detectSingleFace(imagePath: string): Promise<SingleFaceResult> {
    const result = await detectFaces(imagePath);

    if (!result.success) {
        return { isValid: false, error: result.error };
    }

    if (result.faceCount === 0) {
        return { isValid: false, error: 'No face detected' };
    }

    if (result.faceCount > 1) {
        return { isValid: false, error: 'Multiple faces detected' };
    }

    const face = result.faces[0];
    const isValidQuality = validateFaceQuality(face);

    if (!isValidQuality.isValid) {
        return isValidQuality;
    }

    return { isValid: true, face };
}
