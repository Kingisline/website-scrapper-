const TermsPage = () => {
    return (
        <main className="min-h-screen bg-gray-900 text-white p-4 md:p-8">
            <div className="max-w-4xl mx-auto prose prose-invert">
                <h1>Terms and Conditions</h1>
                <p className="text-gray-400">Last updated: September 26, 2025</p>

                <h2>1. Introduction</h2>
                {/* /* eslint-disable  */}
                <p>{"Welcome to our Web Scraper SaaS . These Terms and Conditions govern your use of our service. By accessing or using the Service, you agree to be bound by these Terms."}</p>

                <h2>2. Accounts</h2>
                <p>When you create an account with us, you must provide information that is accurate, complete, and current at all times. Failure to do so constitutes a breach of the Terms, which may result in immediate termination of your account on our Service.</p>

                <h2>3. Subscriptions</h2>
                <p>{"Some parts of the Service are billed on a subscription basis. You will be billed in advance on a recurring and periodic basis. Billing cycles are set on a monthly basis."}</p>

                <h2>4. Prohibited Uses</h2>
                <p>You agree not to use the Service for any unlawful purpose or to scrape websites that explicitly prohibit automated access via their terms of service. You are responsible for ensuring your use of the Service is compliant with all applicable laws and website policies.</p>
                
                <h2>5. Limitation Of Liability</h2>
                <p>In no event shall our Service, nor its directors, employees, partners, agents, suppliers, or affiliates, be liable for any indirect, incidental, special, consequential or punitive damages, including without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from your access to or use of or inability to access or use the Service.</p>

                <h2>6. Changes</h2>
                <p>{"We reserve the right, at our sole discretion, to modify or replace these Terms at any time. We will try to provide at least 30 days' notice prior to any new terms taking effect."}</p>
            </div>
        </main>
    );
};

export default TermsPage;