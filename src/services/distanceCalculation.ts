import { FaceEmbedding } from '../types';

export function calculateEuclideanDistance(
    embedding1: FaceEmbedding,
    embedding2: FaceEmbedding
): number {
    if (embedding1.length !== embedding2.length) {
        throw new Error('Embedding dimension mismatch');
    }

    let sumSquaredDiff = 0;
    for (let i = 0; i < embedding1.length; i++) {
        const diff = embedding1[i] - embedding2[i];
        sumSquaredDiff += diff * diff;
    }

    return Math.sqrt(sumSquaredDiff);
}

export function calculateCosineSimilarity(
    embedding1: FaceEmbedding,
    embedding2: FaceEmbedding
): number {
    let dotProduct = 0;
    let norm1 = 0;
    let norm2 = 0;

    for (let i = 0; i < embedding1.length; i++) {
        dotProduct += embedding1[i] * embedding2[i];
        norm1 += embedding1[i] * embedding1[i];
        norm2 += embedding2[i] * embedding2[i];
    }

    const denominator = Math.sqrt(norm1) * Math.sqrt(norm2);
    if (denominator === 0) return 0;

    return dotProduct / denominator;
}
