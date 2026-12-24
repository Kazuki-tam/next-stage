import { expect, test } from "@playwright/test";

const expectedHeaders = {
  "content-security-policy":
    "base-uri 'self'; form-action 'self'; frame-ancestors 'none'; object-src 'none'",
  "x-content-type-options": "nosniff",
  "x-frame-options": "DENY",
  "referrer-policy": "strict-origin-when-cross-origin",
  "permissions-policy": "camera=(), microphone=(), geolocation=()",
};

for (const path of ["/", "/not-found-page", "/opengraph-image.jpg"]) {
  test(`sends security headers for ${path}`, async ({ request }) => {
    const response = await request.get(path);

    const headers = response.headers();
    expect(headers).toMatchObject(expectedHeaders);
    expect(headers).not.toHaveProperty("x-powered-by");
    // The test server runs `next dev`, which must not pin localhost to HTTPS.
    expect(headers).not.toHaveProperty("strict-transport-security");
  });
}
