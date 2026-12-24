/** Hue and radius seed the sliders. Fonts, chroma and hero colours are in styles/_tokens.scss. */
export const themes = [
	{ id: "pine", name: "Pine", hue: 155, radius: 6 },
	{ id: "marigold", name: "Marigold", hue: 85, radius: 0 },
	{ id: "harbour", name: "Harbour", hue: 240, radius: 10 },
	{ id: "plum", name: "Plum", hue: 340, radius: 18 },
	{ id: "brick", name: "Brick", hue: 35, radius: 3 },
	{ id: "newsprint", name: "Newsprint", hue: 80, radius: 0 },
] as const;
