// The rules behind the berth planner demo. The port and its ships are invented.
export interface Ship {
	id: string;
	name: string;
	/** Metres along the dock where the ship starts. */
	at: number;
	length: number;
	/** Hours after Monday 00:00. */
	from: number;
	hours: number;
	/** Clear water the ship needs on each side, in metres. */
	gap: number;
}

export interface Problem {
	ships: [Ship, Ship];
	/** Metres between the two. Below zero means they overlap. */
	space: number;
	need: number;
}

export const DOCK = 600;
export const HOURS = 72;
export const POST_SPACING = 25;
export const posts = Array.from({ length: DOCK / POST_SPACING + 1 }, (_, index) => index + 1);
export const days = ["Mon", "Tue", "Wed"];

// The plan starts with one problem on purpose, so there is something to fix.
export const startingPlan: Ship[] = [
	{ id: "wren", name: "Northern Wren", at: 20, length: 190, from: 4, hours: 22, gap: 25 },
	{ id: "heron", name: "Salt Heron", at: 225, length: 140, from: 10, hours: 20, gap: 20 },
	{ id: "gull", name: "Maple Gull", at: 440, length: 110, from: 6, hours: 16, gap: 15 },
	{ id: "harrier", name: "Quiet Harrier", at: 60, length: 230, from: 38, hours: 26, gap: 30 },
	{ id: "finch", name: "Tidewater Finch", at: 380, length: 160, from: 34, hours: 22, gap: 20 },
];

export function findProblems(ships: Ship[]): Problem[] {
	return ships.flatMap((a, index) =>
		ships.slice(index + 1).flatMap((b) => {
			const sameTime = a.from < b.from + b.hours && b.from < a.from + a.hours;
			const space = Math.max(b.at - (a.at + a.length), a.at - (b.at + b.length));
			const need = Math.max(a.gap, b.gap);
			return sameTime && space < need ? [{ ships: [a, b] as [Ship, Ship], space, need }] : [];
		}),
	);
}

export function describeProblem({ ships: [a, b], space, need }: Problem): string {
	return space < 0
		? `${a.name} and ${b.name} overlap.`
		: `${a.name} and ${b.name} are ${space} m apart. They need ${need} m.`;
}

export function describeStatus(ships: Ship[]): string {
	const problems = findProblems(ships);
	return problems.length ? problems.map(describeProblem).join(" ") : "Every ship has enough room.";
}

/** The mooring posts a ship lies between, first and last. */
export function postRange({ at, length }: Ship): [number, number] {
	return [Math.ceil(at / POST_SPACING) + 1, Math.floor((at + length) / POST_SPACING) + 1];
}

export const describePosts = (ship: Ship) => `Posts ${postRange(ship).join(" to ")}`;

export function describeTime({ from, hours }: Ship): string {
	const label = (hour: number) => {
		const day = Math.min(Math.floor(hour / 24), days.length - 1);
		return `${days[day]} ${String(hour - day * 24).padStart(2, "0")}:00`;
	};
	return `${label(from)} to ${label(from + hours)}`;
}
