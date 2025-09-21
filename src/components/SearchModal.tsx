"use client";

import React, { useEffect, useRef } from 'react';
import { useSearch } from '@/lib/search-context';
import DatePicker from './DatePicker';
import GuestSelector from './GuestSelector';
import styles from './search-modal.module.scss';
import { LocateFixedIcon, LocateOffIcon, LocationEdit } from 'lucide-react';

const POPULAR_DESTINATIONS = [
  'Tokyo, Japan',
  'Paris, France', 
  'Rome, Italy',
  'Bali, Indonesia',
  'Bangkok, Thailand',
  'Kyoto, Japan'
];

export default function SearchModal() {
  const { 
    searchState, 
    updateSearch, 
    isSearchOpen, 
    setIsSearchOpen, 
    activeField, 
    setActiveField 
  } = useSearch();
  
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        setIsSearchOpen(false);
        setActiveField(null);
      }
    };

    if (isSearchOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'auto';
    };
  }, [isSearchOpen, setIsSearchOpen, setActiveField]);

  if (!isSearchOpen) return null;

  const formatDate = (date: Date | null) => {
    if (!date) return '';
    return date.toLocaleDateString('en-US', { 
      month: 'short', 
      day: 'numeric' 
    });
  };

  const handleLocationSelect = (location: string) => {
    updateSearch({ location });
    setActiveField('dates');
  };

  const handleDateChange = (checkIn: Date | null, checkOut: Date | null) => {
    updateSearch({ checkIn, checkOut });
    if (checkIn && checkOut) {
      setActiveField('guests');
    }
  };

  const handleGuestChange = (adults: number, children: number) => {
    updateSearch({ guests: { adults, children } });
  };

  const handleSearch = () => {
    setIsSearchOpen(false);
    setActiveField(null);
    // Navigate to search results
    window.location.href = `/search?location=${encodeURIComponent(searchState.location)}&checkin=${searchState.checkIn?.toISOString()}&checkout=${searchState.checkOut?.toISOString()}&adults=${searchState.guests.adults}&children=${searchState.guests.children}`;
  };

  const totalGuests = searchState.guests.adults + searchState.guests.children;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal} ref={modalRef}>
        <div className={styles.searchForm}>
          <div className={`${styles.field} ${activeField === 'location' ? styles.active : ''}`}>
            <button 
              className={styles.fieldButton}
              onClick={() => setActiveField('location')}
            >
              <div className={styles.fieldLabel}>Where</div>
              <div className={styles.fieldValue}>
                {searchState.location || 'Search destinations'}
              </div>
            </button>
          </div>

          <div className={styles.divider}></div>

          <div className={`${styles.field} ${activeField === 'dates' ? styles.active : ''}`}>
            <button 
              className={styles.fieldButton}
              onClick={() => setActiveField('dates')}
            >
              <div className={styles.fieldLabel}>Check in</div>
              <div className={styles.fieldValue}>
                {formatDate(searchState.checkIn) || 'Add dates'}
              </div>
            </button>
          </div>

          <div className={styles.divider}></div>

          <div className={`${styles.field} ${activeField === 'dates' ? styles.active : ''}`}>
            <button 
              className={styles.fieldButton}
              onClick={() => setActiveField('dates')}
            >
              <div className={styles.fieldLabel}>Check out</div>
              <div className={styles.fieldValue}>
                {formatDate(searchState.checkOut) || 'Add dates'}
              </div>
            </button>
          </div>

          <div className={styles.divider}></div>

          <div className={`${styles.field} ${activeField === 'guests' ? styles.active : ''}`}>
            <button 
              className={styles.fieldButton}
              onClick={() => setActiveField('guests')}
            >
              <div className={styles.fieldLabel}>Who</div>
              <div className={styles.fieldValue}>
                {totalGuests > 0 ? `${totalGuests} guest${totalGuests > 1 ? 's' : ''}` : 'Add guests'}
              </div>
            </button>
          </div>

          <button className={styles.searchButton} onClick={handleSearch}>
            <svg width="16" height="16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M11.742 10.344a6.5 6.5 0 1 0-1.397 1.398h-.001c.03.04.062.078.098.115l3.85 3.85a1 1 0 0 0 1.415-1.414l-3.85-3.85a1.007 1.007 0 0 0-.115-.1zM12 6.5a5.5 5.5 0 1 1-11 0 5.5 5.5 0 0 1 11 0z" fill="currentColor"/>
            </svg>
            <span>Search</span>
          </button>
        </div>

        {activeField === 'location' && (
          <div className={styles.dropdown}>
            <div className={styles.dropdownContent}>
              <input
                type="text"
                placeholder="Search destinations"
                value={searchState.location}
                onChange={(e) => updateSearch({ location: e.target.value })}
                className={styles.locationInput}
                autoFocus
              />
              <div className={styles.suggestions}>
                <h4>Popular destinations</h4>
                {POPULAR_DESTINATIONS.map((destination) => (
                  <button
                    key={destination}
                    className={styles.suggestion}
                    onClick={() => handleLocationSelect(destination)}
                  >
                    <span className={styles.suggestionIcon}>
                      <LocationEdit size={16} />
                    </span>
                    {destination}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeField === 'dates' && (
          <div className={styles.dropdown}>
            <DatePicker
              checkIn={searchState.checkIn}
              checkOut={searchState.checkOut}
              onDateChange={handleDateChange}
              onClose={() => setActiveField(null)}
            />
          </div>
        )}

        {activeField === 'guests' && (
          <div className={styles.dropdown}>
            <GuestSelector
              adults={searchState.guests.adults}
              childrenCount={searchState.guests.children}
              onGuestsChange={handleGuestChange}
              onClose={() => setActiveField(null)}
            />
          </div>
        )}
      </div>
    </div>
  );
} 