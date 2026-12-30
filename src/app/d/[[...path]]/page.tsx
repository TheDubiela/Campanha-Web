import type { Metadata } from 'next';
import { FolderPage } from '@/components/Browse';

export const dynamic = 'force-dynamic';
type Props = { params: Promise<{ path?: string[] }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = (await params).path;
  return { title: p?.length ? decodeURIComponent(p.at(-1)!) : 'Diários' };
}

export default async function Page({ params }: Props) {
  return <FolderPage kind="d" raw={(await params).path} />;
}
