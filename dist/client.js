import { CompetitionsApi, Configuration, HealthApi, PlayersApi, ProblemFromJSON, StyleApi, VERSION, } from "./index.js";
export * from "./index.js";
export class GafferError extends Error {
    name = this.constructor.name;
}
export class APIError extends GafferError {
    status;
    headers;
    problem;
    constructor(status, headers, problem) {
        super(problem?.detail ?? problem?.title ?? `HTTP ${status}`);
        this.status = status;
        this.headers = headers;
        this.problem = problem;
    }
}
export class BadRequestError extends APIError {
}
export class UnauthorizedError extends APIError {
}
export class ForbiddenError extends APIError {
}
export class NotFoundError extends APIError {
}
export class ConflictError extends APIError {
}
export class UnprocessableEntityError extends APIError {
}
export class ServiceError extends APIError {
}
const errors = {
    400: BadRequestError,
    401: UnauthorizedError,
    403: ForbiddenError,
    404: NotFoundError,
    409: ConflictError,
    422: UnprocessableEntityError,
};
async function throwOnError({ response }) {
    if (response.ok) {
        return;
    }
    const problem = response.headers.get("Content-Type")?.includes("json")
        ? ProblemFromJSON(await response.json())
        : undefined;
    const ErrorClass = response.status >= 500 ? ServiceError : (errors[response.status] ?? APIError);
    throw new ErrorClass(response.status, response.headers, problem);
}
const process = globalThis.process;
export class Gaffer {
    static GafferError = GafferError;
    static APIError = APIError;
    static BadRequestError = BadRequestError;
    static UnauthorizedError = UnauthorizedError;
    static ForbiddenError = ForbiddenError;
    static NotFoundError = NotFoundError;
    static ConflictError = ConflictError;
    static UnprocessableEntityError = UnprocessableEntityError;
    static ServiceError = ServiceError;
    players;
    style;
    competitions;
    health;
    constructor({ apiKey = process?.env.GAFFER_API_KEY, baseURL = process?.env.GAFFER_BASE_URL, } = {}) {
        if (!apiKey) {
            throw new GafferError("Pass apiKey or set the GAFFER_API_KEY environment variable.");
        }
        const configuration = new Configuration({
            basePath: baseURL,
            apiKey,
            // Browsers either drop User-Agent or, like Firefox, send it and fail the CORS preflight.
            headers: process ? { "User-Agent": `gaffer-typescript/${VERSION}` } : {},
            middleware: [{ post: throwOnError }],
        });
        this.players = new PlayersApi(configuration);
        this.style = new StyleApi(configuration);
        this.competitions = new CompetitionsApi(configuration);
        this.health = new HealthApi(configuration);
    }
}
export default Gaffer;
