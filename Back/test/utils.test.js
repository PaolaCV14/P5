const { validateUserData } = require('../core/utils'); // Updated path

describe('validateUserData', () => {
  test('should return valid for correct input', () => {
    const input = { Name: 'John', Age: 25, Hobbies: ['Reading', 'Gaming'] };
    const result = validateUserData(input);
    expect(result.isValid).toBe(true);
  });

  test('should return invalid if Name is missing', () => {
    const input = { Age: 25, Hobbies: ['Reading', 'Gaming'] };
    const result = validateUserData(input);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('Invalid data');
  });

  test('should return invalid if Age is not a number', () => {
    const input = { Name: 'John', Age: '25', Hobbies: ['Reading', 'Gaming'] };
    const result = validateUserData(input);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('Invalid data');
  });

  test('should return invalid if Hobbies is not an array', () => {
    const input = { Name: 'John', Age: 25, Hobbies: 'Reading' };
    const result = validateUserData(input);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('Invalid data');
  });

  test('should return invalid for empty input', () => {
    const result = validateUserData({});
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('Invalid data');
  });

  test('should return invalid for non-object input', () => {
    const result = validateUserData(null);
    expect(result.isValid).toBe(false);
    expect(result.message).toBe('Invalid data format');
  });
});
