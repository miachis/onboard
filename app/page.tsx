"use client";

import { useState } from "react";
import getGitHubTree from "@/utility/getGithubTree";
import githubTreeResponse from "@/types/githubTreeResponse";

export default function Home() {
	const [githubUrl, setGithubUrl] = useState<string>("");
	const [repositoryTree, setRepositoryTree] = useState<githubTreeResponse[]>(
		[],
	);

	async function getTree(githubUrl: string) {
		// prettier-ignore
		const tree: githubTreeResponse[] | undefined = await getGitHubTree(githubUrl);
		if (!tree) {
			throw new Error("No tree");
		}
		setRepositoryTree(tree);
	}

	return (
		<div className="h-full flex flex-col justify-center">
			<p>welcome onboard</p>
			<div className="flex items-center gap-3">
				<p>github url:</p>
				<div>
					<input
						type="text"
						placeholder="github repo url"
						className="outline w-[40vw] mr-2 p-3"
						onChange={(e) => {
							setGithubUrl(e.target.value);
						}}
					/>
					<button
						className="bg-black text-white w-content p-1 cursor-pointer rounded-lg"
						onClick={() => getTree(githubUrl)}
					>
						generate readme.md
					</button>
				</div>
			</div>
			{repositoryTree.length > 0 && (
				<div className="overflow-y-auto">
					<p>repository tree has arrived:</p>
					<ol>
						{repositoryTree.map((item) => {
							return (
								<li key={item.url}>
									<p>
										{item.type === "tree" ? "📁" : "📄"}
										<a href={item.url} className="underline">
											{item.path}
										</a>
									</p>
								</li>
							);
						})}
					</ol>
				</div>
			)}
		</div>
	);
}
