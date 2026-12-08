const tripParam = new URLSearchParams(location.search).get('trip') || '';
const guideTripId = /^[a-z0-9-]+$/.test(tripParam) ? tripParam : '';
const guideReturnUrl = 'index.html#guide' + (guideTripId ? '/trip/' + guideTripId : '');
const flightSearchUrl = 'flights.html' + (guideTripId ? '?trip=' + guideTripId : '');
