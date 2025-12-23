import { useState } from 'react';
import { linkAPI } from '../services/api';
import ClicksChart from './ClicksChart';

function LinksList({ links, onLinkDeleted }) {
    const [expandedLink, setExpandedLink] = useState(null);
    const [deletingId, setDeletingId] = useState(null);

    const handleDelete = async (shortCode, linkId) => {
        if (!window.confirm('Are you sure you want to delete this link?')) {
        return;
        }

        setDeletingId(linkId);
        try {
        await linkAPI.deleteLink(shortCode);
        if (onLinkDeleted) {
            onLinkDeleted(linkId);
        }
        } catch (error) {
        alert('Failed to delete link. Please try again.');
        } finally {
        setDeletingId(null);
        }
    };

    const toggleExpand = (linkId) => {
        setExpandedLink(expandedLink === linkId ? null : linkId);
    };

    const copyToClipboard = (text) => {
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    };

    if (links.length === 0) {
        return (
        <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <p className="text-gray-500">No links yet. Create your first shortened URL above!</p>
        </div>
        );
    }

    return (
        <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Shortened Links</h2>
        
        <div className="space-y-4">
            {links.map((link) => (
            <div
                key={link.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition"
            >
                {/* Link Header */}
                <div className="flex items-start justify-between">
                <div className="flex-1 min-w-0">
                    {/* Short URL */}
                    <div className="flex items-center gap-2 mb-2">
                    <a
                        href={link.short_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-600 hover:text-blue-800 font-medium truncate"
                    >
                        {link.short_url}
                    </a>
                    <button
                        onClick={() => copyToClipboard(link.short_url)}
                        className="text-gray-500 hover:text-gray-700"
                        title="Copy to clipboard"
                    >
                        📋
                    </button>
                    {link.custom_alias && (
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded">
                        Custom
                        </span>
                    )}
                    </div>

                    {/* Original URL */}
                    <p className="text-sm text-gray-600 truncate" title={link.long_url}>
                    → {link.long_url}
                    </p>

                    {/* Stats */}
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <span>👁️ {link.clicks} clicks</span>
                    <span>📅 {new Date(link.created_at).toLocaleDateString()}</span>
                    </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 ml-4">
                    <button
                    onClick={() => toggleExpand(link.id)}
                    className="px-3 py-1 text-sm bg-gray-100 hover:bg-gray-200 rounded transition"
                    >
                    {expandedLink === link.id ? 'Hide' : 'Analytics'}
                    </button>
                    <button
                    onClick={() => handleDelete(link.short_code, link.id)}
                    disabled={deletingId === link.id}
                    className="px-3 py-1 text-sm bg-red-100 hover:bg-red-200 text-red-700 rounded transition disabled:opacity-50"
                    >
                    {deletingId === link.id ? 'Deleting...' : 'Delete'}
                    </button>
                </div>
                </div>

                {/* Expanded Analytics */}
                {expandedLink === link.id && (
                <div className="mt-4 pt-4 border-t border-gray-200">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                    Click Analytics
                    </h4>
                    {link.daily_clicks && link.daily_clicks.length > 0 ? (
                    <ClicksChart data={link.daily_clicks} />
                    ) : (
                    <p className="text-sm text-gray-500">No click data yet</p>
                    )}
                </div>
                )}
            </div>
            ))}
        </div>
        </div>
    );
}

export default LinksList;