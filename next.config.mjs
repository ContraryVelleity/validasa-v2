/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // The Next.js DevTools badge is dev-only and never reaches a production
  // build, but it still obscured the bottom-left corner while reviewing the
  // site. Errors and diagnostics still surface as console/inline overlays.
  devIndicators: false,
  images: {
    // Chef photos carry a content hash in the query string so a replaced file
    // gets a new optimizer cache entry (Next keys that cache on the URL and has
    // no invalidation). Listing the local folders is required once any local
    // image uses a query string; every folder next/image serves must be here.
    localPatterns: [
      { pathname: "/foto-chef/**" },
      { pathname: "/brand/**" },
      { pathname: "/pembayaran/**" },
      { pathname: "/produk/**" },
    ],
    // Uploaded product photos live in Vercel Blob in production, so the
    // optimizer needs to be allowed to fetch that host.
    remotePatterns: [
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
    ],
  },
};

export default nextConfig;
