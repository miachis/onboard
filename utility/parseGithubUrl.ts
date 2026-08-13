import { parseGithubUrlType } from "@/types/parseGithubUrlType";

function parseGithubUrl(githubUrl: string): parseGithubUrlType {
	try {
		const urlObj = new URL(githubUrl);

		if (urlObj.hostname !== "github.com") {
			throw new Error("hostname error, insert a valid github link");
		}

		const pathnameArray = urlObj.pathname.split("/");

		if (pathnameArray.length !== 3) {
			throw new Error("insert a valid github link");
		}

		return {
			owner: pathnameArray[1],
			repo: pathnameArray[2].replace(/\.git$/, ""),
		};
	} catch {
		throw new Error("invalid github link");
	}
}

export default parseGithubUrl;
