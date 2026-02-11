import { createClient } from "redis";

export const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";
export const STREAM_NAME = process.env.STREAM_NAME || "the_best_stream_ever";
export const GROUP_NAME = process.env.GROUP_NAME || "consumers_united";

let client: ReturnType<typeof createClient>;

export const getClient = async () => {
  if (client) return client;

  client = createClient({ url: REDIS_URL });
  client.on("error", (err) => console.error("Redis Client Error", err));
  client.on("connect", () => console.log("Redis Client connected"));

  await client.connect();

  return client;
};
