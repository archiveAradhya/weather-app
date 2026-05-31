export const formatHour = (dateString) =>
  new Intl.DateTimeFormat('en', { hour: 'numeric' }).format(new Date(dateString));

export const formatDay = (dateString) =>
  new Intl.DateTimeFormat('en', { weekday: 'short' }).format(new Date(`${dateString}T12:00:00`));

export const formatDate = (dateString) =>
  new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric' }).format(
    new Date(`${dateString}T12:00:00`),
  );

export const formatTime = (dateString) =>
  new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' }).format(new Date(dateString));

export const formatObserved = (dateString) =>
  new Intl.DateTimeFormat('en', {
    weekday: 'short',
    hour: 'numeric',
    minute: '2-digit',
  }).format(new Date(dateString));

export const getAqiLabel = (aqi) => {
  if (aqi == null) {
    return 'Unavailable';
  }

  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Sensitive';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very unhealthy';
  return 'Hazardous';
};
