function validateUserData(data) {
    if (!data || typeof data !== 'object') {
      return { isValid: false, message: 'Invalid data format' };
    }
  
    const { Name, Age, Hobbies } = data;
  
    if (typeof Name === 'string' && typeof Age === 'number' && Array.isArray(Hobbies)) {
      return { isValid: true };
    }
  
    return { isValid: false, message: 'Invalid data' };
  }
  
  module.exports = { validateUserData };
  