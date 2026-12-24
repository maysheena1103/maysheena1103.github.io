// The rules behind the style checker demo. They are common CSS advice, written for this site.
export const rules = [
	{ id: "important", name: "!important", why: "It wins every argument, so the next change needs one too." },
	{ id: "colour", name: "Fixed colours", why: "Themes can't change it. Use a colour variable." },
	{ id: "font-size", name: "Pixel font sizes", why: "It ignores the reader's text size. Use rem." },
	{ id: "id", name: "ID selectors", why: "They are hard to override. Use a class." },
	{ id: "nesting", name: "Deep nesting", why: "More than three levels ties the style to one exact page." },
] as const;

export type RuleId = (typeof rules)[number]["id"];
export type Counts = Record<RuleId, number>;

export interface Finding {
	rule: RuleId;
	line: number;
	/** Where the problem sits in the text, and what to put there instead when the fix is safe to make. */
	start: number;
	end: number;
	fix?: string;
}

export const sample = `.card {
  padding: 1rem;
  color: #1f5b3d;
  background: var(--card);

  .title {
    font-size: 18px;
  }

  .price {
    color: #b3261e !important;
  }
}
`;

const MAX_DEPTH = 3;
const COLOUR_NAMES =
	"black|white|gray|grey|silver|red|maroon|crimson|tomato|orange|gold|yellow|olive|lime|green|teal|cyan|aqua|blue|navy|indigo|purple|violet|magenta|fuchsia|pink|brown|beige";
const COLOUR = new RegExp(
	`#[0-9a-f]{3,8}\\b|\\b(?:rgb|hsl)a?\\([^)]*\\)|\\b(?:oklch|oklab|lch|lab|hwb)\\([^)]*\\)|(?<![\\w$.-])(?:${COLOUR_NAMES})(?![\\w(.-])`,
	"gi",
);

/** Blanks out comments, quoted text, urls and interpolation, keeping every character's position. */
function mask(text: string): string {
	return text.replace(
		/\/\*[\s\S]*?(?:\*\/|$)|\/\/[^\n]*|"[^"\n]*"?|'[^'\n]*'?|url\([^)\n]*\)?|#\{[^}\n]*\}?/g,
		(match) => match.replace(/[^\n]/g, " "),
	);
}

export function check(text: string): Finding[] {
	const code = mask(text);
	const findings: Finding[] = [];
	// One entry per open block: does it count as a level of nesting?
	const blocks: boolean[] = [];
	let start = 0;

	const add = (rule: RuleId, from: number, length: number, fix?: string) =>
		findings.push({ rule, line: text.slice(0, from).split("\n").length, start: from, end: from + length, fix });

	const readSelector = (selector: string) => {
		const lead = selector.length - selector.trimStart().length;
		const isRule = !selector.trim().startsWith("@");
		blocks.push(isRule);
		if (!isRule) return;
		for (const match of selector.matchAll(/#[a-z_][\w-]*/gi)) add("id", start + match.index, match[0].length);
		if (blocks.filter(Boolean).length > MAX_DEPTH) add("nesting", start + lead, selector.trim().length);
	};

	const readDeclaration = (declaration: string) => {
		const match = declaration.match(/^(\s*)([\w$-]+)\s*:/);
		if (!match) return;
		const property = match[2].toLowerCase();
		const valueAt = start + match[0].length;
		const value = declaration.slice(match[0].length);
		const important = value.match(/\s*!\s*important/i);
		if (important) add("important", valueAt + important.index!, important[0].length, "");
		// Giving a colour a name is the one place a fixed value belongs.
		if (!/^(--|\$)/.test(property)) {
			for (const colour of value.matchAll(COLOUR)) add("colour", valueAt + colour.index, colour[0].length, "var(--text)");
		}
		const pixels = property === "font-size" && value.match(/(\d*\.?\d+)px/i);
		if (pixels) add("font-size", valueAt + pixels.index!, pixels[0].length, `${Number((Number(pixels[1]) / 16).toFixed(4))}rem`);
	};

	for (let index = 0; index <= code.length; index++) {
		const char = code[index];
		if (char !== "{" && char !== "}" && char !== ";" && char !== undefined) continue;
		const part = code.slice(start, index);
		if (char === "{") readSelector(part);
		else readDeclaration(part);
		if (char === "}") blocks.pop();
		start = index + 1;
	}
	return findings.sort((a, b) => a.start - b.start);
}

export function count(findings: Finding[]): Counts {
	const counts = Object.fromEntries(rules.map(({ id }) => [id, 0])) as Counts;
	for (const { rule } of findings) counts[rule]++;
	return counts;
}

const plural = (amount: number, noun: string) => `${amount} ${noun}${amount === 1 ? "" : "s"}`;

/** Old problems may stay, but no rule may go above its limit. */
export function judge(counts: Counts, limits: Counts): { blocked: boolean; message: string } {
	const sum = (pick: (id: RuleId) => number) => rules.reduce((total, { id }) => total + pick(id), 0);
	const added = sum((id) => Math.max(counts[id] - limits[id], 0));
	const fixed = sum((id) => Math.max(limits[id] - counts[id], 0));
	const left = sum((id) => counts[id]);
	if (added) return { blocked: true, message: `Blocked. ${plural(added, "new problem")}.` };
	if (fixed) return { blocked: false, message: `Ready to merge. You fixed ${plural(fixed, "old problem")}.` };
	if (left) return { blocked: false, message: `Ready to merge. ${plural(left, "old problem")}, nothing new.` };
	return { blocked: false, message: "Ready to merge. No problems left." };
}
