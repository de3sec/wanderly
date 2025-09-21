import { redis } from "./redis";

export async function getOrSet<T>(key: string, ttlSec: number, fn: () => Promise<T>): Promise<T> {
	const cached = await redis.get<T>(key);
	if (cached) return cached;
	const fresh = await fn();
	await redis.set(key, fresh, { ex: ttlSec });
	return fresh;
}

export async function invalidateByTag(tag: string) {
	const keys = (await redis.smembers<string>(`tag:${tag}`)) || [];
	if (keys.length) await redis.del(...keys);
}

export async function tagKey(tag: string, key: string) {
	await redis.sadd(`tag:${tag}`, key);
} 