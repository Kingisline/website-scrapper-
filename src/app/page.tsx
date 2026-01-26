import Link from "next/link";
import Footer from "./componenets/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-900 text-white">
      <div className="z-10 w-full max-w-5xl items-center justify-between font-mono text-sm lg:flex">
        <p className="fixed left-0 top-0 flex w-full justify-center border-b border-gray-600 bg-gray-800 from-zinc-200 pb-6 pt-8 backdrop-blur-2xl lg:static lg:w-auto  lg:rounded-xl lg:border lg:p-4">
          Welcome to your Web Scraping SaaS
        </p>
      </div>

      <div className="relative z-[-1] flex place-items-center text-center mt-16">
        <h1 className="text-6xl font-bold">
          Scraper Dashboard
        </h1>
      </div>

       <div className="mt-16 mb-32 grid text-center lg:mb-0 lg:w-full lg:max-w-5xl lg:grid-cols-4 lg:text-left">
        <Link href="/login" passHref>
          <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-500 hover:bg-gray-700 cursor-pointer">
            <h2 className="mb-3 text-2xl font-semibold">
              Login
              <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                -&gt;
              </span>
            </h2>
            <p className="m-0 max-w-[30ch] text-sm opacity-50">
              Access your account and manage your scraping jobs.
            </p>
          </div>
        </Link>

        <Link href="/register" passHref>
          <div className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-500 hover:bg-gray-700 cursor-pointer">
            <h2 className="mb-3 text-2xl font-semibold">
              Register
              <span className="inline-block transition-transform group-hover:translate-x-1 motion-reduce:transform-none">
                -&gt;
              </span>
            </h2>
            <p className="m-0 max-w-[30ch] text-sm opacity-50">
              Create a new account to start scraping the web.
            </p>
          </div>
        </Link>
      </div>
      <Footer/>
    </main>
  );
}
