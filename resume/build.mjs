// Turns resume/resume.md into public/resume.pdf, using Chrome to print it. Run: npm run resume
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const chrome = process.env.CHROME ?? "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const font = pathToFileURL(join(root, "node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2"));

const inline = (text) =>
	text
		.replace(/&/g, "&amp;")
		.replace(/</g, "&lt;")
		.replace(/`([^`]+)`/g, "<code>$1</code>")
		.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
		.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>')
		.replace(/[\w.]+@[\w.]+\.\w+/g, '<a href="mailto:$&">$&</a>');

// Only what the résumé uses: headings, bullets and paragraphs separated by blank lines.
const body = readFileSync(join(root, "resume/resume.md"), "utf8")
	.trim()
	.split(/\n\s*\n/)
	.map((block) => {
		const heading = block.match(/^(#{1,3}) (.+)$/);
		if (heading) return `<h${heading[1].length}>${inline(heading[2])}</h${heading[1].length}>`;
		if (block.startsWith("- ")) {
			return `<ul>${block.split("\n").map((line) => `<li>${inline(line.slice(2))}</li>`).join("")}</ul>`;
		}
		return `<p>${inline(block)}</p>`;
	})
	.join("\n");

const html = `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Sheena Chen, résumé</title><style>
@font-face { font-family: "Hanken Grotesk"; src: url("${font}"); font-weight: 100 900; }
@page { size: letter; margin: 0.6in 0.7in; }
body { margin: 0; color: #1c1c1a; font: 400 9.4pt/1.42 "Hanken Grotesk", sans-serif; }
h1 { margin: 0 0 2pt; font-size: 21pt; line-height: 1.1; letter-spacing: -0.02em; }
h2 { margin: 13pt 0 5pt; padding-bottom: 2pt; border-bottom: 0.75pt solid #1f5b3d; color: #1f5b3d; font-size: 12pt; line-height: 1.2; }
h3 { margin: 9pt 0 0; font-size: 10.5pt; line-height: 1.3; }
h1, h2, h3 { break-after: avoid; }
h3 + p { color: #55554f; break-after: avoid; }
p { margin: 0 0 4pt; }
ul { margin: 0; padding-left: 12pt; }
li { margin-bottom: 3pt; break-inside: avoid; }
a { color: inherit; }
code { font: inherit; }
</style></head><body>${body}</body></html>`;

const temp = mkdtempSync(join(tmpdir(), "resume-"));
try {
	const page = join(temp, "resume.html");
	writeFileSync(page, html);
	execFileSync(chrome, [
		"--headless=new",
		"--disable-gpu",
		"--no-first-run",
		"--no-pdf-header-footer",
		"--allow-file-access-from-files",
		`--user-data-dir=${join(temp, "profile")}`,
		`--print-to-pdf=${join(root, "public/resume.pdf")}`,
		pathToFileURL(page).href,
	], { stdio: "ignore", timeout: 60000 });
	console.log("Wrote public/resume.pdf");
} finally {
	rmSync(temp, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
