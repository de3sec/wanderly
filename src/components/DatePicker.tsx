"use client";

import React, { useState, useEffect } from 'react';
import styles from './date-picker.module.scss';

type DatePickerProps = {
  checkIn: Date | null;
  checkOut: Date | null;
  onDateChange: (checkIn: Date | null, checkOut: Date | null) => void;
  onClose: () => void;
};

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

const DAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

export default function DatePicker({ checkIn, checkOut, onDateChange, onClose }: DatePickerProps) {
  // Initialize month/year based on checkIn date if available, otherwise current date
  const getInitialMonth = () => {
    if (checkIn) return checkIn.getMonth();
    return new Date().getMonth();
  };

  const getInitialYear = () => {
    if (checkIn) return checkIn.getFullYear();
    return new Date().getFullYear();
  };

  const [currentMonth, setCurrentMonth] = useState(getInitialMonth());
  const [currentYear, setCurrentYear] = useState(getInitialYear());
  const [selectingCheckOut, setSelectingCheckOut] = useState(!!checkIn && !checkOut);

  // Update month/year when checkIn prop changes
  useEffect(() => {
    if (checkIn) {
      setCurrentMonth(checkIn.getMonth());
      setCurrentYear(checkIn.getFullYear());
      setSelectingCheckOut(!checkOut);
    } else {
      setSelectingCheckOut(false);
    }
  }, [checkIn, checkOut]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const getDaysInMonth = (month: number, year: number) => {
    return new Date(year, month + 1, 0).getDate();
  };

  const getFirstDayOfMonth = (month: number, year: number) => {
    return new Date(year, month, 1).getDay();
  };

  const handleDateClick = (day: number, month: number = currentMonth, year: number = currentYear) => {
    const selectedDate = new Date(year, month, day);
    
    if (!checkIn) {
      // First selection (check-in)
      onDateChange(selectedDate, null);
      setSelectingCheckOut(true);
    } else if (!checkOut || selectingCheckOut) {
      // Second selection (check-out)
      if (selectedDate > checkIn) {
        onDateChange(checkIn, selectedDate);
        setSelectingCheckOut(false);
      } else {
        // If selected date is before check-in, reset and use as new check-in
        onDateChange(selectedDate, null);
        setSelectingCheckOut(true);
      }
    } else {
      // Both dates selected, start over with new check-in
      onDateChange(selectedDate, null);
      setSelectingCheckOut(true);
    }
  };

  const isDateInRange = (day: number, month: number = currentMonth, year: number = currentYear) => {
    if (!checkIn || !checkOut) return false;
    const date = new Date(year, month, day);
    return date >= checkIn && date <= checkOut;
  };

  const isDateSelected = (day: number, month: number = currentMonth, year: number = currentYear) => {
    const date = new Date(year, month, day);
    return (checkIn && date.getTime() === checkIn.getTime()) ||
           (checkOut && date.getTime() === checkOut.getTime());
  };



  const navigateMonth = (direction: 'prev' | 'next') => {
    if (direction === 'next') {
      if (currentMonth === 11) {
        setCurrentMonth(0);
        setCurrentYear(currentYear + 1);
      } else {
        setCurrentMonth(currentMonth + 1);
      }
    } else {
      if (currentMonth === 0) {
        setCurrentMonth(11);
        setCurrentYear(currentYear - 1);
      } else {
        setCurrentMonth(currentMonth - 1);
      }
    }
  };

  const renderCalendar = (monthOffset: number = 0) => {
    const month = currentMonth + monthOffset;
    const year = month > 11 ? currentYear + 1 : month < 0 ? currentYear - 1 : currentYear;
    const adjustedMonth = month > 11 ? month - 12 : month < 0 ? month + 12 : month;
    
    const daysInMonth = getDaysInMonth(adjustedMonth, year);
    const firstDay = getFirstDayOfMonth(adjustedMonth, year);
    const days = [];

    // Empty cells for days before the first day of the month
    for (let i = 0; i < firstDay; i++) {
      days.push(<div key={`empty-${i}`} className={styles.emptyDay}></div>);
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
      const isInRange = isDateInRange(day, adjustedMonth, year);
      const isSelected = isDateSelected(day, adjustedMonth, year);
      const isDisabled = new Date(year, adjustedMonth, day) < today;

      days.push(
        <button
          key={day}
          className={`${styles.day} ${isSelected ? styles.selected : ''} ${isInRange ? styles.inRange : ''} ${isDisabled ? styles.disabled : ''}`}
          onClick={() => !isDisabled && handleDateClick(day, adjustedMonth, year)}
          disabled={isDisabled}
        >
          {day}
        </button>
      );
    }

    return (
      <div className={styles.calendar}>
        <div className={styles.calendarHeader}>
          <h3>{MONTHS[adjustedMonth]} {year}</h3>
        </div>
        <div className={styles.daysHeader}>
          {DAYS.map(day => (
            <div key={day} className={styles.dayLabel}>{day}</div>
          ))}
        </div>
        <div className={styles.daysGrid}>
          {days}
        </div>
      </div>
    );
  };

  return (
    <div className={styles.datePickerContainer}>
      <div className={styles.datePickerHeader}>
        <button className={styles.navButton} onClick={() => navigateMonth('prev')}>
          <svg width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7.5 2L3.5 6l4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <div className={styles.instructions}>
          {!checkIn ? 'Select check-in date' : !checkOut ? 'Select check-out date' : 'Selected dates'}
        </div>
        <button className={styles.navButton} onClick={() => navigateMonth('next')}>
          <svg width="12" height="12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.5 2L8.5 6l-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>
      
      <div className={styles.calendarsContainer}>
        {renderCalendar()}
        {renderCalendar(1)}
      </div>

      <div className={styles.datePickerFooter}>
        <button className={styles.clearButton} onClick={() => onDateChange(null, null)}>
          Clear dates
        </button>
        <button className={styles.closeButton} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
} 