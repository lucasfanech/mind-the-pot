// Guides en anglais (texte de base : src/lib/guides.ts).
import type { GuideText } from '../types.ts';

const guides: Record<string, GuideText> = {
  'verifier-terre': {
    title: 'Check if the soil is dry',
    summary: 'The one habit that prevents most watering mistakes.',
    steps: [
      { title: 'Push a finger in', text: 'Push your index finger into the soil up to the second knuckle, about 2 to 3 cm, near the edge of the pot.' },
      { title: 'Feel the texture', text: 'Dry and powdery: time to water. Cool or sticky: the plant still has water.' },
      { title: 'Lift the pot', text: 'A dry pot is noticeably lighter. Lift it right after watering to remember the difference.' },
      { title: 'Look at the plant', text: 'Limp leaves or soil pulling away from the pot: signs of thirst. Yellow leaves on moist soil: too much water.' },
      { title: 'Tell Mind the Pot', text: 'Still moist? Tap “Still moist”: the interval gets longer next time, no guilt involved.' },
    ],
  },
  'bien-arroser': {
    title: 'Water the right way',
    summary: 'Less often, but thoroughly: roots love it.',
    steps: [
      { title: 'Room-temperature water', text: 'Cold water can shock the roots. Let the watering can sit for a few hours: some of the chlorine evaporates too.' },
      { title: 'Water until it drains', text: 'Pour slowly over the whole surface until water comes out of the drainage hole: the entire root ball gets moist.' },
      { title: 'Empty the saucer', text: 'After 15 minutes, pour out any water left in the saucer or decorative pot. Roots sitting in water end up rotting.' },
      { title: 'Morning is best', text: 'The plant uses the water during the day, and the leaves dry before nightfall.' },
      { title: 'Adjust to the season', text: 'Less in winter, more in summer. With seasonal adjustment on, your reminders follow along on their own.' },
    ],
  },
  'exces-eau': {
    title: 'Spot overwatering',
    summary: 'The top reason plants decline, and how to turn it around.',
    steps: [
      { title: 'The signs', text: 'Yellow leaves at the bottom of the plant, soft stems, soil that smells musty, tiny flies around the pot.' },
      { title: 'Pause watering', text: 'Let the soil dry deep down, even if a reminder comes up: tap “Still moist” and the schedule adapts.' },
      { title: 'Check the drainage', text: 'The pot needs a hole in the bottom. A decorative pot with no hole holds water: empty it after every watering.' },
      { title: 'Inspect the roots', text: "If the plant doesn't perk up, take it out of its pot. Healthy roots are firm and light-colored; brown, mushy ones are rotting." },
      { title: 'Repot if needed', text: 'Trim damaged roots with clean scissors and repot in fresh, well-draining potting mix.' },
    ],
  },
  lumiere: {
    title: 'Find the right spot',
    summary: "Understand light labels and read your plant's signals.",
    steps: [
      { title: 'Read the light label', text: 'Full sun: right by your sunniest window. Bright light: near a window. Indirect: 1 to 2 m away. Partial shade: at the back of a bright room.' },
      { title: 'Watch the plant', text: 'Stretched-out stems and pale leaves: not enough light. Dry brown patches: sunburn.' },
      { title: 'Turn the pot', text: 'A quarter turn at each rotation reminder: the plant grows straight instead of leaning toward the window.' },
      { title: 'Move them closer in winter', text: 'Light drops: move plants closer to the windows and dust their leaves so they catch more of it.' },
    ],
  },
  brumiser: {
    title: 'Humidity and misting',
    summary: 'For tropical plants when the heating dries out the air.',
    steps: [
      { title: 'Who needs it', text: "Calatheas, ferns, alocasias and other tropical plants love humid air; succulents and cacti don't." },
      { title: 'In the morning', text: 'Mist the leaves in the morning with room-temperature water, so they dry during the day.' },
      { title: 'Group them', text: 'Several plants close together create a small humid microclimate, more effective than misting.' },
      { title: 'The pebble tray', text: 'Set the pot on clay pebbles sitting in a little water, without the pot touching the water.' },
    ],
  },
  engrais: {
    title: 'Feeding with fertilizer',
    summary: 'When, how much, and which one to choose.',
    steps: [
      { title: 'In spring and summer', text: "That's the growing season. In winter, most plants rest: Mind the Pot puts fertilizer on pause." },
      { title: 'On moist soil', text: 'Mix the fertilizer into your watering water: on dry soil, it can burn the roots.' },
      { title: 'Half dose if unsure', text: 'Better a little less than too much. Too much leaves white crusts on the soil.' },
      { title: 'The right fertilizer', text: '“Houseplant” fertilizer for foliage, “flowering plant” or “tomato” fertilizer for flowers and vegetables.' },
    ],
  },
  tailler: {
    title: 'Pruning and pinching',
    summary: 'For a bushier, healthier plant.',
    steps: [
      { title: 'Clean tools', text: 'Sharp scissors or pruners, wiped with rubbing alcohol: a clean cut heals better.' },
      { title: 'Remove damaged parts', text: 'Yellow, dry or spotted leaves: cut them off at the base of their stem.' },
      { title: 'Pinch for fuller growth', text: 'Cut the tip of a stem just above a leaf: two new shoots will grow from there.' },
      { title: "Don't overdo it", text: 'Never remove more than a third of the foliage at once.' },
      { title: 'Keep the pieces', text: 'A stem with two or three leaves can become a new plant: see the guide “Take a cutting”.' },
    ],
  },
  rempoter: {
    title: 'Stress-free repotting',
    summary: 'The right time, the right pot, the right moves.',
    steps: [
      { title: 'The right time', text: 'In spring, when roots poke out of the drainage hole or water runs straight through the root ball without moistening it.' },
      { title: 'A pot just a bit bigger', text: "2 to 3 cm wider, with a hole in the bottom. A pot that's too big holds too much water." },
      { title: 'Take the plant out', text: 'Water the day before, then turn the pot upside down while holding the base of the stems. Gently untangle roots that circle around.' },
      { title: 'Settle it in', text: 'A layer of potting mix in the bottom, the plant at the same level as before, then fill in the sides, pressing lightly.' },
      { title: 'Water and let it rest', text: 'Water generously and keep it out of direct sun for a few days. No fertilizer for a month.' },
    ],
  },
  bouturer: {
    title: 'Take a cutting',
    summary: 'Multiply your plants for free, and share them.',
    steps: [
      { title: 'Pick a healthy stem', text: 'A 10 to 15 cm stem with at least one node, the small bump where leaves and roots grow from.' },
      { title: 'Cut below a node', text: 'Make a clean cut 1 cm below the node and remove the lower leaves.' },
      { title: 'In water or in soil', text: 'Pothos, philodendron and tradescantia root in a glass of water; a succulent cutting dries for two days, then goes on dry potting mix.' },
      { title: 'Gentle light', text: 'Place the cutting near a window, out of direct sun. Change the water every week.' },
      { title: 'Potting up', text: 'When the roots are 3 to 5 cm long, plant it in a small pot and keep the soil slightly moist for a few weeks.' },
    ],
  },
  'potager-balcon': {
    title: 'Start a balcony vegetable garden',
    summary: 'Tomatoes, lettuce and herbs in pots, even without a garden.',
    steps: [
      { title: 'Find the sun', text: 'Tomatoes, zucchini and chili peppers need at least 6 hours of sun. Lettuce, parsley and mint are happy in partial shade.' },
      { title: 'Big enough pots', text: 'At least 20 liters for a tomato, 10 liters for a dwarf zucchini, a planter box for lettuce and radishes.' },
      { title: 'Good potting mix', text: 'Vegetable potting mix with a little compost, and clay pebbles at the bottom for drainage.' },
      { title: 'Sow at the right time', text: 'Each catalog entry shows the sowing and harvest months. Start with radishes: ready in a month.' },
      { title: 'Water often', text: 'In pots, soil dries fast in summer: water every 1 to 2 days, in the morning, at the base.' },
      { title: 'Track your harvests', text: 'Turn on the “Harvest” care: a reminder only during the season, and a record of every picking.' },
    ],
  },
  recolter: {
    title: 'Harvest at the right time',
    summary: 'Pick often to harvest for longer.',
    steps: [
      { title: 'In the morning', text: "Vegetables and herbs are firmer and more fragrant while it's cool." },
      { title: 'Often', text: 'Regular picking keeps the plant producing: zucchini, beans and cherry tomatoes give more.' },
      { title: 'The right signs', text: 'Tomato: even color and a little give. Zucchini: 15 to 20 cm. Radish: the top shows above the soil.' },
      { title: 'Herbs', text: 'Cut above a pair of leaves, never more than a third of the plant, and pinch off basil flowers.' },
      { title: 'Keep a record', text: 'Tap “Harvested”: the history keeps the date and time of every picking.' },
    ],
  },
  vacances: {
    title: 'Before you go on vacation',
    summary: 'One or two weeks away from your plants, stress-free.',
    steps: [
      { title: 'Water the day before', text: 'A thorough watering right before you leave, then empty the saucers.' },
      { title: 'Group them', text: 'Gather your plants away from direct sun: together, they hold on to moisture better.' },
      { title: 'A water reserve', text: 'For one to two weeks: a cotton wick between a water bottle and the soil, or a tray of damp clay pebbles.' },
      { title: 'Hand them over', text: 'For a longer trip, create a plant sitter link: your sitter gets a day-by-day checklist, no account needed.' },
    ],
  },
};

export default guides;
