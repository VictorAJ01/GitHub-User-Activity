import readline from "readline";
import { stdin as input, stdout as output } from "process";

const rl = readline.createInterface({ input, output });

async function fetchUserActivity(username) {
  try {
    const response = await fetch(
      `https://api.github.com/users/${username}/events`,
      {
        headers: { "User-Agent": "node.js" },
      },
    );

    if (!response.ok) {
      if (response.status === 404) throw new Error("User not found");
      throw new Error(`GitHub API error: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching user activity:", error.message);
    return null;
  }
}

function displayActivity(events) {
  if (!events || events.length === 0) {
    console.log("No recent activity found for this user.");
    return;
  }

  console.log("\nOutput:");

  events.forEach((event) => {
    const repoName = event.repo.name;

    switch (event.type) {
      case "PushEvent":
        const branch = event.payload.ref
          ? event.payload.ref.replace("refs/heads/", "")
          : "a branch";
        console.log(
          `- Pushed updates to the '${branch}' branch in ${repoName}`,
        );
        break;

      case "IssuesEvent":
        const action = event.payload.action;
        console.log(
          `- ${action.charAt(0).toUpperCase() + action.slice(1)} an issue in ${repoName}`,
        );
        break;

      case "WatchEvent":
        if (event.payload.action === "started") {
          console.log(`- Starred ${repoName}`);
        }
        break;

      case "CreateEvent":
        const refType = event.payload.ref_type;
        const refName = event.payload.ref ? ` '${event.payload.ref}'` : "";
        console.log(`- Created a new ${refType}${refName} in ${repoName}`);
        break;

      case "PullRequestEvent":
        const prAction = event.payload.action;
        console.log(
          `- ${prAction.charAt(0).toUpperCase() + prAction.slice(1)} a pull request in ${repoName}`,
        );
        break;

      default:
        break;
    }
  });
}

rl.question("GitHub username: ", (username) => {
  console.log(`Fetching activity for user: ${username}...`);

  fetchUserActivity(username).then((activity) => {
    if (activity) {
      displayActivity(activity);
    }
    rl.close();
  });
});
