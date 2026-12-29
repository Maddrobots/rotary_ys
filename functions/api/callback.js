// Completes GitHub sign-in and hands the token back to the editor window.
function page(status, payload) {
  const message = JSON.stringify(`authorization:github:${status}:${JSON.stringify(payload)}`).replace(/</g, "\\u003c");
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Signing in</title></head>
<body><p>Finishing sign-in…</p>
<script>
  const origin = window.location.origin;
  window.addEventListener("message", (event) => {
    if (event.origin !== origin || event.data !== "authorizing:github") return;
    window.opener.postMessage(${message}, origin);
  });
  window.opener.postMessage("authorizing:github", origin);
</script></body></html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      "Set-Cookie": "cms_oauth_state=; Path=/api; HttpOnly; Secure; SameSite=Lax; Max-Age=0",
    },
  });
}

export async function onRequestGet({ request, env }) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  const state = url.searchParams.get("state");
  const cookie = (request.headers.get("Cookie") || "")
    .split(";")
    .map((part) => part.trim())
    .find((part) => part.startsWith("cms_oauth_state="));
  const expected = cookie?.slice("cms_oauth_state=".length);

  if (!code || !state || !expected || state !== expected) {
    return page("error", { message: "Sign-in expired. Please try again." });
  }

  const response = await fetch("https://github.com/login/oauth/access_token", {
    method: "POST",
    headers: { Accept: "application/json", "Content-Type": "application/json" },
    body: JSON.stringify({
      client_id: env.GITHUB_CLIENT_ID,
      client_secret: env.GITHUB_CLIENT_SECRET,
      code,
      redirect_uri: `${url.origin}/api/callback`,
    }),
  });
  const result = await response.json();
  if (!result.access_token) {
    return page("error", { message: result.error_description || "GitHub sign-in failed." });
  }

  return page("success", { token: result.access_token, provider: "github" });
}
