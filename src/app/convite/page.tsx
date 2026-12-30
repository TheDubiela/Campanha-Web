import { InviteForm } from '@/components/Forms';

export const metadata = { title: 'Convite', robots: { index: false } };

export default function Convite() {
  return (
    <>
      <h1>Criar sua conta</h1>
      <InviteForm />
    </>
  );
}
