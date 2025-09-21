import Header from "@/components/Header";

export default function AccountPage() {
	return (
		<div>
			<Header />
			<main className="container section">
				<h1 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '16px' }}>Your Account</h1>
				<p style={{ color: '#717171', marginBottom: '32px' }}>
					Manage your bookings, preferences, and account settings.
				</p>
				<div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '24px' }}>
					<div style={{ padding: '24px', border: '1px solid #e5e7eb', borderRadius: '12px' }}>
						<h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px' }}>Your Bookings</h2>
						<p style={{ color: '#717171' }}>View and manage your experience bookings.</p>
					</div>
					<div style={{ padding: '24px', border: '1px solid #e5e7eb', borderRadius: '12px' }}>
						<h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px' }}>Wishlist</h2>
						<p style={{ color: '#717171' }}>Save experiences for later.</p>
					</div>
					<div style={{ padding: '24px', border: '1px solid #e5e7eb', borderRadius: '12px' }}>
						<h2 style={{ fontSize: '20px', fontWeight: '600', marginBottom: '12px' }}>Profile Settings</h2>
						<p style={{ color: '#717171' }}>Update your personal information.</p>
					</div>
				</div>
			</main>
		</div>
	);
} 