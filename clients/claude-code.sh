#!/usr/bin/env bash
# Connect DAWgy Studio hosted MCP to Claude Code (OAuth 2.1 PKCE)
claude mcp add --transport http dawgy https://mcp.daw.gy

# Or connect with a project-scoped API key (dwg_...):
# claude mcp add --transport http dawgy https://mcp.daw.gy \
#   --header "Authorization: Bearer ${DAWGY_API_KEY}"
