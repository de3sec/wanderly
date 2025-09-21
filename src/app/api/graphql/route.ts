import { createYoga, createSchema } from "graphql-yoga";
import { getExperienceBySlug, searchExperiences, getReviewsByExperienceId } from "@/server/content";

type Money = { amount: number; currency: string };
type Location = { city: string; country: string; lat: number; lng: number };
type Image = { url: string; alt: string };
export type Experience = {
	id: string;
	slug: string;
	title: string;
	heroImage: Image;
	priceFrom: Money;
	rating: number;
	reviewCount: number;
	categories: string[];
	location: Location;
};

const typeDefs = /* GraphQL */ `
	scalar JSON
	type Money { amount: Float!, currency: String! }
	type Location { city: String!, country: String!, lat: Float!, lng: Float! }
	type Image { url: String!, alt: String! }
	type ItineraryItem { time: String, title: String!, description: String }
	type User { id: ID!, name: String!, avatarUrl: String }
	type Review { id: ID!, experienceId: String!, rating: Float!, text: String!, date: String!, user: User! }
	type Experience {
		id: ID!
		slug: String!
		title: String!
		summary: String
		heroImage: Image!
		gallery: [Image!]
		priceFrom: Money!
		duration: String!
		rating: Float!
		reviewCount: Int!
		categories: [String!]!
		location: Location!
		itinerary: [ItineraryItem!]
		inclusions: [String!]
		exclusions: [String!]
		provider: String
		reviews: [Review!]!
	}
	type ExperiencePage { items: [Experience!]!, total: Int! }
	input ExperienceFilter { category: String, city: String }
	type Query {
		experiences(filter: ExperienceFilter, page: Int, pageSize: Int): ExperiencePage!
		experience(slug: String!): Experience
	}
`;

const resolvers = {
	Experience: {
		reviews: async (parent: { id: string }) => {
			return await getReviewsByExperienceId(parent.id);
		},
	},
	Query: {
		experiences: async (_: unknown, args: { filter?: { category?: string; city?: string }; page?: number; pageSize?: number }) => {
			try {
				// Validate and sanitize pagination parameters
				const page = args.page || 1;
				const pageSize = args.pageSize || 20;

				// Validate page parameter
				if (typeof page !== 'number' || !Number.isInteger(page) || page < 1) {
					throw new Error(`Invalid page parameter: must be a positive integer greater than 0, received: ${page}`);
				}

				// Validate pageSize parameter
				if (typeof pageSize !== 'number' || !Number.isInteger(pageSize) || pageSize < 1) {
					throw new Error(`Invalid pageSize parameter: must be a positive integer greater than 0, received: ${pageSize}`);
				}

				// Optional: Add reasonable upper limit for pageSize to prevent performance issues
				const MAX_PAGE_SIZE = 100;
				if (pageSize > MAX_PAGE_SIZE) {
					throw new Error(`pageSize parameter exceeds maximum allowed value of ${MAX_PAGE_SIZE}, received: ${pageSize}`);
				}

				const allExperiences = await searchExperiences(args.filter);
				const start = (page - 1) * pageSize;
				const items = allExperiences.slice(start, start + pageSize);
				return { items, total: allExperiences.length };
			} catch (error) {
				// Log error for debugging while ensuring we don't expose sensitive information
				console.error('Error in experiences resolver:', error);
				
				// Re-throw the error to be handled by GraphQL's error handling system
				throw error;
			}
		},
		experience: async (_: unknown, args: { slug: string }) => {
			return await getExperienceBySlug(args.slug);
		},
	},
};

const yoga = createYoga({
	schema: createSchema({ typeDefs, resolvers }),
	graphqlEndpoint: "/api/graphql",
});

export async function GET(request: Request) {
	return yoga(request);
}

export async function POST(request: Request) {
	return yoga(request);
} 