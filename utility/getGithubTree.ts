import { Octokit } from "octokit";
import parseGithubUrl from "@/utility/parseGithubUrl";
import githubTreeResponse from "@/types/githubTreeResponse";

async function getGitHubTree(
	githubUrl: string,
): Promise<githubTreeResponse[] | undefined> {
	// no need for the auth property in octokit if the github repo is public
	// if github repo is private, authenticate with the github mobile app
	try {
		const octokit = new Octokit();

		//prettier-ignore
		const parsedURL: { owner: string; repo: string } = parseGithubUrl(githubUrl);

		// this gets the tree_sha {response.data.commit.commit.tree.sha}
		// make sure the github branch is named "main"
		const treeShaResponse = await octokit.request(
			`GET /repos/${parsedURL.owner}/${parsedURL.repo}/branches/main`,
			{
				owner: parsedURL.owner,
				repo: parsedURL.repo,
				branch: "main",
				headers: {
					"X-GitHub-Api-Version": "2026-03-10",
				},
			},
		);

		const treeSHA: string = treeShaResponse.data.commit.commit.tree.sha;

		// this gets the repository file tree in an object format, the last random string is the tree_sha gotten earlier
		const repoTreeReponse = await octokit.request(
			`GET /repos/${parsedURL.owner}/${parsedURL.repo}/git/trees/${treeSHA}`,
			{
				owner: parsedURL.owner,
				repo: parsedURL.repo,
				headers: {
					"X-GitHub-Api-Version": "2026-03-10",
				},
			},
		);
		return repoTreeReponse.data.tree;
	} catch (error) {
		console.log(error);
		return;
	}
}

export default getGitHubTree;
