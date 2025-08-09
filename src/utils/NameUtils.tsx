export const getFirstLetters = (str: string): string =>{
    const words = String(str)?.split(' ');
  
    // Ensure that there are at least two words
    if (words?.length >= 1) {
      // Extract the first letter from each word
      const firstLetters = words?.slice(0, 2).map(word => word.charAt(0).toUpperCase());
      
      // Join the first letters
      return firstLetters.join('');
    }
  
    // If there are not enough words, return an empty string
    return '';
  }
  
  