import Header from "@/components/Header";

export default async function BookPage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	return (
		<div>
			<Header />
			<main className="container section">
				<h1 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '16px' }}>Book Experience</h1>
				<p style={{ color: '#717171', marginBottom: '32px' }}>
					Complete your booking for: <strong>{slug.replace('-', ' ')}</strong>
				</p>
				<div style={{ maxWidth: '600px' }}>
					<div style={{ padding: '24px', border: '1px solid #e5e7eb', borderRadius: '12px', marginBottom: '24px' }}>
						<h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '16px' }}>Booking Details</h2>
						<div style={{ display: 'grid', gap: '16px' }}>
							<div>
								<label style={{ display: 'block', fontWeight: '600', marginBottom: '4px' }}>Date</label>
								<input type="date" style={{ width: '100%', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px' }} />
							</div>
							<div>
								<label style={{ display: 'block', fontWeight: '600', marginBottom: '4px' }}>Number of guests</label>
								<select style={{ width: '100%', padding: '12px', border: '1px solid #e5e7eb', borderRadius: '8px' }}>
									<option>1 guest</option>
									<option>2 guests</option>
									<option>3 guests</option>
									<option>4+ guests</option>
								</select>
							</div>
						</div>
					</div>
					<button className="btn btn--primary" style={{ width: '100%' }}>
						Complete Booking
					</button>
				</div>
			</main>
		</div>
	);
} 