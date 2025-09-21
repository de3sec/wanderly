type RedisLike = {
	get<T>(key: string): Promise<T | null>;
	set(key: string, value: unknown, opts?: { ex?: number }): Promise<"OK" | null>;
	smembers<T>(key: string): Promise<T[]>;
	del(...keys: string[]): Promise<number>;
	sadd(key: string, member: string): Promise<number>;
};

function createInMemoryRedis(): RedisLike {
	const store = new Map<string, unknown>();
	const sets = new Map<string, Set<string>>();
	return {
		async get<T>(key: string) { return (store.has(key) ? (store.get(key) as T) : null); },
		async set(key: string, value: unknown) { store.set(key, value); return "OK"; },
		async smembers<T>(key: string) { return Array.from(sets.get(key) ?? []) as unknown as T[]; },
		async del(...keys: string[]) { let n = 0; for (const k of keys) { if (store.delete(k)) n++; } return n; },
		async sadd(key: string, member: string) { const s = sets.get(key) ?? new Set<string>(); s.add(member); sets.set(key, s); return s.size; },
	};
}

const hasUpstash = Boolean(process.env.UPSTASH_REDIS_REST_URL && process.env.UPSTASH_REDIS_REST_TOKEN);

let redisImpl: RedisLike;

if (hasUpstash) {
	const { Redis } = await import("@upstash/redis");
	redisImpl = new (Redis as unknown as { new(config: { url: string; token: string }): RedisLike })({
		url: process.env.UPSTASH_REDIS_REST_URL!,
		token: process.env.UPSTASH_REDIS_REST_TOKEN!,
	});
} else {
	redisImpl = createInMemoryRedis();
}

export const redis: RedisLike = redisImpl; 