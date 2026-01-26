import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-gray-800 text-gray-400 mt-20">
            <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
                <div className="flex justify-center space-x-6">
                    <Link href="/terms" className="hover:text-white">Terms & Conditions</Link>
                    <Link href="/privacyPolicy" className="hover:text-white">Privacy Policy</Link>
                    <Link href="/cancellation" className="hover:text-white">Cancellation & Refund</Link>
                    <Link href="/contact" className="hover:text-white">Contact</Link>
                </div>
                <p className="mt-8 text-center text-base">
                    &copy; {new Date().getFullYear()} WebScrapperSaaS. All rights reserved.
                </p>
            </div>
        </footer>
    );
}