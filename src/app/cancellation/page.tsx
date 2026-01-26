const CancellationPage = () => {
    return (
        <main className="min-h-screen bg-gray-900 text-white p-4 md:p-8">
            <div className="max-w-4xl mx-auto prose prose-invert">
                <h1>Cancellation & Refund Policy</h1>
                <p className="text-gray-400">Last updated: September 26, 2025</p>

                <h2>Subscription Cancellation</h2>
                <p>You may cancel your subscription at any time. Your cancellation will take effect at the end of the current paid term. You will continue to have access to the service through the end of your billing period.</p>

                <h2>Refund Policy</h2>
                <p>We do not offer refunds for partial subscription periods or unused services. Once a payment has been processed, it is non-refundable.</p>
                <p>If you believe you have been billed in error, please contact our support team at <a style={{color: 'yellow'}} href="mailto:callmeasgooduser@gmail.com">callmeasgooduser@gmail.com</a> within 7 days of the billing date.</p>
                
                <h2>Free Tier</h2>
                <p>Our free tier provides one complimentary job to allow you to evaluate our service. There are no charges associated with the free tier, and thus no refunds are applicable.</p>
            </div>
        </main>
    );
};

export default CancellationPage;