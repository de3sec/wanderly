import { getArticleBySlug } from "@/server/content";
import Image from "next/image";
import Header from "@/components/Header";

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
	const { slug } = await params;
	const article = await getArticleBySlug(slug);
	
	if (!article) {
		return (
			<div>
				<Header />
				<div className="container section">
					<h1 style={{ fontSize: '32px', fontWeight: '600' }}>Article not found</h1>
				</div>
			</div>
		);
	}
	
	return (
		<div>
			<Header />
			<main className="container section">
				<div style={{ maxWidth: '768px', margin: '0 auto' }}>
					<h1 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '16px', lineHeight: '1.2' }}>
						{article.title}
					</h1>
					
					<div style={{ position: 'relative', width: '100%', height: '400px', borderRadius: '12px', overflow: 'hidden', marginBottom: '32px' }}>
						<Image 
							src={article.coverImage.url} 
							alt={article.coverImage.alt} 
							fill 
							style={{ objectFit: 'cover' }}
							priority
						/>
					</div>
					
					<div style={{ fontSize: '18px', lineHeight: '1.7', color: '#374151' }}>
						{article.body.split('\n').map((paragraph, index) => (
							<p key={index} style={{ marginBottom: '24px' }}>{paragraph}</p>
						))}
					</div>
				</div>
			</main>
		</div>
	);
} 