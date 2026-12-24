// The rules behind the tide demo. The port and its tides are invented. Times are minutes after Monday 00:00.
export const DAYS = ["Mon", "Tue"];
export const END = DAYS.length * 24 * 60;
export const STEP = 10;
/** Minutes from the harbour mouth to the dock. */
export const TRIP = 120;
/** Metres of water that must stay under the ship. */
export const SPARE = 1;
/** Depth of the channel at the lowest tide the chart allows for. */
const CHANNEL = 10.5;
/** Top of the drawing, in metres above the seabed. */
export const CEILING = 24;
export const DRAFT = { min: 9, max: 15, start: 12.6 };
export const ENTRY = { min: 60, max: END - TRIP, start: 10 * 60 };

const swing = (minute: number, metres: number, hours: number, peak: number) =>
	metres * Math.cos((2 * Math.PI * (minute / 60 - peak)) / hours);

/** Metres of water over the seabed. Two high tides a day, one higher than the other. */
export const waterAt = (minute: number) =>
	CHANNEL + 2.9 + swing(minute, 1.7, 12.42, 5.2) + swing(minute, 0.35, 12, 6) + swing(minute, 0.4, 23.93, 7);

/** Speed of the water in knots: coming in is above zero, going out is below. It is fastest halfway between high and low tide. */
export const currentAt = (minute: number) => (waterAt(minute + 5) - waterAt(minute - 5)) * 12;

/** Wind speed in knots. */
export const windAt = (minute: number) => 14 + swing(minute, 5, 31, 16) + swing(minute, 2.5, 9, 3) + swing(minute, 0.8, 2.3, 1);

/** Half the height of the current chart, and the height of the wind chart, in knots. */
export const MAX_CURRENT = 3;
export const MAX_WIND = 28;

/** The least water the ship meets on its way in. */
export function lowestWater(entry: number): number {
	let lowest = Infinity;
	for (let minute = entry; minute <= entry + TRIP; minute += STEP) lowest = Math.min(lowest, waterAt(minute));
	return lowest;
}

export const isSafe = (draft: number, entry: number) => lowestWater(entry) >= draft + SPARE;

/** The water under the ship, for the label beside it. */
export function describeGap(draft: number, entry: number): string {
	const gap = waterAt(entry) - draft;
	return gap < 0 ? `${Math.max(-gap, 0.1).toFixed(1)} m too deep` : `${gap.toFixed(1)} m below`;
}

export interface Slot {
	from: number;
	to: number;
}

/** Every stretch of time when the ship can start its trip. */
export function findSlots(draft: number): Slot[] {
	const slots: Slot[] = [];
	for (let minute = ENTRY.min; minute <= ENTRY.max; minute += STEP) {
		if (!isSafe(draft, minute)) continue;
		const last = slots.at(-1);
		if (last && last.to === minute - STEP) last.to = minute;
		else slots.push({ from: minute, to: minute });
	}
	return slots;
}

/** The next safe time at or after this one, or the first of all when none is left. */
export function nextSafe(draft: number, entry: number): number | null {
	const slots = findSlots(draft);
	const next = slots.find(({ to }) => to >= entry) ?? slots[0];
	return next ? Math.max(next.from, next.to >= entry ? Math.min(entry, next.to) : next.from) : null;
}

export function describeTime(minute: number): string {
	const two = (value: number) => String(value).padStart(2, "0");
	return `${DAYS[Math.floor(minute / 1440)]} ${two(Math.floor((minute % 1440) / 60))}:${two(minute % 60)}`;
}

export function describeCurrent(minute: number): string {
	const speed = currentAt(minute);
	if (Math.abs(speed) < 0.1) return "Almost still";
	return `${Math.abs(speed).toFixed(1)} knots ${speed > 0 ? "in" : "out"}`;
}

export const describeWater = (minute: number) => `${waterAt(minute).toFixed(1)} m`;
export const describeWind = (minute: number) => `${Math.round(windAt(minute))} knots`;

export function describeSlots(draft: number): string {
	const slots = findSlots(draft);
	if (!slots.length) return "Safe times: none";
	return `Safe times: ${slots.map(({ from, to }) => `${describeTime(from)} to ${describeTime(to)}`).join(", ")}`;
}

export function describeEntry(draft: number, entry: number): string {
	const time = describeTime(entry);
	if (isSafe(draft, entry)) return `Safe to come in at ${time}. The water stays deep enough all the way.`;
	const next = nextSafe(draft, entry);
	if (next === null) return "No tide in these two days is high enough. The ship has to unload some cargo first.";
	const reason =
		waterAt(entry) >= draft + SPARE
			? `At ${time} the tide drops too low before the ship reaches the dock.`
			: `At ${time} the water is too shallow.`;
	return `${reason} ${next > entry ? "The next safe time is" : "The last safe time has gone. The first was"} ${describeTime(next)}.`;
}
