import { getOrSet } from "@/server/cache";
import { getExperienceBySlug, getReviewsByExperienceId } from "@/server/content";
import Image from "next/image";
import Header from "@/components/Header";

async function fetchExperience(slug: string) {
	return await getExperienceBySlug(slug);
}

async function fetchReviews(experienceId: string) {
	return await getReviewsByExperienceId(experienceId);
}

export default async function ExperiencePage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const key = `exp:${slug}`;
	const data = await getOrSet(key, 60 * 60, () => fetchExperience(slug));
	
	if (!data) {
		return (
			<div>
				<Header />
				<div className="container section">
					<h1 style={{ fontSize: '32px', fontWeight: '600' }}>Experience not found</h1>
				</div>
			</div>
		);
	}

	const reviews = await fetchReviews(data.id);

	return (
		<div>
			<Header />
			<main className="container section">
				<div style={{ maxWidth: '1120px', margin: '0 auto' }}>
					<h1 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '8px' }}>{data.title}</h1>
					<p style={{ color: '#717171', marginBottom: '24px' }}>
						{data.location.city}, {data.location.country} • ★ {data.rating} ({data.reviewCount} reviews)
					</p>
					
					<div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '12px', overflow: 'hidden', marginBottom: '32px' }}>
						<Image 
							src={data.heroImage.url} 
							alt={data.title} 
							fill 
							style={{ objectFit: 'cover' }}
							priority
						/>
					</div>

					<div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '48px', alignItems: 'start' }}>
						<div>
							<h2 style={{ fontSize: '22px', fontWeight: '600', marginBottom: '16px' }}>About this experience</h2>
							<p style={{ lineHeight: '1.6', marginBottom: '24px' }}>{data.summary}</p>
							
							<h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '12px' }}>Duration</h3>
							<p style={{ marginBottom: '24px' }}>{data.duration}</p>

							{data.itinerary && data.itinerary.length > 0 && (
								<div>
									<h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '12px' }}>What we&apos;ll do</h3>
									<div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
										{data.itinerary.map((item, index) => (
											<div key={index} style={{ padding: '16px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
												{item.time && <div style={{ fontSize: '14px', fontWeight: '600', color: '#717171', marginBottom: '4px' }}>{item.time}</div>}
												<div style={{ fontWeight: '600', marginBottom: '4px' }}>{item.title}</div>
												{item.description && <div style={{ color: '#717171' }}>{item.description}</div>}
											</div>
										))}
									</div>
								</div>
							)}
						</div>

						<div style={{ position: 'sticky', top: '100px' }}>
							<div style={{ border: '1px solid #e5e7eb', borderRadius: '12px', padding: '24px' }}>
								<div style={{ display: 'flex', alignItems: 'baseline', gap: '4px', marginBottom: '16px' }}>
									<span style={{ fontSize: '22px', fontWeight: '600' }}>
										{data.priceFrom.currency === 'USD' ? '$' : data.priceFrom.currency}{data.priceFrom.amount}
									</span>
									<span style={{ color: '#717171' }}> per person</span>
								</div>
								<button className="btn btn--primary" style={{ width: '100%', marginBottom: '16px' }}>
									Reserve
								</button>
								<p style={{ fontSize: '14px', color: '#717171', textAlign: 'center' }}>You won&apos;t be charged yet</p>
							</div>
						</div>
					</div>

					{reviews.length > 0 && (
						<div style={{ marginTop: '48px' }}>
							<h2 style={{ fontSize: '22px', fontWeight: '600', marginBottom: '24px' }}>
								★ {data.rating} · {data.reviewCount} reviews
							</h2>
							<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
								{reviews.slice(0, 6).map((review) => (
									<div key={review.id} style={{ padding: '16px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
										<div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
											<div style={{ width: '40px', height: '40px', borderRadius: '50%', overflow: 'hidden', position: 'relative' }}>
												<Image src={review.user.avatarUrl || '/next.svg'} alt={review.user.name} fill style={{ objectFit: 'cover' }} />
											</div>
											<div>
												<div style={{ fontWeight: '600' }}>{review.user.name}</div>
												<div style={{ fontSize: '14px', color: '#717171' }}>{new Date(review.date).toLocaleDateString()}</div>
											</div>
										</div>
										<p style={{ lineHeight: '1.5' }}>{review.text}</p>
									</div>
								))}
							</div>
						</div>
					)}
				</div>
			</main>
		</div>
	);
} 