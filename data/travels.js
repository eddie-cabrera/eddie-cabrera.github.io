// Everything on the Travels page comes from this file. Copy a { name: ... } line to add a place.
// lat and lng put the pin on the map. mapCountries colors countries in (names are listed in js/map-dots.js).
// Each place can also have:
//   when: "Summer 2025"   text: "What I thought of it."   tip: "What to do there."   photo: "images/my-photo.jpg"
// far: true keeps a distant place from stretching its region's zoom; the map goes straight to it instead.
// While sample is true, places without their own text show the filler below. Set it to false when you are done.
window.TRAVELS = {
  sample: true,
  filler: { text: "Filler: what I thought of it and what I remember most.", tip: "Filler: one thing worth doing there." },
  mapCountries: ["United States of America", "Mexico", "Dominican Rep.", "Ireland", "Japan"],
  regions: [
    { region: "United States", places: [
      { name: "Houston", area: "Texas", lat: 29.76, lng: -95.37 },
      { name: "College Station", area: "Texas", lat: 30.63, lng: -96.33 },
      { name: "Dallas", area: "Texas", lat: 32.78, lng: -96.80 },
      { name: "Austin", area: "Texas", lat: 30.27, lng: -97.74 },
      { name: "Denver", area: "Colorado", lat: 39.74, lng: -104.99 },
      { name: "Breckenridge", area: "Colorado", lat: 39.48, lng: -106.04 },
      { name: "Estes Park", area: "Colorado", lat: 40.38, lng: -105.52 },
      { name: "San Francisco", area: "California", lat: 37.77, lng: -122.42 },
      { name: "Lake Tahoe", area: "California and Nevada", lat: 39.10, lng: -120.03 },
      { name: "Portland", area: "Oregon", lat: 45.52, lng: -122.68 },
      { name: "Portsmouth", area: "Virginia", lat: 36.84, lng: -76.30 },
      { name: "Kauai", area: "Hawaii", lat: 22.05, lng: -159.50, far: true }
    ] },
    { region: "Mexico", places: [
      { name: "Monterrey", area: "Nuevo León", lat: 25.69, lng: -100.32 },
      { name: "Puerto Vallarta", area: "Jalisco", lat: 20.65, lng: -105.23 },
      { name: "Cancún", area: "Quintana Roo", lat: 21.16, lng: -86.85 }
    ] },
    { region: "Dominican Republic", places: [
      { name: "Santo Domingo", area: "", lat: 18.49, lng: -69.93 }
    ] },
    { region: "Ireland", places: [
      { name: "Ireland", area: "", lat: 53.35, lng: -7.9 }
    ] },
    { region: "Japan", places: [
      { name: "Tokyo", area: "", lat: 35.68, lng: 139.69 },
      { name: "Kyoto", area: "", lat: 35.01, lng: 135.77 },
      { name: "Osaka", area: "", lat: 34.69, lng: 135.50 }
    ] }
  ]
};
