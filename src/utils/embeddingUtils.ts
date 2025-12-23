import { FaceEmbedding } from '../types';

export function normalizeEmbedding(embedding: FaceEmbedding): FaceEmbedding {
    let magnitude = 0;
    for (const val of embedding) {
        magnitude += val * val;
    }
    magnitude = Math.sqrt(magnitude);
    if (magnitude === 0) return embedding;
    return embedding.map(val => val / magnitude);
}
