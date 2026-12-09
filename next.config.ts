import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Short, readable links for outreach copy. Each one forwards to the real
  // page with campaign tags attached, so the email shows a clean address but
  // analytics still knows where the visit came from. Temporary (307) so a
  // link can be pointed somewhere else later without browsers caching it.
  // Campaign tags only: never put names or emails in these URLs.
  async redirects() {
    return [
      {
        // Used in the forwardable note on /solutions/insurance/partners.
        source: '/agencies',
        destination: '/solutions/insurance?utm_source=carrier-partner&utm_medium=referral&utm_campaign=partner-intro',
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
