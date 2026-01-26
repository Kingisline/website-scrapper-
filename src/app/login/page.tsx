import AuthForm from "../componenets/AuthForm";

export default function LoginPage() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-8 bg-gray-900 text-white">
            <div className="w-full max-w-md">
                <h1 className="text-4xl font-bold text-center mb-8">Login to Your Account</h1>
                <AuthForm mode="login" />
            </div>
        </main>
    );
}
