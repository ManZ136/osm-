import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { nom, email, message, atelierId } = await req.json();

    if (!nom || !email || !atelierId) {
      return NextResponse.json({ error: 'Champs requis manquants.' }, { status: 400 });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Adresse email invalide.' }, { status: 400 });
    }

    // TODO: integrate with booking/CRM system
    console.log('Atelier reservation:', { nom, email, message, atelierId });

    return NextResponse.json({
      success: true,
      message: 'Réservation confirmée ! Un email de confirmation vous sera envoyé.',
    });
  } catch {
    return NextResponse.json({ error: 'Erreur serveur.' }, { status: 500 });
  }
}
