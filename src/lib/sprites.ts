/**
 * Sprites pixel-art como mapas de bits.
 * Cada fila es una cadena; cada carácter mapea a un color (ver PixelSprite):
 *   .  = transparente
 *   a  = accent        s = accent-soft     d = accent-deep
 *   k  = ink (claro)   b = base (oscuro)
 * Diseña nuevos sprites aquí y se renderizan con <PixelSprite rows={...} />.
 */
export const sprites = {
  // Gato mascota (cuerpo azul claro, ojos/nariz claros).
  cat: [
    ".s........s.",
    ".ss......ss.",
    ".sss....sss.",
    ".ssssssssss.",
    "ssssssssssss",
    ".ssksssskss.",
    ".ssssssssss.",
    ".sssskkssss.",
    ".ssssssssss.",
    ".ssssssssss.",
    ".ss.ssss.ss.",
    ".ss.ssss.ss.",
  ],

  // Robot.
  robot: [
    ".....k.....",
    ".....a.....",
    "..aaaaaaa..",
    "..akaaaka..",
    "..aaaaaaa..",
    "..akkkkka..",
    "..aaaaaaa..",
    "...aaaaa...",
    "..aaaaaaa..",
    ".a.aaaaa.a.",
    "..aaaaaaa..",
    "..aa.a.aa..",
  ],

  // Chip / CPU.
  chip: [
    "...a..a..a..",
    ".aaaaaaaaaa.",
    ".assssssssa.",
    ".assssssssa.",
    ".assddddssa.",
    ".assddddssa.",
    ".assssssssa.",
    ".assssssssa.",
    ".aaaaaaaaaa.",
    "...a..a..a..",
  ],

  // Bar chart / analytics.
  chart: [
    "............",
    "..........ss",
    "....aa....ss",
    "....aa....ss",
    "....aa....ss",
    "....aa.dd.ss",
    ".ss.aa.dd.ss",
    ".ss.aa.dd.ss",
    ".ss.aa.dd.ss",
    ".ss.aa.dd.ss",
  ],

  // Layers / integraciones (bloques escalonados).
  layers: [
    "......dddd..",
    "......dddd..",
    "............",
    "...ssss.....",
    "...ssss.....",
    "............",
    "aaaa........",
    "aaaa........",
  ],

  // Sparkle / destello (diamante).
  spark: [
    "....s....",
    "...sss...",
    "..sssss..",
    ".sssssss.",
    "sssssssss",
    ".sssssss.",
    "..sssss..",
    "...sss...",
    "....s....",
  ],
} as const;

export type SpriteName = keyof typeof sprites;
