'use client';

import { useRouter } from 'next/navigation';

const PricingPage = () => {
    const router = useRouter();

    const handleSelectPlan = (plan: string) => {
        // For now, we'll just log this. In the next step, this will redirect to Stripe.
        console.log(`Selected plan: ${plan}`);
        alert(`You've selected the ${plan} plan. Payment integration is the next step!`);
    };

    return (
        <main className="min-h-screen bg-gray-900 text-white p-4 sm:p-8 flex flex-col items-center">
            <div className="text-center max-w-4xl mx-auto">
                <h1 className="text-4xl sm:text-5xl font-bold mb-4">Choose Your Plan</h1>
                <p className="text-lg text-gray-400 mb-12">
                    Start for free, then upgrade to a plan that fits your needs.
                </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 w-full max-w-5xl">
                {/* Free Plan */}
                <div className="bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700 flex flex-col">
                    <h2 className="text-2xl font-semibold mb-4">Free</h2>
                    <p className="text-4xl font-bold mb-6">
                        $0 <span className="text-lg font-normal text-gray-400">/ month</span>
                    </p>
                    <ul className="space-y-4 text-gray-300 mb-8 flex-grow">
                        <li>✓ 1 Scraping Job</li>
                        <li>✓ JSON, CSV, XLSX Export</li>
                        <li>✓ Community Support</li>
                    </ul>
                    <button 
                        onClick={() => router.push('/dashboard')}
                        className="w-full mt-auto px-6 py-3 bg-gray-600 rounded-md font-medium hover:bg-gray-700"
                    >
                        Your Current Plan
                    </button>
                </div>

                {/* Basic Plan */}
                <div className="bg-gray-800 p-8 rounded-lg shadow-lg border-2 border-blue-500 flex flex-col">
                    <h2 className="text-2xl font-semibold mb-4">Basic</h2>
                    <p className="text-4xl font-bold mb-6">
                        $1 <span className="text-lg font-normal text-gray-400">/ month</span>
                    </p>
                    <ul className="space-y-4 text-gray-300 mb-8 flex-grow">
                        <li>✓ 100 Scraping Jobs per Month</li>
                        <li>✓ JSON, CSV, XLSX Export</li>
                        <li>✓ Email Support</li>
                    </ul>
                    <button 
                        onClick={() => handleSelectPlan('Basic')}
                        className="w-full mt-auto px-6 py-3 bg-blue-600 rounded-md font-medium hover:bg-blue-700"
                    >
                        Select Basic
                    </button>
                </div>

                {/* Plus Plan */}
                <div className="bg-gray-800 p-8 rounded-lg shadow-lg border border-gray-700 flex flex-col">
                    <h2 className="text-2xl font-semibold mb-4">Plus</h2>
                    <p className="text-4xl font-bold mb-6">
                        $3 <span className="text-lg font-normal text-gray-400">/ month</span>
                    </p>
                    <ul className="space-y-4 text-gray-300 mb-8 flex-grow">
                        <li>✓ 500 Scraping Jobs per Month</li>
                        <li>✓ JSON, CSV, XLSX Export</li>
                        <li>✓ Priority Email Support</li>
                    </ul>
                    <button 
                        onClick={() => handleSelectPlan('Plus')}
                        className="w-full mt-auto px-6 py-3 bg-gray-600 rounded-md font-medium hover:bg-gray-700"
                    >
                        Select Plus
                    </button>
                </div>
            </div>
        </main>
    );
};

export default PricingPage;
