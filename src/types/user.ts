export type FaceEmbedding = number[];

export interface UserRecord {
    id: string;
    name: string;
    embedding: FaceEmbedding;
    enrolledAt: number;
}
