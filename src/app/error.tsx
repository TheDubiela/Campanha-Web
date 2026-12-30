'use client';

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <>
      <h1>O oráculo não respondeu</h1>
      <p className="lede">O servidor pode estar acordando, o que leva até um minuto. Tente de novo em instantes.</p>
      <button onClick={reset}>Tentar de novo</button>
    </>
  );
}
