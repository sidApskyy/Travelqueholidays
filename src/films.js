// The sixteen location films, in index order (v1..v16). Titles show in the
// home reel and on the gallery contact sheet — keep them identical everywhere.
export const FILMS = [
  ['Valley in white', 'Kashmir · Winter'],
  ['Where the river runs', 'Pahalgam · Lidder valley'],
  ['A road trip', 'Kashmir winters'],
  ['Morning on the lake', 'Srinagar · Dal Lake'],
  ['Together in the snow', 'Group journeys'],
  ['Above the pines', 'Gulmarg · Gondola'],
  ['The pony trail', 'Sonamarg'],
  ['The rushing stream', 'Pine valley'],
  ['Aharbal in spate', 'Niagara of Kashmir'],
  ['Over the snowline', 'Gulmarg · Gondola'],
  ['The frozen falls', 'Aharbal · Winter'],
  ['Into the highlands', 'The mountain road'],
  ['The high road', 'Snow switchbacks'],
  ['The lone chinar', 'Saffron fields · Pampore'],
  ['Turquoise from above', 'Lidder river · Aerial'],
  ['Ice cathedral', 'Thajiwas glacier'],
  ['Snowmelt rush', 'River valley · Summer'],
  ['Falls in the green', 'Kashmir · Waterfall'],
  ['Along the Boulevard', 'Srinagar · Dal Lake'],
  ['Together at Drung', 'Drung waterfall · Tangmarg'],
  ['First tracks', 'Gulmarg · Ski slopes'],
  ['The road up', 'Kashmir · Winter drive'],
  ['Two seasons', 'One road · Winter to summer'],
  ['Fresh powder', 'Gulmarg · Winter'],
];

// films with text burned into the footage stay out of the reel and the gallery
// (v3 "A ROADTRIP…" title, v9 picture-frame caption); clean films replace them in scenes
const CAPTIONED = [2, 8];
// reel / contact-sheet order: the new clean films are woven in by mood, not appended
export const REEL = [3, 18, 13, 1, 16, 14, 7, 17, 10, 15, 6, 19, 5, 9, 20, 23, 0, 21, 11, 12, 22, 4]
  .filter((i) => !CAPTIONED.includes(i));
