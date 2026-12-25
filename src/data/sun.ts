// When the sun is up in Vancouver, for the "Sun" setting in the theme panel. Using one city means no visitor is asked for a location.
/** Sunrise and sunset around the solar noon nearest to `now`. Base.astro also copies this into the page head, so it can't use anything outside itself. */
export function sunTimes(now: number) {
	const LATITUDE = 49.28;
	const LONGITUDE = -123.12;
	const DAY = 86_400_000;
	const NOON_2000 = 946_728_000_000;
	const sin = (degrees: number) => Math.sin((degrees * Math.PI) / 180);
	const cos = (degrees: number) => Math.cos((degrees * Math.PI) / 180);

	// The standard sunrise equation, good to a minute or two.
	const day = Math.round((now - NOON_2000) / DAY + LONGITUDE / 360) - LONGITUDE / 360;
	const orbit = 357.5291 + 0.98560028 * day;
	const sunAngle = orbit + 1.9148 * sin(orbit) + 0.02 * sin(2 * orbit) + 282.9372;
	const noon = day + 0.0053 * sin(orbit) - 0.0069 * sin(2 * sunAngle);
	const tilt = sin(sunAngle) * sin(23.4397);
	const halfDay = Math.acos((sin(-0.833) - sin(LATITUDE) * tilt) / (cos(LATITUDE) * Math.sqrt(1 - tilt ** 2))) / (2 * Math.PI);

	const rise = NOON_2000 + (noon - halfDay) * DAY;
	const set = NOON_2000 + (noon + halfDay) * DAY;
	return { rise, set, isUp: now >= rise && now < set };
}

/** What the sun is doing now, and how long until that changes. */
export function describeSun(now: number): string {
	const { rise, set, isUp } = sunTimes(now);
	// After sunset, the next sunrise belongs to the next day.
	const next = isUp ? set : now < rise ? rise : sunTimes(now + 86_400_000).rise;
	const minutes = Math.max(Math.round((next - now) / 60_000), 1);
	const hours = Math.floor(minutes / 60);
	const wait = `${hours ? `${hours} h ` : ""}${minutes % 60} min`;
	return isUp ? `The sun is up in Vancouver. Dark in ${wait}.` : `The sun is down in Vancouver. Light in ${wait}.`;
}
