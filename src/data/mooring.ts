// The rules behind the mooring demo. The ship and dock are invented, and the rules are simpler than a real port's.
export const DOCK = 320;
/** Keeps a post free past each end of the ship, so every place it can stop has an answer. */
export const EDGE = 15;
export const MAX_ROPE = 60;
export const ROPES_PER_POST = 2;
export const LENGTH = { min: 140, max: 260 };
/** Metres of water between the ship and the posts. */
export const WATER = 15;

/** Metres along the dock of each numbered post. */
export const posts = Array.from({ length: 13 }, (_, index) => 10 + index * 25);

interface RopeRule {
	id: string;
	name: string;
	job: string;
	/** Where the rope leaves the ship: 0 is the stern, 1 is the bow. */
	from: number;
	/** How far along the dock the rope should run, in metres. Forward is above zero. */
	ideal: number;
	min: number;
	max: number;
	/** Shown when the rope runs outside min and max. */
	fix: string;
}

export const ropes: RopeRule[] = [
	{
		id: "stern",
		name: "Stern rope",
		job: "Stops the ship moving forward",
		from: 0.02,
		ideal: -20,
		min: -Infinity,
		max: -5,
		fix: "Needs a post behind the stern.",
	},
	{
		id: "back-breast",
		name: "Back breast rope",
		job: "Holds the ship against the dock",
		from: 0.12,
		ideal: 0,
		min: -15,
		max: 15,
		fix: "Should run almost straight to the dock.",
	},
	{
		id: "back-spring",
		name: "Back spring",
		job: "Stops the ship moving back",
		from: 0.24,
		ideal: 35,
		min: 15,
		max: Infinity,
		fix: "Should run forward, toward the middle.",
	},
	{
		id: "front-spring",
		name: "Front spring",
		job: "Stops the ship moving forward",
		from: 0.76,
		ideal: -35,
		min: -Infinity,
		max: -15,
		fix: "Should run back, toward the middle.",
	},
	{
		id: "front-breast",
		name: "Front breast rope",
		job: "Holds the ship against the dock",
		from: 0.88,
		ideal: 0,
		min: -15,
		max: 15,
		fix: "Should run almost straight to the dock.",
	},
	{
		id: "head",
		name: "Head rope",
		job: "Stops the ship moving back",
		from: 0.98,
		ideal: 20,
		min: 5,
		max: Infinity,
		fix: "Needs a post ahead of the bow.",
	},
];

export interface Mooring {
	/** Metres along the dock where the stern is. */
	at: number;
	length: number;
	/** The post each rope is tied to, as an index into posts, in the order of ropes. */
	tied: number[];
}

// The front spring starts on the wrong post on purpose, so there is something to fix.
export const startingMooring: Mooring = { at: 65, length: 190, tied: [1, 3, 6, 9, 9, 11] };

/** Metres the rope runs along the dock from ship to post. */
const runOf = ({ at, length }: Mooring, rope: number, post: number) => posts[post] - (at + ropes[rope].from * length);

export const ropeLength = (mooring: Mooring, rope: number) =>
	Math.round(Math.hypot(runOf(mooring, rope, mooring.tied[rope]), WATER));

/** What is wrong with a rope, or null when it holds. */
export function findFault(mooring: Mooring, rope: number): string | null {
	const post = mooring.tied[rope];
	const run = runOf(mooring, rope, post);
	const { min, max, fix } = ropes[rope];
	if (run < min || run > max) return fix;
	if (ropeLength(mooring, rope) > MAX_ROPE) return `Too long. The limit is ${MAX_ROPE} m.`;
	if (mooring.tied.filter((other) => other === post).length > ROPES_PER_POST) {
		return `Post ${post + 1} has too many ropes. It can hold ${ROPES_PER_POST}.`;
	}
	return null;
}

/** Ties every rope to the free post that suits it best. */
export function tieUp({ at, length }: Omit<Mooring, "tied">): Mooring {
	const mooring: Mooring = { at, length, tied: [] };
	ropes.forEach(({ ideal }, rope) => {
		const cost = (post: number) => {
			const full = mooring.tied.filter((other) => other === post).length >= ROPES_PER_POST;
			const fault = findFault({ ...mooring, tied: Object.assign([...mooring.tied], { [rope]: post }) }, rope);
			return Math.abs(runOf(mooring, rope, post) - ideal) + (full || fault ? 1000 : 0);
		};
		mooring.tied[rope] = posts.map((_, post) => post).sort((a, b) => cost(a) - cost(b))[0];
	});
	return mooring;
}

export function describeMooring(mooring: Mooring): string {
	const loose = ropes.filter((_, rope) => findFault(mooring, rope));
	if (!loose.length) return "All six ropes hold the ship in place.";
	if (loose.length === 1) return `${loose[0].name}: ${findFault(mooring, ropes.indexOf(loose[0]))}`;
	return `${loose.length} ropes need a better post: ${loose.map(({ name }) => name.toLowerCase()).join(", ")}.`;
}
