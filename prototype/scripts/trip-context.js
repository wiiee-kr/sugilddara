const contextQuery = new URLSearchParams(location.search);
const tripParam = contextQuery.get('trip') || '';
const guideTripId = /^[a-z0-9-]+$/.test(tripParam) ? tripParam : '';
const sharedPreview = contextQuery.get('shared') || '';
const sharedQuery = new URLSearchParams();
if (/^[A-Za-z0-9_-]{32}$/.test(sharedPreview)) sharedQuery.set('shared', sharedPreview);
const guideReturnUrl = 'index.html' + (sharedQuery.size ? '?' + sharedQuery : '') +
  '#guide' + (guideTripId ? '/trip/' + guideTripId : '');
const flightSearchQuery = new URLSearchParams(sharedQuery);
if (guideTripId) flightSearchQuery.set('trip', guideTripId);
const flightSearchUrl = 'flights.html' + (flightSearchQuery.size ? '?' + flightSearchQuery : '');
