// The training on offer. This is the real launch price: change it here and it updates across the site,
// except the sentences in index.html that mention $30 (training headline, page descriptions).
const TRAINING = { name: 'General fitness', price: 30, length: '1 hour' };

// Sports and apparel. Products and product prices are still samples.
const SPORTS = [
  { id: 'basketball', name: 'Basketball', focus: '32% 60%',
    line: 'Handle, spacing, finishing. Run it until it’s automatic.',
    note: 'Invented by a Canadian, James Naismith, in 1891.',
    alt: 'Navy basketball on a wet outdoor court with a lit hoop and mountains behind',
    gear: [
      ['basketball-jersey', 'Practice jersey', 'Navy, ice trim', 78],
      ['basketball-shorts', 'Court short', 'Navy, ice stripe', 68],
      ['basketball-hoodie', 'Warm-up hoodie', 'Deep navy', 128]] },
  { id: 'soccer', name: 'Soccer', focus: '30% 60%',
    line: 'First touch, quick feet, smarter runs.',
    note: 'Toronto and Vancouver hosted World Cup matches in 2026.',
    alt: 'Soccer ball on the penalty spot in front of an open goal and snowy peaks',
    gear: [
      ['soccer-top', 'Training top', 'Navy, ice trim', 64],
      ['soccer-shorts', 'Match short', 'Ice, navy stripe', 58],
      ['soccer-quarter-zip', 'Touchline quarter-zip', 'Slate blue', 118]] },
  { id: 'football', name: 'Football', focus: '34% 60%',
    line: 'Speed, routes and footwork for the bigger field.',
    note: 'Three downs. 110 yards. The 55 at centre.',
    alt: 'Navy football standing on turf with a painted 55 and white goalposts at dusk',
    gear: [
      ['football-longsleeve', 'Yoke long sleeve', 'Ice, navy yoke', 74],
      ['football-pants', 'Sideline pant', 'Deep navy', 98],
      ['football-shell', 'Sideline shell', 'Navy, midnight yoke', 188]] },
  { id: 'tennis', name: 'Tennis', focus: '30% 60%',
    line: 'Cleaner contact, better patterns.',
    note: 'Canada won its first Davis Cup in 2022.',
    alt: 'White tennis ball on a navy hard court with the net and mountains behind',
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
// The principle each garment is designed around: [name, equation, what it means for the wearer].
// Physics is general; confirm each fabric claim against the real garment before launch.
const PHYSICS = {
  'basketball-jersey': ['Evaporative cooling', 'Q = mL', 'Every gram of sweat that evaporates carries away about 2.4 kilojoules of heat. Open mesh keeps air moving across the skin so more of it can.'],
  'basketball-shorts': ['Friction', 'F = μN', 'Friction rises with the grip between two surfaces. A smooth inner face keeps that number low, so fabric slides over the leg when you cut.'],
  'basketball-hoodie': ['Insulation', 'q = kΔT / d', 'Still air is a poor conductor of heat. A lofted inner face holds a layer of it, and the thicker that layer, the slower you cool between runs.'],
  'soccer-top': ['Capillary action', 'h = 2γ cos θ / ρgr', 'Liquid climbs further through narrower gaps. Fine channels between fibres draw sweat off the skin and spread it out to dry.'],
  'soccer-shorts': ['Inertia', 'F = ma', 'Your legs speed up and slow down with every stride. Less mass on them means less force spent moving fabric.'],
  'soccer-quarter-zip': ['Convection', 'q = hAΔT', 'Heat leaves faster when more skin meets moving air. Open the zip to add area and shed heat, close it to keep it.'],
  'football-longsleeve': ['Elasticity', 'F = kx', 'A stretched fibre pulls back in proportion to how far it’s stretched. The sleeve follows your arm through a catch, then returns to shape.'],
  'football-pants': ['Pressure', 'P = F / A', 'The same force over a wider area presses less. A broad waistband holds firm without digging in.'],
  'football-shell': ['Surface tension', 'θ > 90°', 'When water meets a surface at more than 90 degrees, it beads instead of spreading. Rain rolls off before it can soak in.'],
  'tennis-polo': ['Reflection', 'α + ρ + τ = 1', 'Sunlight is absorbed, reflected or passed through. A pale surface reflects more of it, which leaves less to turn into heat.'],
  'tennis-skirt': ['Rotation', 'a = ω²r', 'Turn quickly and fabric swings outward. Pleats use that motion to open up, giving your stride room exactly when you need it.'],
  'tennis-tee': ['Diffusion', 'J = −D ∇c', 'Water vapour drifts from humid skin towards drier air. A thin knit shortens the trip, so it clears sooner.'],
};
const FEATURED = ['football-shell', 'basketball-jersey', 'soccer-shorts', 'tennis-skirt'];
