import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return {
      beforeFiles: [
        { source: "/", destination: "/index.html" },
        { source: "/about", destination: "/about.html" },
        { source: "/programs", destination: "/programs.html" },
        { source: "/music-academy", destination: "/music-academy.html" },
        { source: "/impact", destination: "/impact.html" },
        { source: "/gallery", destination: "/gallery.html" },
        { source: "/events", destination: "/events.html" },
        { source: "/blog", destination: "/blog.html" },
        { source: "/get-involved", destination: "/get-involved.html" },
        { source: "/donate", destination: "/donate.html" },
        { source: "/contact", destination: "/contact.html" },
        { source: "/membership", destination: "/membership.html" },
        { source: "/volunteer", destination: "/volunteer.html" },
        { source: "/partner", destination: "/partner.html" },
        { source: "/team", destination: "/team.html" },
        { source: "/resources", destination: "/resources.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
