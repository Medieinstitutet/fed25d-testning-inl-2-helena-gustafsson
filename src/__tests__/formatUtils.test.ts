import { describe, expect, test } from 'vitest';
import { capitalize, formatDate } from '../utils/formatUtils';

describe('capitalize', () => {
  test('makes the first letter uppercase', () => {
    // Arrange
    const text = 'school';
    // Act
    const result = capitalize(text);
    // Assert
    expect(result).toBe('School');
  });

  test('returns an empty string when the input is empty', () => {
    // Arrange
    const text = '';
    // Act
    const result = capitalize(text);
    // Assert
    expect(result).toBe('');
  });
});

describe('formatDate', () => {
  test('formats an ISO date as day, short month and year', () => {
    // Arrange
    const isoDate = '2026-10-18T10:37:57.547Z';
    // Act
    const result = formatDate(isoDate);
    // Assert
    expect(result).toBe('18 Oct 2026');
  });

  test('returns a fallback text when the date is missing', () => {
    // Arrange
    const isoDate = undefined;
    // Act
    const result = formatDate(isoDate);
    // Assert
    expect(result).toBe('No deadline');
  });
});
