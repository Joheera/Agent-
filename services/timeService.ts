
/**
 * Simulates a world time API using standard browser capabilities.
 */
export const fetchWorldTime = async (location: string): Promise<string> => {
  // Mapping some common names to IANA timezones if not clearly provided
  const cityMap: Record<string, string> = {
    'lahore': 'Asia/Karachi',
    'peshawar': 'Asia/Karachi',
    'karachi': 'Asia/Karachi',
    'new york': 'America/New_York',
    'london': 'Europe/London',
    'tokyo': 'Asia/Tokyo',
    'dubai': 'Asia/Dubai',
    'paris': 'Europe/Paris'
  };

  const normalizedLocation = location.toLowerCase().trim();
  const timeZone = cityMap[normalizedLocation] || 'UTC';

  try {
    const options: Intl.DateTimeFormatOptions = {
      timeZone,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    };

    const formatter = new Intl.DateTimeFormat('en-US', options);
    return formatter.format(new Date());
  } catch (error) {
    return `Error: Could not find time for ${location}. Using UTC: ${new Date().toUTCString()}`;
  }
};
