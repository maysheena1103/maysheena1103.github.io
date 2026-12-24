import type { ImageMetadata } from "astro";
import cake from "../assets/clients/cake.jpg";
import clinic from "../assets/clients/clinic.jpg";
import eggFarm from "../assets/clients/egg-farm.jpg";
import fitness from "../assets/clients/fitness.jpg";
import hofu from "../assets/clients/hofu.jpg";
import psyche from "../assets/clients/psyche.jpg";
import sky from "../assets/clients/sky.jpg";
import wondershow from "../assets/clients/wondershow.jpg";
import woodworking from "../assets/clients/woodworking.jpg";

export interface ClientSite {
	name: string;
	built: string;
	tools: string;
	/** Homepage screenshot, in src/assets/clients. */
	image?: ImageMetadata;
	/** Only for sites that are still online. */
	url?: string;
}

export interface SiteGroup {
	title: string;
	sites: ClientSite[];
}

/** Page counts are the page templates in each project's repository. */
export const siteGroups: SiteGroup[] = [
	{
		title: "Online shops",
		sites: [
			{
				name: "Psyche, skincare brand",
				built: "Product catalogue, cart, three-step checkout, reward points and a full account area. 27 pages. Freelance, with Weite Design.",
				tools: "HTML, Sass, Susy",
				image: psyche,
			},
			{
				name: "Egg farm",
				built: "Farm shop with recipes, member accounts, order history and checkout. 28 pages.",
				tools: "HTML, CSS",
				image: eggFarm,
			},
			{
				name: "Cake shop concept",
				built: "My own practice project: product pages, news and how to order. 8 pages.",
				tools: "HTML, CSS",
				image: cake,
			},
			{
				name: "Wondershow, exhibitions",
				built: "My employer's own site: partner shops by region, shop pages and a three-step checkout.",
				tools: "HTML, Sass, Susy",
				image: wondershow,
				url: "https://wondershow.tw/",
			},
			{
				name: "Tsummy, traditional sausages",
				built: "Products, recipes, shopping list and store finder. 12 pages.",
				tools: "HTML, CSS",
			},
			{
				name: "Furniture shop concept",
				built: "My own practice project, turning a design into a gallery grid.",
				tools: "HTML, Sass, Susy",
			},
		],
	},
	{
		title: "Local businesses",
		sites: [
			{
				name: "SKY Bodycare, Richmond BC",
				built: "Spa site with a member area, in Chinese and English. 28 pages in six days.",
				tools: "HTML, Sass, jQuery",
				image: sky,
			},
			{
				name: "Dermatology clinic",
				built: "Treatments, cases, clinic news and opening hours. Its visitor counter passed 245,000.",
				tools: "HTML, Sass",
				image: clinic,
			},
			{
				name: "HoFu, packaging and printing",
				built: "Company site, with the pages prepared as templates for a PHP backend.",
				tools: "HTML, Sass, PHP templates",
				image: hofu,
			},
			{
				name: "Woodworking and interiors studio",
				built: "Studio story, projects, news and member sign-up. 13 pages.",
				tools: "HTML, Sass",
				image: woodworking,
			},
			{
				name: "Children's fitness team",
				built: "Responsive site with teacher profiles, news and photo albums. 9 pages.",
				tools: "HTML, Sass, Susy",
				image: fitness,
			},
			{
				name: "Chartered car tours",
				built: "Sights, suggested routes, booking steps and photo albums. 13 pages.",
				tools: "HTML, Sass",
			},
			{
				name: "Taichung Art Street",
				built: "Directory of shops by type, with events, news and nearby sights. 20 pages.",
				tools: "HTML, CSS",
			},
		],
	},
];
