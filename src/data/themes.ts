interface Theme {
	id: string;
	name: string;
	/** Chinese name, shown beside the English one. The seal on the couplet repeats it, from --seal in _tokens.scss. */
	zh: string;
	hue: number;
	radius: number;
}

/** The first theme is the site's default. Hue and radius seed the sliders; fonts, chroma and hero colours are in styles/_tokens.scss. */
export const themes: Theme[] = [
	{ id: "ink", name: "Ink", zh: "水墨", hue: 220, radius: 0 },
	{ id: "porcelain", name: "Porcelain", zh: "青花", hue: 262, radius: 12 },
	{ id: "vermilion", name: "Vermilion", zh: "朱紅", hue: 28, radius: 2 },
	{ id: "pine", name: "Pine", zh: "松", hue: 155, radius: 6 },
	{ id: "marigold", name: "Marigold", zh: "菊", hue: 85, radius: 0 },
	{ id: "harbour", name: "Harbour", zh: "海", hue: 240, radius: 10 },
	{ id: "plum", name: "Plum", zh: "梅", hue: 340, radius: 18 },
	{ id: "brick", name: "Brick", zh: "磚", hue: 35, radius: 3 },
	{ id: "newsprint", name: "Newsprint", zh: "活字", hue: 80, radius: 0 },
];

export const defaultTheme = themes[0];
