import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  /* 디자인 시스템 패키지는 빌드 없이 소스(.tsx)로 배포되므로 앱이 함께 변환합니다. */
  transpilePackages: ['@ss-products/crm-design-system'],
};

export default nextConfig;
