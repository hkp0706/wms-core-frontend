// 모든 응답에 붙이는 보안 헤더.
const securityHeaders = [
  // HTTPS로만 접속하도록 브라우저가 1년간 기억한다. HTTP(로컬 개발)에서는 브라우저가 무시한다.
  { key: "Strict-Transport-Security", value: "max-age=31536000; includeSubDomains" },
  // 다른 사이트가 이 화면을 iframe으로 끼워 넣지 못하게 한다(클릭재킹 차단).
  { key: "X-Frame-Options", value: "DENY" },
  // 브라우저가 응답의 파일 종류를 추측하지 않게 한다(업로드 파일이 스크립트로 실행되는 것 방지).
  { key: "X-Content-Type-Options", value: "nosniff" },
  // 다른 사이트로 이동할 때 경로·ID가 담긴 전체 주소 대신 출처만 보낸다.
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  // 바코드 스캔과 검수 촬영에 카메라를 쓰므로 카메라는 이 사이트에만 허용하고, 마이크·위치는 막는다.
  { key: "Permissions-Policy", value: "camera=(self), microphone=(), geolocation=()" },
];

// CSP는 바로 차단하지 않고 위반 항목만 브라우저 콘솔에 보고받는다(Report-Only).
// 개발 서버는 인라인 스크립트와 eval을 써서 경고가 쏟아지므로 운영 빌드에만 붙인다.
const cspReportOnlyHeader = {
  key: "Content-Security-Policy-Report-Only",
  value: [
    "default-src 'self'",
    "img-src 'self' data: blob: https:",
    "style-src 'self' 'unsafe-inline'",
    "connect-src 'self' https:",
  ].join("; "),
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  // 응답에서 서버 종류(X-Powered-By: Next.js)를 노출하지 않는다.
  poweredByHeader: false,
  async headers() {
    const headers =
      process.env.NODE_ENV === "production"
        ? [...securityHeaders, cspReportOnlyHeader]
        : securityHeaders;

    return [{ source: "/:path*", headers }];
  },
};

export default nextConfig;