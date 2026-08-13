export interface LastFmTrack {
  name: string;
  artist: {
    "#text": string;
    mbid?: string;
  };
  album?: {
    "#text": string;
    mbid?: string;
  };
  date?: {
    uts: string;
    "#text": string;
  };
  url: string;
  image?: Array<{
    "#text": string;
    size: string;
  }>;
  mbid?: string;
  "@attr"?: {
    nowplaying?: string;
  }
}

export interface LastFmArtist {
  name: string;
  mbid?: string;
  url: string;
  playcount: string;
  image?: Array<{
    "#text": string;
    size: string;
  }>;
}

export interface LastFmUserInfo {
  name: string;
  realname?: string;
  url: string;
  country?: string;
  age?: string;
  gender?: string;
  subscriber: string;
  playcount: string;
  playlists: string;
  bootstrap: string;
  registered: {
    unixtime: string;
    "#text": string;
  };
  image?: Array<{
    "#text": string;
    size: string;
  }>;
}

export interface LastFmRecentTracks {
  track: LastFmTrack[];
  "@attr": {
    user: string;
    page: string;
    perPage: string;
    totalPages: string;
    total: string;
  };
}

export interface LastFmTopArtists {
  artist: LastFmArtist[];
  "@attr": {
    user: string;
    page: string;
    perPage: string;
    totalPages: string;
    total: string;
  };
}

export type LastFmData = LastFmUserInfo | LastFmRecentTracks | LastFmTopArtists;

export interface UseLastFmOptions {
  username: string;
  apiKey?: string;
  limit?: number;
  period?: "overall" | "7day" | "1month" | "3month" | "6month" | "12month";
}

export interface UseLastFmState<T extends LastFmData> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

export type LastFmMethod =
  | "user.getInfo"
  | "user.getRecentTracks"
  | "user.getTopArtists";

export interface LastFmServerOptions {
  username: string;
  apiKey?: string;
  limit?: number;
  period?: "overall" | "7day" | "1month" | "3month" | "6month" | "12month";
}

/**
 * Base function for fetching Last.fm data on the server
 *
 * @param method - The Last.fm API method to call
 * @param options - Configuration options including username, API key, limit, and period
 * @returns Promise with the fetched data
 * @throws Error if the request fails or API returns an error
 *
 * @example
 * ```ts
 * const userInfo = await getLastFmData('user.getInfo', {
 *   username: 'your-username',
 *   apiKey: 'your-api-key'
 * });
 * ```
 */
export async function getLastFmData<T extends LastFmData>(
  method: LastFmMethod,
  options: LastFmServerOptions
): Promise<T> {
  if (!options.username) {
    throw new Error("Username is required");
  }

  const apiKey =
    options.apiKey ||
    process.env.LASTFM_API_KEY
    
  if (!apiKey) {
    throw new Error(
      "Last.fm API key is required. Provide it via options.apiKey or LASTFM_API_KEY/NEXT_PUBLIC_LASTFM_API_KEY environment variable."
    );
  }

  const params = new URLSearchParams({
    method,
    user: options.username,
    api_key: apiKey,
    format: "json",
  });

  // Add method-specific parameters
  if (method === "user.getRecentTracks" && options.limit) {
    params.append("limit", options.limit.toString());
  }

  if (method === "user.getTopArtists") {
    if (options.limit) {
      params.append("limit", options.limit.toString());
    }
    if (options.period) {
      params.append("period", options.period);
    }
  }

  const response = await fetch(
    `https://ws.audioscrobbler.com/2.0/?${params.toString()}`,
    {
      next: { revalidate: 60 }, // Cache for 60 seconds
    }
  );

  if (!response.ok) {
    throw new Error(`HTTP error! status: ${response.status}`);
  }

  const json = await response.json();

  if (json.error) {
    throw new Error(json.message || `Last.fm API error: ${json.error}`);
  }

  // Extract the relevant data based on the method
  let result: T;
  if (method === "user.getInfo") {
    result = json.user as T;
  } else if (method === "user.getRecentTracks") {
    result = json.recenttracks as T;
  } else if (method === "user.getTopArtists") {
    result = json.topartists as T;
  } else {
    throw new Error(`Unknown method: ${method}`);
  }

  return result;
}

/**
 * Fetch Last.fm user information
 *
 * @param username - Last.fm username
 * @param apiKey - Optional API key (falls back to environment variable)
 * @returns Promise with user information
 *
 * @example
 * ```ts
 * const userInfo = await getLastFmUserInfo('username');
 * console.log(userInfo.name, userInfo.playcount);
 * ```
 */
export async function getLastFmUserInfo(
  username: string,
  apiKey?: string
): Promise<LastFmUserInfo> {
  return getLastFmData<LastFmUserInfo>("user.getInfo", { username, apiKey });
}

/**
 * Fetch Last.fm recent tracks for a user
 *
 * @param username - Last.fm username
 * @param options - Optional configuration (limit, apiKey)
 * @returns Promise with recent tracks
 *
 * @example
 * ```ts
 * const recentTracks = await getLastFmRecentTracks('username', { limit: 10 });
 * console.log(recentTracks.track[0].name);
 * ```
 */
export async function getLastFmRecentTracks(
  username: string,
  options?: { limit?: number; apiKey?: string }
): Promise<LastFmRecentTracks> {
  return getLastFmData<LastFmRecentTracks>("user.getRecentTracks", {
    username,
    limit: options?.limit,
    apiKey: options?.apiKey,
  });
}

/**
 * Fetch Last.fm top artists for a user
 *
 * @param username - Last.fm username
 * @param options - Optional configuration (limit, period, apiKey)
 * @returns Promise with top artists
 *
 * @example
 * ```ts
 * const topArtists = await getLastFmTopArtists('username', {
 *   limit: 20,
 *   period: '7day'
 * });
 * console.log(topArtists.artist[0].name);
 * ```
 */
export async function getLastFmTopArtists(
  username: string,
  options?: {
    limit?: number;
    period?: "overall" | "7day" | "1month" | "3month" | "6month" | "12month";
    apiKey?: string;
  }
): Promise<LastFmTopArtists> {
  return getLastFmData<LastFmTopArtists>("user.getTopArtists", {
    username,
    limit: options?.limit,
    period: options?.period,
    apiKey: options?.apiKey,
  });
}
