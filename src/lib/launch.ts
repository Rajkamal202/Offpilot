export const launchDateTime = '2027-01-01T00:00:00+05:30';
export const launchDateLabel = '1 January 2027';
export const launchTimestamp = Date.parse(launchDateTime);

export function launchTimeRemaining(now: number) {
  const seconds = Math.max(0, Math.ceil((launchTimestamp - now) / 1000));
  return {
    days: Math.floor(seconds / 86400),
    hours: Math.floor(seconds / 3600) % 24,
    minutes: Math.floor(seconds / 60) % 60,
    seconds: seconds % 60,
  };
}
