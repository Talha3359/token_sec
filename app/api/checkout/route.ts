import { NextResponse } from 'next/server';
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
    apiVersion: '2024-06-20' as any, // Suppress TS error for specific version
});

export async function POST(request: Request) {
    try {
        const { planId } = await request.json();

        let priceAmount = 0;
        let productName = '';

        // Map planId to price and name (In a real app, these would be Price IDs from Stripe)
        switch (planId) {
            case 'starter':
                priceAmount = 49900; // $499.00 in cents
                productName = 'Starter Plan';
                break;
            case 'professional':
                priceAmount = 149900; // $1,499.00 in cents
                productName = 'Professional Plan';
                break;
            default:
                return NextResponse.json({ error: 'Invalid plan ID' }, { status: 400 });
        }

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ['card'],
            line_items: [
                {
                    price_data: {
                        currency: 'usd',
                        product_data: {
                            name: productName,
                        },
                        unit_amount: priceAmount,
                    },
                    quantity: 1,
                },
            ],
            mode: 'payment', // or 'subscription' if you want recurring
            success_url: `${request.headers.get('origin')}/admin/dashboard?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${request.headers.get('origin')}/pricing`,
        });

        return NextResponse.json({ url: session.url });
    } catch (error: any) {
        console.error('Stripe Checkout Error:', error);
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
