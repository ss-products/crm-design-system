import { DesignSystemDoc } from '@/design-system/components/DesignSystemDoc';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export default async function Page({ params }: PageProps) {
  const { slug } = await params;
  return <DesignSystemDoc slug={slug} />;
}
