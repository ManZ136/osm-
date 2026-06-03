'use client';

import { useState } from 'react';
import { Button } from './Button';

export function NewsletterForm() {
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
    return <p className="text-sage font-medium">Merci ! Vous êtes inscrit.</p>;
  }

  return (
    <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto" onSubmit={handleSubmit}>
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Votre adresse email"
        className="flex-1 px-5 py-3 rounded-full border border-[#EDE7D9] bg-cream text-brown-dark placeholder:text-brown-medium/50 text-sm focus:outline-none focus:ring-2 focus:ring-terracotta/30"
      />
      <Button type="submit" variant="primary" size="md">
        S&apos;abonner
      </Button>
    </form>
  );
}
