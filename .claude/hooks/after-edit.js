// PostToolUse hook — fires after Write or Edit
// If the edited file is inside apps/starter/src/, injects a context message
// telling Claude to take a screenshot to verify the visual result.

let data = '';
process.stdin.on('data', (chunk) => (data += chunk));
process.stdin.on('end', () => {
  try {
    const payload = JSON.parse(data);
    const filePath = payload?.tool_input?.file_path || '';

    if (filePath.includes('apps/starter/src')) {
      process.stdout.write(
        JSON.stringify({
          hookSpecificOutput: {
            hookEventName: 'PostToolUse',
            additionalContext:
              'A starter app UI file was just edited. ' +
              'If the Playwright MCP is available in this session, ' +
              'take a screenshot of http://localhost:5173 now to verify the visual result looks correct. ' +
              'Use mcp__playwright__browser_navigate then mcp__playwright__browser_take_screenshot.',
          },
        }),
      );
    }
  } catch (_) {
    // not JSON or unexpected shape — do nothing
  }
});
