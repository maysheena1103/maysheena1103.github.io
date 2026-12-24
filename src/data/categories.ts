/** The ids are also used by the filter rules in styles/global.scss. */
export const categoryIds = ["refactoring", "design-systems", "tooling", "upgrades"] as const;

export type CategoryId = (typeof categoryIds)[number];

export const categoryNames: Record<CategoryId, string> = {
	refactoring: "Refactoring",
	"design-systems": "Design systems",
	tooling: "Tooling",
	upgrades: "Upgrades",
};
