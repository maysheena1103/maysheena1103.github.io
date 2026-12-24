// The rules behind the code rewriter demo: Bootstrap's layout classes to Kendo UI's.
// The two sets share most names, but count sizes differently: mt-4 is 1.5rem in one and 1rem in the other.
const NAMES: Record<string, string> = {
	"d-flex": "k-d-flex",
	"flex-column": "k-flex-col",
	"flex-wrap": "k-flex-wrap",
	"flex-grow-1": "k-flex-grow",
	"justify-content-between": "k-justify-content-between",
	"justify-content-center": "k-justify-content-center",
	"justify-content-end": "k-justify-content-end",
	"align-items-center": "k-align-items-center",
	"align-items-end": "k-align-items-end",
	"text-center": "k-text-center",
	"text-right": "k-text-right",
	"font-weight-bold": "k-font-bold",
	"w-100": "k-w-full",
};

/** The new step with the same size as each old one, from 0 to 5. */
const STEPS = [0, 1, 2, 4, 6, 12];
const SPACING = /^((?:m|p)[tblrxy]?|gap)-([0-5])$/;

export type Mode = "names" | "sizes";

export const sample = `<div class="d-flex align-items-center mb-4">
  <strong class="mr-3">Northern Wren</strong>
  <span class="tag">On time</span>
</div>
<div class="note d-flex justify-content-between p-3">
  <span>Arrives</span>
  <span class="font-weight-bold">Monday 04:00</span>
</div>
<div class="d-flex mt-4">
  <button class="w-100 mr-2">Details</button>
  <button class="w-100">Move</button>
</div>`;

/** The new name for one class, or the same one when it isn't a layout class. */
export function rewriteClass(name: string, mode: Mode): string {
	const spacing = SPACING.exec(name);
	if (!spacing && !Object.hasOwn(NAMES, name)) return name;
	if (mode === "names") return `k-${name}`;
	return spacing ? `k-${spacing[1]}-${STEPS[Number(spacing[2])]}` : NAMES[name];
}

export interface Piece {
	text: string;
	changed: boolean;
}

/** Rewrites the class names and leaves everything else exactly as it was typed. */
export function rewrite(source: string, mode: Mode): Piece[] {
	return source.split(/(class="[^"]*")/).flatMap((part, index) => {
		if (index % 2 === 0) return [{ text: part, changed: false }];
		const names = part.slice(7, -1).split(/(\s+)/);
		return [
			{ text: 'class="', changed: false },
			...names.map((name) => {
				const text = rewriteClass(name, mode);
				return { text, changed: text !== name };
			}),
			{ text: '"', changed: false },
		];
	});
}

export const countChanges = (pieces: Piece[]) => pieces.filter(({ changed }) => changed).length;
