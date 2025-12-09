export const presetPrompts = [
  "cyberpunk samurai made of neon smoke, detailed armor, tokyo night city, rain, reflections, 8k, highly detailed",
  "eldritch cathedral floating in void, cosmic horror, lovecraftian architecture, purple nebula, stars, ethereal",
  "biomechanical dragon, chrome scales, glowing circuits, mechanical wings, cybernetic, futuristic, hyper detailed",
  "ancient wizard tower erupting with magical energy, swirling spells, aurora borealis, mystical runes, fantasy art",
  "steampunk airship battle above cloud city, brass machinery, Victorian era, smoke and steam, dramatic lighting",
  "crystalline alien forest, bioluminescent plants, exotic fauna, twin moons, otherworldly atmosphere, 8k render",
  "post-apocalyptic warrior with glowing sword, wasteland backdrop, dust storm, dramatic pose, cinematic",
  "underwater city ruins, sunken civilization, rays of light piercing water, coral growth, fish schools, mysterious",
  "phoenix rising from digital flames, pixel particles, matrix code, neon colors, abstract, modern art",
  "quantum realm landscape, fractal patterns, impossible geometry, iridescent colors, mind-bending perspective",
  "gothic vampire castle on cliff, blood moon, lightning strike, bats swarm, dark fantasy, ultra detailed",
  "mecha robot destroying city, explosions, smoke, debris, action scene, dramatic angle, photorealistic",
  "enchanted library with floating books, magical light, ancient tomes, mystical atmosphere, Harry Potter vibes",
  "cyborg geisha in neon tokyo alley, cherry blossoms, holographic advertisements, rain, blade runner aesthetic",
  "ice queen on frozen throne, crown of icicles, northern lights, snow palace, ethereal beauty, fantasy portrait",
  "giant space whale swimming through nebula, cosmic creature, stars, planets, surreal, beautiful space art",
  "plague doctor with glowing eyes, dark medieval street, fog, lantern light, eerie atmosphere, horror theme",
  "nano-tech city growing from desert, gleaming towers, holographic displays, future civilization, utopian vision",
  "ancient tree of life, massive trunk, glowing roots, mystical energy, creatures gathering, epic landscape",
  "virtual reality warrior breaking through digital barrier, glitch effects, code fragments, matrix style, action pose"
];

export function getRandomPreset(): string {
  return presetPrompts[Math.floor(Math.random() * presetPrompts.length)];
}
