import Image from "next/image";
import Link from "next/link";
import styles from "./experience-card.module.scss";

export type ExperienceCardProps = {
	slug: string;
	title: string;
	city: string;
	country: string;
	imageUrl: string;
	priceFrom: number;
	currency: string;
	rating: number;
	reviewCount: number;
};

export default function ExperienceCard(props: ExperienceCardProps) {
	return (
		<Link href={`/experiences/${props.slug}`} className={styles.card}>
			<div className={styles.media}>
				<Image 
					src={props.imageUrl} 
					alt={props.title} 
					fill 
					sizes="(max-width: 600px) 100vw, (max-width: 950px) 50vw, (max-width: 1128px) 33vw, 25vw"
					priority={false}
				/>
			</div>
			<div className={styles.meta}>
				<div className={styles.rowTop}>
					<h3 className={styles.title}>{props.title}</h3>
					<span className={styles.rating} aria-label={`Rated ${props.rating} out of 5`}>
						{props.rating.toFixed(1)}
						<span className={styles.reviewCount}>({props.reviewCount})</span>
					</span>
				</div>
				<div className={styles.rowBottom}>
					<span className={styles.location}>{props.city}, {props.country}</span>
					<span className={styles.price}>
						<span className={styles.muted}>From </span>
						{props.currency === "USD" ? "$" : props.currency}{props.priceFrom}
						<span className={styles.muted}> /person</span>
					</span>
				</div>
			</div>
		</Link>
	);
} 