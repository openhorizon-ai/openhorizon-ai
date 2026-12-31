// All sample content lives here: edit groups, products and prices in this file.
const SPORTS = [
  { id: 'basketball', name: 'Basketball', focus: '32% 60%',
    line: 'Handle, spacing, finishing. Run it until it’s automatic.',
    note: 'Invented by a Canadian, James Naismith, in 1891.',
    alt: 'Navy basketball on a wet outdoor court with a lit hoop and mountains behind',
    groups: [
      ['Foundations', 'New players', 'Tue, 6:00 pm', 12],
      ['Skills lab', 'Intermediate', 'Thu, 7:30 pm', 10],
      ['Open run', 'Advanced', 'Sat, 9:00 am', 15]],
    gear: [
      ['basketball-jersey', 'Practice jersey', 'Navy, ice trim', 78],
      ['basketball-shorts', 'Court short', 'Navy, ice stripe', 68],
      ['basketball-hoodie', 'Warm-up hoodie', 'Deep navy', 128]] },
  { id: 'soccer', name: 'Soccer', focus: '30% 60%',
    line: 'First touch, quick feet, smarter runs.',
    note: 'Turf in summer, dome in winter.',
    alt: 'Soccer ball on the penalty spot in front of an open goal and snowy peaks',
    groups: [
      ['First touch', 'New players', 'Mon, 6:00 pm', 14],
      ['Small-sided', 'Intermediate', 'Wed, 7:00 pm', 16],
      ['Finishing', 'Advanced', 'Sun, 10:00 am', 12]],
    gear: [
      ['soccer-top', 'Training top', 'Navy, ice trim', 64],
      ['soccer-shorts', 'Match short', 'Ice, navy stripe', 58],
      ['soccer-quarter-zip', 'Touchline quarter-zip', 'Slate blue', 118]] },
  { id: 'football', name: 'Football', focus: '34% 60%',
    line: 'Speed, routes and footwork for the bigger field.',
    note: 'Three downs. 110 yards. The 55 at centre.',
    alt: 'Navy football standing on turf with a painted 55 and white goalposts at dusk',
    groups: [
      ['Fundamentals', 'New players', 'Tue, 6:30 pm', 18],
      ['Routes and hands', 'Intermediate', 'Thu, 6:30 pm', 14],
      ['Speed and power', 'Advanced', 'Sat, 11:00 am', 14]],
    gear: [
      ['football-longsleeve', 'Yoke long sleeve', 'Ice, navy yoke', 74],
      ['football-pants', 'Sideline pant', 'Deep navy', 98],
      ['football-shell', 'Sideline shell', 'Navy, midnight yoke', 188]] },
  { id: 'tennis', name: 'Tennis', focus: '30% 60%',
    line: 'Cleaner contact and better patterns, a few to a court.',
    note: 'Four players to a court, never more.',
    alt: 'White tennis ball on a navy hard court with the net and mountains behind',
    groups: [
      ['Rally basics', 'New players', 'Mon, 7:00 pm', 8],
      ['Serve and return', 'Intermediate', 'Wed, 6:00 pm', 8],
      ['Match play', 'Advanced', 'Sun, 1:00 pm', 8]],
    gear: [
      ['tennis-polo', 'Baseline polo', 'Ice, navy collar', 84],
      ['tennis-skirt', 'Pleat skirt', 'Navy, ice waistband', 76],
      ['tennis-tee', 'Court tee', 'Glacier blue', 58]] },
];
const SOON = [
  ['golf', 'Golf', 'White golf ball on a red tee at night'],
  ['hockey', 'Hockey', 'Hockey puck on scratched ice in front of the red line'],
  ['cricket', 'Cricket', 'Red cricket ball on a dark reflective surface'],
];
const SIZES = ['XS', 'S', 'M', 'L', 'XL'];
