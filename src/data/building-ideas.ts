// The shared image pool is illustrative. Only use a location on verified job records.
const descriptions: Record<string, string> = {
  "p01.png": "Neutral tiled bathroom with a timber vanity beneath a mirrored cabinet",
  "p03.png": "Single-storey rear extension with a wide opening onto the terrace",
  "p04.png": "Two people looking at fitted timber shelves",
  "p05.png": "Builders checking levels and plans beside full-height windows",
  "p06.png": "Two-storey house with a dark-clad glazed rear extension",
  "p07.png": "Flat-roofed rear extension with full-height glazing facing the lawn",
  "p09.png": "Red brick house with a wide glazed room overlooking the garden",
  "p10.png": "Brick house with a broad glazed rear extension",
  "p11.png": "Brick house with a glazed side extension",
  "p12.png": "Glazed side extension on a two-storey brick house",
  "p13.png": "Two-storey glazed extension with dark window frames",
  "p15.png": "Tall dark-framed windows in a white rendered facade",
  "p16.png": "Light from the kitchen opening onto the terrace at dusk",
  "p17.png": "Two people discussing plans at a table",
  "p18.png": "Brick house with a dormer and a glazed extension overlooking the garden",
  "p23.png": "Timber staircase beside a tall window",
  "p25.png": "Kitchen island beneath roof glazing with doors to the garden",
  "p26.png": "Brick house with a wide glazed extension facing the lawn",
  "p29.png": "Floor plan beside fitted oak-coloured cabinets",
  "p32.png": "Joiner marking out a timber shelf",
  "p33.png": "Hands setting paving blocks into a patio",
  "p34.png": "Rear of a house during structural work with the upper roof timbers exposed",
  "p35.png": "Fitted kitchen with pale cabinets and a stone splashback",
  "p36.png": "Paved garden terrace between planted borders",
  "p37.png": "Bathroom with tiled walls and a wall-mounted vanity",
  "p38.png": "Loft bedroom with a roof window above the bed",
};

export function imageDescription(file: string): string {
  return descriptions[file] ?? "";
}

export const buildingIdeas = [
  { src: "p03.png", title: "Rear extensions", href: "/services/extensions" },
  { src: "p38.png", title: "Loft bedrooms", href: "/services/loft-conversions" },
  { src: "p25.png", title: "Kitchen layouts", href: "/installations/kitchens" },
];
