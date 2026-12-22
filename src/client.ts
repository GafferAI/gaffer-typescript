import {
  BehaviourApi,
  ClubsApi,
  CompetitionsApi,
  Configuration,
  HealthApi,
  PhysicalApi,
  PlayersApi,
  ProblemFromJSON,
  ProfilesApi,
  SimilarityApi,
  StyleApi,
  VERSION,
  instanceOfProblem,
  querystring,
  type HTTPQuery,
  type Problem,
  type ResponseContext,
} from "./index.js";

export * from "./index.js";

export interface ClientOptions {
  apiKey?: string;
  baseURL?: string;
}

export class GafferError extends Error {
  override name = this.constructor.name;
}

export class APIError extends GafferError {
  constructor(
    readonly status: number,
    readonly headers: Headers,
    readonly problem: Problem | undefined,
  ) {
    super(problem?.detail ?? problem?.title ?? `HTTP ${status}`);
  }
}

export class BadRequestError extends APIError {}
export class UnauthorizedError extends APIError {}
export class ForbiddenError extends APIError {}
export class NotFoundError extends APIError {}
export class ConflictError extends APIError {}
export class UnprocessableEntityError extends APIError {}
export class ServiceError extends APIError {}

const errors: Record<number, typeof APIError> = {
  400: BadRequestError,
  401: UnauthorizedError,
  403: ForbiddenError,
  404: NotFoundError,
  409: ConflictError,
  422: UnprocessableEntityError,
};

// A proxy in front of the API can answer with any body, also under a JSON content type.
function parseProblem(body: string): Problem | undefined {
  try {
    const json = JSON.parse(body);
    return instanceOfProblem(json) ? ProblemFromJSON(json) : undefined;
  } catch {
    return undefined;
  }
}

async function throwOnError({ response }: ResponseContext): Promise<void> {
  if (response.ok) {
    return;
  }
  const problem = parseProblem(await response.text());
  const ErrorClass = response.status >= 500 ? ServiceError : (errors[response.status] ?? APIError);
  throw new ErrorClass(response.status, response.headers, problem);
}

// An empty Set means the same as leaving the parameter out; the generator would send `include=`.
function stringifyQuery(query: HTTPQuery): string {
  return querystring(
    Object.fromEntries(Object.entries(query).filter(([, value]) => !(value instanceof Set && value.size === 0))),
  );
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

  readonly players: PlayersApi;
  readonly clubs: ClubsApi;
  readonly competitions: CompetitionsApi;
  readonly style: StyleApi;
  readonly behaviour: BehaviourApi;
  readonly physical: PhysicalApi;
  readonly similarity: SimilarityApi;
  readonly profiles: ProfilesApi;
  readonly health: HealthApi;

  constructor({
    apiKey = process?.env?.GAFFER_API_KEY,
    baseURL = process?.env?.GAFFER_BASE_URL,
  }: ClientOptions = {}) {
    if (!apiKey) {
      throw new GafferError("Pass apiKey or set the GAFFER_API_KEY environment variable.");
    }
    const configuration = new Configuration({
      basePath: baseURL || undefined,
      apiKey,
      queryParamsStringify: stringifyQuery,
      // Browsers either drop User-Agent or, like Firefox, send it and fail the CORS preflight.
      headers: process ? { "User-Agent": `gaffer-typescript/${VERSION}` } : {},
      middleware: [{ post: throwOnError }],
    });
    this.players = new PlayersApi(configuration);
    this.clubs = new ClubsApi(configuration);
    this.competitions = new CompetitionsApi(configuration);
    this.style = new StyleApi(configuration);
    this.behaviour = new BehaviourApi(configuration);
    this.physical = new PhysicalApi(configuration);
    this.similarity = new SimilarityApi(configuration);
    this.profiles = new ProfilesApi(configuration);
    this.health = new HealthApi(configuration);
  }
}

export default Gaffer;
