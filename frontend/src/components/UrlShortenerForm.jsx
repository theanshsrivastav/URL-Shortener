import { useState } from 'react';
import { linkAPI } from '../services/api';

function UrlShortenerForm({ onLinkCreated }) {
    const [longUrl, setLongUrl] = useState('');
    const [customAlias, setCustomAlias] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess(null);
        setLoading(true);

        try {
        const newLink = await linkAPI.createLink(longUrl, customAlias);
        setSuccess(newLink);
        setLongUrl('');
        setCustomAlias('');
        
        // Notify parent component
        if (onLinkCreated) {
            onLinkCreated(newLink);
        }
        } catch (err) {
        const errorMsg = err.response?.data?.custom_alias?.[0] 
            || err.response?.data?.long_url?.[0]
            || 'Failed to create short link. Please try again.';
        setError(errorMsg);
        } finally {
        setLoading(false);
        }
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    };

    return (
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Shorten Your URL</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
            {/* Long URL Input */}
            <div>
            <label htmlFor="longUrl" className="block text-sm font-medium text-gray-700 mb-2">
                Enter Long URL
            </label>
            <input
                type="url"
                id="longUrl"
                value={longUrl}
                onChange={(e) => setLongUrl(e.target.value)}
                placeholder="https://example.com/very/long/url"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            </div>

            {/* Custom Alias Input */}
            <div>
            <label htmlFor="customAlias" className="block text-sm font-medium text-gray-700 mb-2">
                Custom Alias (Optional)
            </label>
            <input
                type="text"
                id="customAlias"
                value={customAlias}
                onChange={(e) => setCustomAlias(e.target.value)}
                placeholder="my-custom-link"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <p className="text-xs text-gray-500 mt-1">
                3-20 characters, letters, numbers, and hyphens only
            </p>
            </div>

            {/* Submit Button */}
            <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
            {loading ? 'Creating...' : 'Shorten URL'}
            </button>
        </form>

        {/* Error Message */}
        {error && (
            <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700 text-sm">{error}</p>
            </div>
        )}

        {/* Success Message */}
        {success && (
            <div className="mt-6 p-6 bg-green-50 border border-green-200 rounded-lg">
            <h3 className="text-lg font-semibold text-green-800 mb-3">
                Success! Your short URL is ready
            </h3>
            <div className="flex items-center gap-2">
                <input
                type="text"
                value={success.short_url}
                readOnly
                className="flex-1 px-4 py-2 bg-white border border-green-300 rounded-lg"
                />
                <button
                onClick={() => copyToClipboard(success.short_url)}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg transition"
                >
                Copy
                </button>
            </div>
            </div>
        )}
        </div>
    );
}

export default UrlShortenerForm;