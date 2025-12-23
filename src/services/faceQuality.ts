import { SingleFaceResult } from '../types';

export function validateFaceQuality(face: any): SingleFaceResult {
    const { bounds } = face;
    const minSize = 50;

    if (bounds.width < minSize || bounds.height < minSize) {
        return { isValid: false, error: 'Face too small' };
    }

    const rotationY = face.rotationY ?? face.headEulerAngleY ?? 0;
    const rotationZ = face.rotationZ ?? face.headEulerAngleZ ?? 0;
    const maxRotation = 35;

    if (Math.abs(rotationY) > maxRotation) {
        return { isValid: false, error: 'Please face the camera directly' };
    }

    if (Math.abs(rotationZ) > maxRotation) {
        return { isValid: false, error: 'Please keep your head straight' };
    }

    return { isValid: true, face };
}
