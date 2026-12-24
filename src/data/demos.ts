// The words above each demo. The first three follow a ship into port, the last two are about changing code safely.
export const demos = {
	tide: {
		title: "Wait for the tide",
		zh: "潮汐",
		lead: "A deep ship can't always come straight in. It may have to wait until the tide lifts it clear of the seabed. At work I've drawn tide charts that mark when a ship can enter, and made sure that pointing at one of three charts marks the same moment on all of them. Here is a small version with a made-up port. This ship wants to come in too early. When should it set off?",
	},
	berths: {
		title: "Plan a dock",
		zh: "泊位",
		lead: "Ports decide where each ship stops, and for how long. At work I've built the interface and drag feedback for a planner that does this. Here is a small version, written from scratch for this site with a made-up port. Two ships start too close together. Can you fix it?",
	},
	mooring: {
		title: "Tie up a ship",
		zh: "繫泊",
		lead: "Once a ship has its place, it has to be tied to the dock. At work I drew that plan on canvas, to scale, from each ship's real length. Here is a small version, written from scratch with a made-up ship and dock. One rope is on the wrong post. Can you fix it?",
	},
	rewriter: {
		title: "Rewrite old code, move nothing",
		zh: "改寫",
		lead: "Moving a big app to new layout classes looks like a job for find and replace. It isn't: the names are nearly the same, but the sizes differ. So at work I made a tool that rewrites the code, then compared the pages before and after, element by element. In this small version, start with names only and see what moves.",
	},
	checker: {
		title: "Get past the style check",
		zh: "檢查",
		lead: "You can't fix every old style in a big app at once. So the checker I wrote for my team lets old problems stay, and blocks new ones. Fix something and its limit drops for good. This is a small version: add a problem, or fix one, and watch the limits.",
	},
};

export type DemoId = keyof typeof demos;
export const demoIds = Object.keys(demos) as DemoId[];
