'use client';

import { useState } from 'react';
import { FiCheck } from 'react-icons/fi';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useLanguage } from '@/lib/LanguageContext';

const plans = [
    {
        id: 'starter',
        nameKey: 'pricing.starter.name',
        price: '$499',
        period: '/month',
        descKey: 'pricing.starter.description',
        features: [
            'Basic T-REX Engine Access',
            'Standard Compliance Rules',
            'Up to 1,000 Investors',
            'Email Support',
            'Community Access',
        ],
        buttonKey: 'pricing.starter.button',
        popular: false,
    },
    {
        id: 'professional',
        nameKey: 'pricing.professional.name',
        price: '$1,499',
        period: '/month',
        descKey: 'pricing.professional.description',
        features: [
            'Full T-REX Platform Access',
            'Custom Smart Contracts',
            'Up to 10,000 Investors',
            'Priority Email & Chat Support',
            'Dedicated Account Manager',
            'White-label Investor Portal',
        ],
        buttonKey: 'pricing.professional.button',
        popular: true,
    },
    {
        id: 'enterprise',
        nameKey: 'pricing.enterprise.name',
        price: 'Custom',
        period: '',
        descKey: 'pricing.enterprise.description',
        features: [
            'Dedicated Infrastructure',
            'Unlimited Investors',
            'Custom API Limits',
            '24/7 Phone & Priority Support',
            'On-premise Deployment Options',
            'Custom SLA',
        ],
        buttonKey: 'pricing.enterprise.button',
        popular: false,
    },
];

export default function Pricing() {
    const [loading, setLoading] = useState<string | null>(null);
    const { t } = useLanguage();

    const handleCheckout = async (planId: string) => {
        if (planId === 'enterprise') {
            window.location.href = '/contact';
            return;
        }

        setLoading(planId);
        try {
            const response = await fetch('/api/checkout', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    planId,
                }),
            });

            const data = await response.json();

            if (data.url) {
                window.location.href = data.url;
            } else {
                console.error('Checkout failed:', data.error);
                alert('Checkout failed. Please try again.');
            }
        } catch (error) {
            console.error('Error during checkout:', error);
            alert('An error occurred. Please try again.');
        } finally {
            setLoading(null);
        }
    };

    return (
        <div className="min-h-screen flex flex-col bg-gray-50">
            <Header />

            <main className="flex-grow pt-24 pb-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            {t('pricing.title')}
                        </h1>
                        <p className="text-xl text-gray-600">
                            {t('pricing.subtitle')}
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {plans.map((plan) => (
                            <div
                                key={plan.id}
                                className={`relative bg-white rounded-2xl shadow-sm border ${plan.popular
                                    ? 'border-primary-600 ring-2 ring-primary-600 ring-opacity-50'
                                    : 'border-gray-200'
                                    } p-8 flex flex-col`}
                            >
                                {plan.popular && (
                                    <div className="absolute top-0 right-0 -mt-4 mr-4 bg-primary-600 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
                                        Most Popular
                                    </div>
                                )}
                                <div className="mb-6">
                                    <h3 className="text-xl font-semibold text-gray-900">{t(plan.nameKey)}</h3>
                                    <div className="mt-4 flex items-baseline">
                                        <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                                        <span className="text-gray-500 ml-1">{plan.period}</span>
                                    </div>
                                    <p className="mt-4 text-gray-600 text-sm">{t(plan.descKey)}</p>
                                </div>

                                <ul className="space-y-4 mb-8 flex-grow">
                                    {plan.features.map((feature, index) => (
                                        <li key={index} className="flex items-start">
                                            <FiCheck className="w-5 h-5 text-green-500 mr-3 flex-shrink-0 mt-0.5" />
                                            <span className="text-gray-600 text-sm">{feature}</span>
                                        </li>
                                    ))}
                                </ul>

                                <button
                                    onClick={() => handleCheckout(plan.id)}
                                    disabled={loading === plan.id}
                                    className={`w-full py-3 px-6 rounded-lg font-medium transition-colors ${plan.popular
                                        ? 'bg-primary-600 text-white hover:bg-primary-700'
                                        : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                                        } ${loading === plan.id ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {loading === plan.id ? 'Processing...' : t(plan.buttonKey)}
                                </button>
                            </div>
                        ))}
                    </div>

                    <div className="mt-20">
                        <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">Compare Features</h2>
                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr>
                                        <th className="py-4 px-6 bg-gray-50 font-semibold text-gray-900 border-b border-gray-200">Feature</th>
                                        <th className="py-4 px-6 bg-gray-50 font-semibold text-gray-900 border-b border-gray-200">Starter</th>
                                        <th className="py-4 px-6 bg-gray-50 font-semibold text-gray-900 border-b border-gray-200">Professional</th>
                                        <th className="py-4 px-6 bg-gray-50 font-semibold text-gray-900 border-b border-gray-200">Enterprise</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-600">Compliance Rules</td>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-900">Standard</td>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-900">Advanced</td>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-900">Custom</td>
                                    </tr>
                                    <tr>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-600">Investor Limit</td>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-900">1,000</td>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-900">10,000</td>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-900">Unlimited</td>
                                    </tr>
                                    <tr>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-600">API Access</td>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-900">Limited</td>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-900">Full</td>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-900">Custom Limits</td>
                                    </tr>
                                    <tr>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-600">Support</td>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-900">Email</td>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-900">Priority Email & Chat</td>
                                        <td className="py-4 px-6 border-b border-gray-100 text-gray-900">24/7 Dedicated</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </main>

            <Footer />
        </div>
    );
}
