import Header from "@/components/Header";
import ExperienceCard from "@/components/ExperienceCard";
import { searchExperiences } from "@/server/content";

type SearchPageProps = {
	searchParams: Promise<{
		location?: string;
		checkin?: string;
		checkout?: string;
		adults?: string;
		children?: string;
	}>;
};

export default async function SearchPage({ searchParams }: SearchPageProps) {
	const params = await searchParams;
	const location = params.location || '';
	const adults = parseInt(params.adults || '1');
	const children = parseInt(params.children || '0');
	const checkIn = params.checkin ? new Date(params.checkin) : null;
	const checkOut = params.checkout ? new Date(params.checkout) : null;

	// Extract city from location for filtering
	const cityFilter = location ? location.split(',')[0].trim() : undefined;
	
	const experiences = await searchExperiences({ 
		city: cityFilter 
	});

	const totalGuests = adults + children;

	return (
		<div>
			<Header />
			<main className="container section">
				<div style={{ marginBottom: '32px' }}>
					<h1 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '8px' }}>
						{location ? `Experiences in ${location}` : 'All Experiences'}
					</h1>
					<div style={{ color: '#717171', fontSize: '16px' }}>
						{checkIn && checkOut && (
							<span>
								{checkIn.toLocaleDateString('en-US', { 
									month: 'short', 
									day: 'numeric',
									year: checkIn.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
								})} - {checkOut.toLocaleDateString('en-US', { 
									month: 'short', 
									day: 'numeric',
									year: checkOut.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined
								})} • 
							</span>
						)}
						{totalGuests > 0 && (
							<span> {totalGuests} guest{totalGuests > 1 ? 's' : ''} • </span>
						)}
						<span>{experiences.length} experience{experiences.length !== 1 ? 's' : ''} found</span>
					</div>
				</div>

				{experiences.length > 0 ? (
					<div className="grid">
						{experiences.map((exp) => (
							<ExperienceCard 
								key={exp.slug} 
								slug={exp.slug}
								title={exp.title}
								city={exp.location.city}
								country={exp.location.country}
								imageUrl={exp.heroImage.url}
								priceFrom={exp.priceFrom.amount}
								currency={exp.priceFrom.currency}
								rating={exp.rating}
								reviewCount={exp.reviewCount}
							/>
						))}
					</div>
				) : (
					<div style={{ 
						textAlign: 'center', 
						padding: '64px 24px',
						border: '1px solid #e5e7eb',
						borderRadius: '12px'
					}}>
						<h3 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '8px' }}>
							No experiences found
						</h3>
						<p style={{ color: '#717171' }}>
							Try adjusting your search criteria or explore our popular destinations.
						</p>
					</div>
				)}
			</main>
		</div>
	);
} 