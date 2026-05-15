export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/" || url.pathname === "") {
      return Response.redirect(new URL("/privacy-policy.html", request.url).toString(), 301);
    }

    return env.ASSETS.fetch(request);
  },
};
