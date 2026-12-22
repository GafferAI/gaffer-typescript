import { BehaviourApi, ClubsApi, CompetitionsApi, HealthApi, PhysicalApi, PlayersApi, ProfilesApi, SimilarityApi, StyleApi, type Problem } from "./index.js";
export * from "./index.js";
export interface ClientOptions {
    apiKey?: string;
    baseURL?: string;
}
export declare class GafferError extends Error {
    name: string;
}
export declare class APIError extends GafferError {
    readonly status: number;
    readonly headers: Headers;
    readonly problem: Problem | undefined;
    constructor(status: number, headers: Headers, problem: Problem | undefined);
}
export declare class BadRequestError extends APIError {
}
export declare class UnauthorizedError extends APIError {
}
export declare class ForbiddenError extends APIError {
}
export declare class NotFoundError extends APIError {
}
export declare class ConflictError extends APIError {
}
export declare class UnprocessableEntityError extends APIError {
}
export declare class ServiceError extends APIError {
}
export declare class Gaffer {
    static GafferError: typeof GafferError;
    static APIError: typeof APIError;
    static BadRequestError: typeof BadRequestError;
    static UnauthorizedError: typeof UnauthorizedError;
    static ForbiddenError: typeof ForbiddenError;
    static NotFoundError: typeof NotFoundError;
    static ConflictError: typeof ConflictError;
    static UnprocessableEntityError: typeof UnprocessableEntityError;
    static ServiceError: typeof ServiceError;
    readonly players: PlayersApi;
    readonly clubs: ClubsApi;
    readonly competitions: CompetitionsApi;
    readonly style: StyleApi;
    readonly behaviour: BehaviourApi;
    readonly physical: PhysicalApi;
    readonly similarity: SimilarityApi;
    readonly profiles: ProfilesApi;
    readonly health: HealthApi;
    constructor({ apiKey, baseURL, }?: ClientOptions);
}
export default Gaffer;
