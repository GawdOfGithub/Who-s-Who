export interface FaceDetectionResult {
    success: boolean;
    faceCount: number;
    faces: any[];
    error?: string;
}

export interface SingleFaceResult {
    isValid: boolean;
    face?: any;
    error?: string;
}

export interface EmbeddingResult {
    success: boolean;
    embedding?: number[];
    error?: string;
}
