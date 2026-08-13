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
		const tree: githubTreeResponse[] | undefined =
			await getGitHubTree(githubUrl);
		if (!tree) {
			return;
		}
		setRepositoryTree(tree);
	}

	return (
		<div className="flex justify-center items-center flex-col gap-3 h-full">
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
				<div>
					<p>repository tree has arrived:</p>
					{repositoryTree.map((item) => {
						return (
							<ol>
								<li key={item.url}>
									<p>
										{item.type === "tree" ? "📁" : "📄"}
										<a href={item.url} className="underline">
											{item.path}
										</a>
									</p>
								</li>
							</ol>
						);
					})}
				</div>
			)}
		</div>
	);
}
