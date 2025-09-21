import { promises as fs } from "fs";
import path from "path";
import type { Experience, Review, Article } from "@/lib/types";

const dataDir = path.join(process.cwd(), "src/data");

export async function loadExperiences(): Promise<Experience[]> {
	const filePath = path.join(dataDir, "experiences.json");
	const data = await fs.readFile(filePath, "utf-8");
	return JSON.parse(data);
}

export async function loadReviews(): Promise<Review[]> {
	const filePath = path.join(dataDir, "reviews.json");
	const data = await fs.readFile(filePath, "utf-8");
	return JSON.parse(data);
}

export async function loadArticles(): Promise<Article[]> {
	const filePath = path.join(dataDir, "articles.json");
	const data = await fs.readFile(filePath, "utf-8");
	return JSON.parse(data);
}

export async function getExperienceBySlug(slug: string): Promise<Experience | null> {
	const experiences = await loadExperiences();
	return experiences.find(exp => exp.slug === slug) || null;
}

export async function getReviewsByExperienceId(experienceId: string): Promise<Review[]> {
	const reviews = await loadReviews();
	return reviews.filter(review => review.experienceId === experienceId);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
	const articles = await loadArticles();
	return articles.find(article => article.slug === slug) || null;
}

export async function searchExperiences(filter?: { category?: string; city?: string }): Promise<Experience[]> {
	const experiences = await loadExperiences();
	if (!filter) return experiences;
	
	return experiences.filter(exp => {
		if (filter.category && !exp.categories.includes(filter.category)) return false;
		if (filter.city && exp.location.city.toLowerCase() !== filter.city.toLowerCase()) return false;
		return true;
	});
} 