// A little library of hand-written Christmas notes.
// Each entry turns a name into a warm, personal message.

export const MESSAGES = [
  (name) =>
    `Dear ${name}, may your days be merry, your cocoa be warm, and your heart be light. You make the season brighter just by being you. Merry Christmas!`,
  (name) =>
    `Merry Christmas, ${name}! Some gifts come in boxes — the best ones come as moments. Here's to slow mornings, glowing lights, and laughter that lingers.`,
  (name) =>
    `${name}, you're officially on the nice list. May your holidays overflow with sparkle, sweet surprises, and second helpings of everything you love.`,
  (name) =>
    `Wishing you a Christmas as wonderful as you are, ${name}. May peace find your home, joy find your table, and love find you in every little corner.`,
  (name) =>
    `Ho ho ho, ${name}! Sending you a stocking full of good things: warm light, sweet treats, quiet rest, and a new year that treats you kindly.`,
  (name) =>
    `${name}, here's a little reminder for the season: you are loved, you are enough, and yes — you can absolutely have another cookie. Merry Christmas!`,
  (name) =>
    `To ${name}, with warmth: may the lights shine a little brighter, the music play a little softer, and your heart feel a little fuller this Christmas.`,
  (name) =>
    `Merry Christmas, ${name}! The tree is trimmed, the fire is crackling, and this note was wrapped with you in mind. Wishing you magic in every moment.`,
];

export function pickMessage(name) {
  const pick = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
  return pick(name);
}
