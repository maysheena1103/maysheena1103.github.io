/** A page or file inside this site. The start of the address comes from `base` in astro.config.mjs. */
export const link = (path = "") => `${import.meta.env.BASE_URL}${path}`;

export const site = {
	name: "Sheena Chen",
	role: "Front-end engineer",
	location: "Vancouver",
	github: "https://github.com/maysheena1103",
	linkedin: "https://www.linkedin.com/in/hsiu-chen-chen-5350031b8/",
	/** Shown publicly. Empty shows a placeholder. */
	email: "maysheena1103@icloud.com",
	/** Made from resume/resume.md by `npm run resume`. Empty shows a placeholder. */
	resume: link("resume.pdf"),
};
