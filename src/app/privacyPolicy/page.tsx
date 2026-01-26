const PrivacyPolicyPage = () => {
    return (
        <main className="min-h-screen bg-gray-900 text-white p-4 md:p-8">
            <div className="max-w-4xl mx-auto prose prose-invert">
                <h1>Privacy Policy</h1>
                <p className="text-gray-400">Last updated: September 26, 2025</p>

                <h2>1. Information We Collect</h2>
                <p>We collect information you provide directly to us, such as when you create an account. This includes:</p>
                <ul>
                    <li><strong>Account Information:</strong> Your email address and hashed password.</li>
                    <li><strong>Payment Information:</strong> We do not store your payment card details. That information is provided directly to our third-party payment processor, Razorpay, whose use of your personal information is governed by their Privacy Policy.</li>
                </ul>

                <h2>2. How We Use Your Information</h2>
                <p>We use the information we collect to:</p>
                <ul>
                    <li>Provide, maintain, and improve our Service.</li>
                    <li>Process your transactions and manage your subscription.</li>
                    <li>Communicate with you about your account and provide customer support.</li>
                </ul>

                <h2>3. Data Storage</h2>
                <p>Your account information and job configurations are stored securely in our database. Scraped data results are stored in a secure object storage service (MinIO/S3).</p>

                <h2>4. Data Sharing</h2>
                <p>We do not sell, trade, or otherwise transfer your personally identifiable information to outside parties except to our trusted third-party service providers (like Razorpay) who assist us in operating our Service, so long as those parties agree to keep this information confidential.</p>

                <h2>5. Your Rights</h2>
                <p>You have the right to access, update, or delete your personal information at any time by logging into your account or contacting us directly.</p>
            </div>
        </main>
    );
};

export default PrivacyPolicyPage;