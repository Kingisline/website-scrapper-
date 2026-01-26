'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

// Define the shape of a job object for TypeScript
interface ScrapingJob {
    id: string;
    url_to_scrape: string;
    status: 'pending' | 'running' | 'completed' | 'failed';
    created_at: string;
    scraped_data_s3_key?: string;
}

// Define the shape of the user profile
interface UserProfile {
    id: string;
    email: string;
    subscription_plan: 'free' | 'basic' | 'plus';
    job_count: number;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function DashboardPage() {
    const [token, setToken] = useState<string | null>(null);
    const [profile, setProfile] = useState<UserProfile | null>(null);
    const [jobs, setJobs] = useState<ScrapingJob[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    
    // State for the new job form
    const [newJobUrl, setNewJobUrl] = useState('');
    const [newJobElements, setNewJobElements] = useState('');

    const router = useRouter();

    // Check for auth token on initial load
    useEffect(() => {
        const storedToken = localStorage.getItem('authToken');
        if (!storedToken) {
            router.push('/login');
        } else {
            setToken(storedToken);
        }
    }, [router]);

    // Effect to fetch user profile and jobs once the token is available
    useEffect(() => {
        if (token) {
            const fetchData = async () => {
                await fetchProfile(token);
                await fetchJobs(token);
                setIsLoading(false);
            };
            fetchData();
            
            const interval = setInterval(() => fetchJobs(token), 5000); // Auto-refresh jobs every 5 seconds
            return () => clearInterval(interval); // Cleanup on unmount
        }
    }, [token]);

    const fetchProfile = async (authToken: string) => {
        try {
            const response = await fetch(`${API_URL}/users/profile`, {
                 headers: { 'Authorization': `Bearer ${authToken}` },
            });
            if (!response.ok) throw new Error('Failed to fetch profile.');
            const data = await response.json();
            setProfile(data.profile);
            /* eslint-disable */
        } catch (err: any) {
             setError(err.message);
        }
    };
    
    const fetchJobs = async (authToken: string) => {
        setError(null);
        try {
            const response = await fetch(`${API_URL}/jobs`, {
                headers: { 'Authorization': `Bearer ${authToken}` },
            });
            if (!response.ok) throw new Error('Failed to fetch jobs.');
            const data = await response.json();
            setJobs(data.jobs || []);
            /* eslint-disable */
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleCreateJob = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!token) return;
        
        const elementsArray = newJobElements.split(',').map(el => el.trim()).filter(Boolean);
        if (elementsArray.length === 0) {
            setError('Please provide at least one element to scrape.');
            return;
        }

        setError(null);
        try {
            const response = await fetch(`${API_URL}/jobs`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`,
                },
                body: JSON.stringify({
                    url_to_scrape: newJobUrl,
                    elements_to_scrape: elementsArray,
                }),
            });
            if (!response.ok) {
                 const errorData = await response.json();
                 throw new Error(errorData.message || 'Failed to create job.');
            }
            // Reset form and refresh data
            setNewJobUrl('');
            setNewJobElements('');
            fetchJobs(token);
            fetchProfile(token); // Re-fetch profile to update job count
            /* eslint-disable */
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleDeleteJob = async (jobId: string) => {
        if (!token || !confirm('Are you sure you want to delete this job?')) return;
        try {
            const response = await fetch(`${API_URL}/jobs/${jobId}`, {
                method: 'DELETE',
                headers: { 'Authorization': `Bearer ${token}` },
            });
             if (!response.ok) throw new Error('Failed to delete job.');
            // Refresh data
            fetchJobs(token);
            fetchProfile(token); // Re-fetch profile to update job count
            /* eslint-disable */
        } catch (err: any) {
            setError(err.message);
        }
    };

    const handleDownloadJob = async (jobId: string, format: 'json' | 'csv' | 'xlsx') => {
        if (!token) return;
        try {
            const response = await fetch(`${API_URL}/jobs/${jobId}/download?format=${format}`, {
                headers: { 'Authorization': `Bearer ${token}` },
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || 'Could not get download link.');
            }

            if (format === 'json') {
                const data = await response.json();
                window.open(data.downloadUrl, '_blank');
            } else {
                const blob = await response.blob();
                const url = window.URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `job_result_${jobId}.${format}`;
                document.body.appendChild(a);
                a.click();
                a.remove();
                window.URL.revokeObjectURL(url);
            }
            /* eslint-disable */
        } catch (err: any) {
            alert(`Error: ${err.message}`);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('authToken');
        router.push('/login');
    };

    // Determine if the user has reached their job limit
    const hasReachedLimit = profile?.subscription_plan === 'free' && profile?.job_count >= 1;

    if (isLoading || !profile) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-gray-900 text-white">
                <p>Loading Dashboard...</p>
            </main>
        );
    }

    return (
        <main className="min-h-screen bg-gray-900 text-white p-4 sm:p-8">
            <div className="max-w-7xl mx-auto">
                <header className="flex justify-between items-center mb-10">
                    <h1 className="text-3xl sm:text-4xl font-bold">Your Dashboard</h1>
                    <button
                        onClick={handleLogout}
                        className="px-4 py-2 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 focus:ring-offset-gray-900"
                    >
                        Logout
                    </button>
                </header>

                {/* Paywall Notice */}
                {/* /* eslint-disable  */}
                {hasReachedLimit && (
                    <section className="bg-yellow-800 text-yellow-100 p-6 rounded-lg shadow-lg mb-10 flex items-center justify-between">
                        <div>
                            <h2 className="text-xl font-semibold">Free Plan Limit Reached</h2>
                            <p>You've used your free job. Please upgrade to create more.</p>
                        </div>
                        <button 
                            onClick={() => router.push('/pricing')}
                            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-md font-medium"
                        >
                            Upgrade Plan
                        </button>
                    </section>
                )}

                {/* Create New Job Form */}
                <section className="bg-gray-800 p-6 rounded-lg shadow-lg mb-10">
                    <h2 className="text-2xl font-semibold mb-4">Create a New Scraping Job</h2>
                    <form onSubmit={handleCreateJob} className="space-y-4">
                        {/* Form fields */}
                        <div>
                            <label htmlFor="url" className="block text-sm font-medium text-gray-300">URL to Scrape</label>
                            <input type="url" id="url" value={newJobUrl} onChange={e => setNewJobUrl(e.target.value)} required disabled={hasReachedLimit} className="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50" />
                        </div>
                        <div>
                            <label htmlFor="elements" className="block text-sm font-medium text-gray-300">Elements to Scrape (comma-separated)</label>
                            <input type="text" id="elements" value={newJobElements} onChange={e => setNewJobElements(e.target.value)} required placeholder="e.g., h1, p, .product-title" disabled={hasReachedLimit} className="mt-1 block w-full px-3 py-2 bg-gray-700 border border-gray-600 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50" />
                        </div>
                        {error && <p className="text-red-400 text-sm">{error}</p>}
                        <button type="submit" disabled={hasReachedLimit} className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 rounded-md font-medium disabled:bg-gray-500 disabled:cursor-not-allowed">Create Job</button>
                    </form>
                </section>

                {/* Jobs List */}
                 <section className="bg-gray-800 p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-semibold mb-4">Your Scraping Jobs</h2>
                     <div className="overflow-x-auto">
                         <table className="min-w-full divide-y divide-gray-700">
                             <thead className="bg-gray-700">
                                 <tr>
                                     <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">URL</th>
                                     <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Status</th>
                                     <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Created</th>
                                     <th className="px-6 py-3 text-right text-xs font-medium uppercase tracking-wider">Actions</th>
                                 </tr>
                             </thead>
                             <tbody className="bg-gray-800 divide-y divide-gray-700">
                                 {jobs.length > 0 ? jobs.map(job => (
                                     <tr key={job.id}>
                                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300 truncate max-w-xs">{job.url_to_scrape}</td>
                                         <td className="px-6 py-4 whitespace-nowrap text-sm">
                                             <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
                                                 job.status === 'completed' ? 'bg-green-800 text-green-200' :
                                                 job.status === 'pending' ? 'bg-yellow-800 text-yellow-200' :
                                                 job.status === 'failed' ? 'bg-red-800 text-red-200' : 'bg-blue-800 text-blue-200'
                                             }`}>
                                                 {job.status}
                                             </span>
                                         </td>
                                         <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-400">{new Date(job.created_at).toLocaleString()}</td>
                                         <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-4">
                                             {job.status === 'completed' && (
                                                 <>
                                                     <button onClick={() => handleDownloadJob(job.id, 'json')} className="text-blue-400 hover:text-blue-300">JSON</button>
                                                     <button onClick={() => handleDownloadJob(job.id, 'csv')} className="text-green-400 hover:text-green-300">CSV</button>
                                                     <button onClick={() => handleDownloadJob(job.id, 'xlsx')} className="text-purple-400 hover:text-purple-300">XLSX</button>
                                                 </>
                                             )}
                                             <button onClick={() => handleDeleteJob(job.id)} className="text-red-500 hover:text-red-400">Delete</button>
                                         </td>
                                     </tr>
                                 )) : (
                                     <tr>
                                         <td colSpan={4} className="px-6 py-4 text-center text-gray-500">No jobs created yet.</td>
                                     </tr>
                                 )}
                             </tbody>
                         </table>
                     </div>
                 </section>
            </div>
        </main>
    );
}

