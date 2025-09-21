import Header from "@/components/Header";
import ExperienceCard from "@/components/ExperienceCard";
import { loadExperiences } from "@/server/content";

export default async function Page() {
	const experiences = await loadExperiences();
	
	return (
		<div>
			<Header />
			<section className="hero">
				<div className="container">
					<h1 style={{ fontSize: '32px', fontWeight: '600' }} className="title">Find experiences you&apos;ll love</h1>
					<p className="subtitle">Unique activities led by local hosts—bookable now on Wanderly.</p>
				</div>
			</section>
			<section className="section">
				<div className="container">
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
				</div>
			</section>
		</div>
	);
} 