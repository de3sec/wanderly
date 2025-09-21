"use client";

import React from 'react';
import styles from './guest-selector.module.scss';

type GuestSelectorProps = {
  adults: number;
  childrenCount: number;
  onGuestsChange: (adults: number, children: number) => void;
  onClose: () => void;
};

export default function GuestSelector({ adults, childrenCount, onGuestsChange, onClose }: GuestSelectorProps) {
  const updateAdults = (change: number) => {
    const newAdults = Math.max(1, adults + change);
    onGuestsChange(newAdults, childrenCount);
  };

  const updateChildren = (change: number) => {
    const newChildren = Math.max(0, childrenCount + change);
    onGuestsChange(adults, newChildren);
  };

  const totalGuests = adults + childrenCount;

  return (
    <div className={styles.guestSelectorContainer}>
      <div className={styles.header}>
        <h3>Guests</h3>
      </div>

      <div className={styles.guestRow}>
        <div className={styles.guestInfo}>
          <div className={styles.guestType}>Adults</div>
          <div className={styles.guestDescription}>Ages 13 or above</div>
        </div>
        <div className={styles.controls}>
          <button 
            className={`${styles.controlButton} ${adults <= 1 ? styles.disabled : ''}`}
            onClick={() => updateAdults(-1)}
            disabled={adults <= 1}
            aria-label="Decrease adults"
          >
            <svg width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <span className={styles.count}>{adults}</span>
          <button 
            className={`${styles.controlButton} ${adults >= 16 ? styles.disabled : ''}`}
            onClick={() => updateAdults(1)}
            disabled={adults >= 16}
            aria-label="Increase adults"
          >
            <svg width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.guestRow}>
        <div className={styles.guestInfo}>
          <div className={styles.guestType}>Children</div>
          <div className={styles.guestDescription}>Ages 2-12</div>
        </div>
        <div className={styles.controls}>
          <button 
            className={`${styles.controlButton} ${childrenCount <= 0 ? styles.disabled : ''}`}
            onClick={() => updateChildren(-1)}
            disabled={childrenCount <= 0}
            aria-label="Decrease children"
          >
            <svg width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <span className={styles.count}>{childrenCount}</span>
          <button 
            className={`${styles.controlButton} ${childrenCount >= 5 ? styles.disabled : ''}`}
            onClick={() => updateChildren(1)}
            disabled={childrenCount >= 5}
            aria-label="Increase children"
          >
            <svg width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M6 2v8M2 6h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
      </div>

      <div className={styles.footer}>
        <div className={styles.summary}>
          Total: {totalGuests} guest{totalGuests !== 1 ? 's' : ''}
        </div>
        <button className={styles.closeButton} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
} 