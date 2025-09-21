"use client";

import Link from "next/link";
import Image from "next/image";
import { useSearch } from "@/lib/search-context";
import SearchModal from "./SearchModal";
import styles from "./header.module.scss";

export default function Header() {
	const { searchState, setIsSearchOpen } = useSearch();

	const formatSearchDisplay = () => {
		const parts = [];
		
		if (searchState.location) {
			parts.push(searchState.location.split(',')[0]);
		} else {
			parts.push('Anywhere');
		}

		if (searchState.checkIn && searchState.checkOut) {
			const checkIn = searchState.checkIn.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
			const checkOut = searchState.checkOut.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
			parts.push(`${checkIn} - ${checkOut}`);
		} else {
			parts.push('Any week');
		}

		const totalGuests = searchState.guests.adults + searchState.guests.children;
		if (totalGuests > 0) {
			parts.push(`${totalGuests} guest${totalGuests > 1 ? 's' : ''}`);
		} else {
			parts.push('Add guests');
		}

		return parts;
	};

	const displayParts = formatSearchDisplay();

	return (
		<>
			<header className="app-header">
				<div className="container">
					<div className="header-content">
						<Link href="/" className="logo">
							<Image src="/vercel.svg" alt="Wanderly" width={28} height={28} />
							<span>Wanderly</span>
						</Link>
						
						<div className={styles.searchShell}>
							<button 
								className={styles.searchButton} 
								onClick={() => setIsSearchOpen(true)}
								aria-label="Search experiences"
							>
								<span className={styles.searchSegments}>
									<span className={styles.segment}>{displayParts[0]}</span>
									<span className={styles.divider}></span>
									<span className={styles.segment}>{displayParts[1]}</span>
									<span className={styles.divider}></span>
									<span className={`${styles.segment} ${!searchState.location && !searchState.checkIn && searchState.guests.adults <= 1 && searchState.guests.children === 0 ? styles.segmentMuted : ''}`}>
										{displayParts[2]}
									</span>
								</span>
								<span className={styles.searchIcon}>
									<svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
										<path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" fill="currentColor"/>
									</svg>
								</span>
							</button>
						</div>
						
						<nav className={styles.nav}>
							<Link href="/search" className="btn hide-mobile">Explore</Link>
							<Link href="/account" className="btn">Account</Link>
						</nav>
					</div>
				</div>
			</header>
			<SearchModal />
		</>
	);
} 