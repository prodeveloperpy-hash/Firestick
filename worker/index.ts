type AssetFetcher = {
  fetch(input: RequestInfo, init?: RequestInit): Promise<Response>;
};

type Env = {
  ASSETS: AssetFetcher;
};

const CANONICAL_HOST = "tvpackages.uk";

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const host = url.hostname.toLowerCase();
    if (host !== CANONICAL_HOST || url.protocol !== "https:") {
      url.protocol = "https:";
      url.hostname = CANONICAL_HOST;
      return Response.redirect(url.toString(), 301);
    }
    const bare = url.pathname.length > 1 ? url.pathname.replace(/\/+$/, "") : url.pathname;
    if (bare === "/products") {
      url.pathname = "/devices";
      return Response.redirect(url.toString(), 301);
    }
    if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
      url.pathname = bare || "/";
      return Response.redirect(url.toString(), 301);
    }
    const response = await env.ASSETS.fetch(request);
    if (!response.headers.get("content-type")?.includes("text/html")) return response;

    // Every page is its own canonical: rewrite the static homepage canonical per request.
    const self = `https://${CANONICAL_HOST}${url.pathname}`;
    return new HTMLRewriter()
      .on('link[rel="canonical"]', { element: (el) => el.setAttribute("href", self) })
      .on('meta[property="og:url"]', { element: (el) => el.setAttribute("content", self) })
      .transform(response);
  },
};
