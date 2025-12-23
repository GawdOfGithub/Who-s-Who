import { FaceEmbedding } from '../types';
import { normalizeEmbedding } from '../utils';

export function generateLandmarkSignature(face: any): FaceEmbedding {
    const landmarks = face.landmarks || {};
    const bounds = face.bounds || { width: 1, height: 1 };
    const signature: number[] = [];

    const leftEye = landmarks.leftEye;
    const rightEye = landmarks.rightEye;
    const nose = landmarks.noseBase;
    const leftMouth = landmarks.leftMouth || landmarks.mouthLeft;
    const rightMouth = landmarks.rightMouth || landmarks.mouthRight;

    if (leftEye && rightEye) {
        const eyeDistance = Math.sqrt(
            Math.pow(rightEye.x - leftEye.x, 2) + Math.pow(rightEye.y - leftEye.y, 2)
        );
        signature.push(eyeDistance / bounds.width);
        const eyeCenterY = (leftEye.y + rightEye.y) / 2;
        signature.push(eyeCenterY / bounds.height);

        if (nose) {
            signature.push((nose.y - eyeCenterY) / bounds.height);
            signature.push(Math.abs(nose.x - (leftEye.x + rightEye.x) / 2) / bounds.width);
        }
    }

    if (leftMouth && rightMouth) {
        const mouthWidth = Math.abs(rightMouth.x - leftMouth.x);
        signature.push(mouthWidth / bounds.width);
        if (nose) {
            signature.push((leftMouth.y - nose.y) / bounds.height);
        }
    }

    signature.push(bounds.width / bounds.height);
    signature.push((face.rotationY ?? 0) / 90);
    signature.push((face.rotationZ ?? 0) / 90);

    while (signature.length < 16) {
        signature.push(0);
    }

    return normalizeEmbedding(signature);
}
