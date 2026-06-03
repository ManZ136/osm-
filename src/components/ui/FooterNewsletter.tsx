'use client';

import { useState } from 'react';

export function FooterNewsletter() {
  const [email, setEmail] = useState('');
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });
    setDone(true);
  };

  if (done) {
    return <p className="text-cream/70 text-sm">Merci pour votre inscription !</p>;
  }

  return (
    <form className="flex gap-2" onSubmit={handleSubmit}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Votre email"
        className="flex-1 px-4 py-2 rounded-full bg-cream/10 border border-cream/20 text-cream placeholder:text-cream/40 text-sm focus:outline-none focus:border-cream/40"
      />
      <button
        type="submit"
        className="px-5 py-2 rounded-full bg-terracotta text-white text-sm font-medium hover:bg-mediterranean transition-colors cursor-pointer"
      >
        S&apos;abonner
      </button>
    </form>
  );
}
