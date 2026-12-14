import type { NextConfig } from "next";

// 독자용 공개 폼은 CMS 로 옮겼다(2026-12). 이미 나간 메일의 링크가 이 주소를 가리키므로
// 수신 거부·추천·의견 페이지를 CMS 폼으로 넘겨 접수가 CMS 독자 접수에 쌓이게 한다.
const CMS = "https://cms.groundk.co.kr";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  typedRoutes: true,
  async redirects() {
    return [
      { source: "/unsubscribe", destination: `${CMS}/unsubscribe`, permanent: false },
      { source: "/refer", destination: `${CMS}/refer`, permanent: false },
      { source: "/u/:token", destination: `${CMS}/unsubscribe`, permanent: false },
      { source: "/r/:token", destination: `${CMS}/refer`, permanent: false },
      { source: "/f/:token", destination: `${CMS}/feedback`, permanent: false },
    ];
  },
};

export default nextConfig;
