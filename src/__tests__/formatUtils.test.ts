import { describe, expect, test } from 'vitest';
import { capitalize } from '../utils/formatUtils';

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
