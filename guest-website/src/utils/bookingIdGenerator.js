export const generateNextBookingId = (lastId) => {
  // Handle undefined/null/empty cases
  if (!lastId || typeof lastId !== 'string') {
    return "BK0001"; // Default starting ID
  }

  // Extract numeric part and increment
  const numericString = lastId.replace(/\D/g, '');
  const numericPart = numericString ? parseInt(numericString, 10) : 0;
  const nextNumber = numericPart + 1;
  
  // Format back to BKXXXX format
  return `BK${nextNumber.toString().padStart(4, '0')}`;
};