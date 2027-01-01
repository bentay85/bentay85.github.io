---
title: "Give a Local AI Model Web Search with MCP"
description: "A small MCP server that lets a local language model look things up on the web."
pillar: prompt
cover_alt: "Illustration of a magnifying glass connected to a small computer chip"
---

# Give a Local AI Model Web Search with MCP

A language model only knows what was in its training data, so it can't tell you about anything recent. This project gives a model on your own PC a way to search the web. It builds on my earlier post, [Give a Local AI Model a Calculator with MCP]({{ '/2025/08/27/mcp.html' | relative_url }}), which explains the basics.

> **Update, January 2027:** [Google set 1 January 2027 as the end date for the search service used here](https://developers.google.com/custom-search/v1/overview), so use [Exa](https://exa.ai) instead. It runs on a remote server, so there is nothing to install and you don't need a key. Skip Steps 1 and 2. In Step 3, replace the whole `google-search` entry with `"exa": { "url": "https://mcp.exa.ai/mcp" }`.
>
> In Step 4, tell the model to use `web_search_exa` to search and `web_fetch_exa` to read a page. Your search words go to Exa, and free use is limited. Its [setup guide](https://docs.exa.ai/reference/exa-mcp) has the details. The rest of this post is the original Google version, which no longer works. I have kept it to show how a search server is built.

## What you need

- **[LM Studio](https://lmstudio.ai/)** and a model that can use tools, set up as in the calculator post.
- **Python** with the `mcp` and `google-api-python-client` packages installed.
- **A Google API key and a Custom Search Engine ID**, if you already have access to the service. It includes 100 free searches a day.

## How it works

When you ask something that needs fresh information, the model sends a search request to a small Python program, the MCP server. The server passes it to Google and returns the title, link and summary of the top three results. The model then uses those to write its answer.

## Step 1: Store your keys safely

Save your two keys as environment variables named `GOOGLE_API_KEY` and `GOOGLE_CSE_ID`. The script reads them from there, so they never appear in the code.

## Step 2: Create the search server

Save this script as `main.py`. Mine is in `D:/mcp_search/`.

```python
import os
import json
from googleapiclient.discovery import build
from mcp.server.fastmcp import FastMCP

mcp = FastMCP("google-search-server")

api_key = os.environ.get("GOOGLE_API_KEY")
cse_id = os.environ.get("GOOGLE_CSE_ID")

@mcp.tool(description="Performs a Google search and returns a JSON array of the top 3 results with title, link, and snippet fields.")
def google_search(query: str) -> list:
    if not api_key or not cse_id:
        return [{"error": "GOOGLE_API_KEY or GOOGLE_CSE_ID environment variables are not set."}]
    
    try:
        service = build("customsearch", "v1", developerKey=api_key)
        
        result = service.cse().list(
            q=query,
            cx=cse_id,
            num=3
        ).execute()

        if 'items' not in result:
            return [{"error": f"No results found for the query: '{query}'."}]

        formatted_results = []
        for item in result['items']:
            formatted_results.append({
                "title": item.get('title', 'No Title'),
                "link": item.get('link', 'No Link'),
                "snippet": item.get('snippet', 'No Snippet')
            })
            
        return formatted_results

    except Exception as e:
        return [{"error": f"An error occurred during the search: {str(e)}"}]

if __name__ == "__main__":
    if api_key and cse_id:
        mcp.run()
```

If either key is missing, the server won't start. Check the environment variables first if the tool doesn't appear in LM Studio.

## Step 3: Connect it to LM Studio

In an LM Studio chat, click **Integrations**, then **Install**, then **Edit mcp.json**. Add the search server, changing both paths to match yours:

```json
{
  "mcpServers": {
    "google-search": {
      "command": "D:/mcp_search/.venv/Scripts/python.exe",
      "args": [
        "D:/mcp_search/main.py"
      ]
    }
  }
}
```

## Step 4: Tell the model when to use it

Add this to the system prompt, the standing instructions the model reads before every chat:

```
You have access to a tool called google_search.

Input: { "query": "<search terms>" }

Output: JSON array of up to 3 results with title, link, and snippet.

Use this tool whenever the user asks something that requires a web search.
```

## The result

The model can now look things up instead of guessing. It sees only the short summary of each result, not the full page, so follow the links before relying on anything important.
