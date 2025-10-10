/**
 * Date Utility Functions
 * 
 * This file contains various date formatting and manipulation utilities
 * for consistent date handling across the application.
 */

/**
 * Format date string to DD/MM/YYYY format (European format)
 * @param dateString - Date string in ISO format or any valid date format
 * @returns Formatted date string in DD/MM/YYYY format or empty string if invalid
 * 
 * @example
 * formatDateToDDMMYYYY('2024-12-12T10:22:27Z') // Returns '12/12/2024'
 * formatDateToDDMMYYYY('2024-01-01') // Returns '01/01/2024'
 */
export const formatDateToDDMMYYYY = (dateString: string | null | undefined): string => {
  if (!dateString) return '';
  
  try {
    const date = new Date(dateString);
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      console.warn('Invalid date string:', dateString);
      return '';
    }
    
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Month is 0-indexed
    const year = date.getFullYear();
    
    return `${day}/${month}/${year}`;
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

/**
 * Format date string to MM/DD/YYYY format (US format)
 * @param dateString - Date string in ISO format or any valid date format
 * @returns Formatted date string in MM/DD/YYYY format or empty string if invalid
 * 
 * @example
 * formatDateToMMDDYYYY('2024-12-12T10:22:27Z') // Returns '12/12/2024'
 * formatDateToMMDDYYYY('2024-01-01') // Returns '01/01/2024'
 */
export const formatDateToMMDDYYYY = (dateString: string | null | undefined): string => {
  if (!dateString) return '';
  
  try {
    const date = new Date(dateString);
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      console.warn('Invalid date string:', dateString);
      return '';
    }
    
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Month is 0-indexed
    const year = date.getFullYear();
    
    return `${month}/${day}/${year}`;
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

/**
 * Format date string to YYYY-MM-DD format (ISO date format)
 * @param dateString - Date string in any valid date format
 * @returns Formatted date string in YYYY-MM-DD format or empty string if invalid
 * 
 * @example
 * formatDateToYYYYMMDD('2024-12-12T10:22:27Z') // Returns '2024-12-12'
 */
export const formatDateToYYYYMMDD = (dateString: string | null | undefined): string => {
  if (!dateString) return '';
  
  try {
    const date = new Date(dateString);
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      console.warn('Invalid date string:', dateString);
      return '';
    }
    
    const day = date.getDate().toString().padStart(2, '0');
    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // Month is 0-indexed
    const year = date.getFullYear();
    
    return `${year}-${month}-${day}`;
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

/**
 * Format date string to readable format (e.g., "12 December 2024")
 * @param dateString - Date string in any valid date format
 * @returns Formatted date string in readable format or empty string if invalid
 * 
 * @example
 * formatDateToReadable('2024-12-12T10:22:27Z') // Returns '12 December 2024'
 */
export const formatDateToReadable = (dateString: string | null | undefined): string => {
  if (!dateString) return '';
  
  try {
    const date = new Date(dateString);
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      console.warn('Invalid date string:', dateString);
      return '';
    }
    
    const months = [
      'January', 'February', 'March', 'April', 'May', 'June',
      'July', 'August', 'September', 'October', 'November', 'December'
    ];
    
    const day = date.getDate();
    const month = months[date.getMonth()];
    const year = date.getFullYear();
    
    return `${day} ${month} ${year}`;
  } catch (error) {
    console.error('Error formatting date:', error);
    return '';
  }
};

/**
 * Get relative time string (e.g., "2 days ago", "in 3 months")
 * @param dateString - Date string in any valid date format
 * @returns Relative time string or empty string if invalid
 * 
 * @example
 * getRelativeTime('2024-12-10T10:22:27Z') // Returns '2 days ago' (if today is 2024-12-12)
 */
export const getRelativeTime = (dateString: string | null | undefined): string => {
  if (!dateString) return '';
  
  try {
    const date = new Date(dateString);
    const now = new Date();
    
    // Check if date is valid
    if (isNaN(date.getTime())) {
      console.warn('Invalid date string:', dateString);
      return '';
    }
    
    const diffInMs = now.getTime() - date.getTime();
    const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));
    
    if (diffInDays === 0) {
      return 'Today';
    } else if (diffInDays === 1) {
      return 'Yesterday';
    } else if (diffInDays > 1) {
      return `${diffInDays} days ago`;
    } else if (diffInDays === -1) {
      return 'Tomorrow';
    } else {
      return `In ${Math.abs(diffInDays)} days`;
    }
  } catch (error) {
    console.error('Error getting relative time:', error);
    return '';
  }
};
