import { useState, useEffect } from 'react';
import UrlShortenerForm from './components/UrlShortenerForm';
import LinksList from './components/LinksList';
import { linkAPI } from './services/api';

function App() {
  const [links, setLinks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch all links on component mount
  useEffect(() => {
    fetchLinks();
  }, []);

  const fetchLinks = async () => {
    try {
      setLoading(true);
      const data = await linkAPI.getAllLinks();
      setLinks(data.results);
      setError('');
    } catch (err) {
      setError('Failed to load links. Please refresh the page.');
      console.error('Error fetching links:', err);
    } finally {
      setLoading(false);
    }
  };

  // Handle new link creation
  const handleLinkCreated = (newLink) => {
    setLinks([newLink, ...links]);
  };

  // Handle link deletion
  const handleLinkDeleted = (linkId) => {
    setLinks(links.filter(link => link.id !== linkId));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-4xl font-bold text-gray-900">
            🔗 URL Shortener
          </h1>
          <p className="text-gray-600 mt-2">
            Create short, shareable links with analytics
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-8">
          {/* URL Shortener Form */}
          <UrlShortenerForm onLinkCreated={handleLinkCreated} />

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4">
              <p className="text-red-700">{error}</p>
            </div>
          )}

          {/* Loading State */}
          {loading ? (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <p className="text-gray-500">Loading links...</p>
            </div>
          ) : (
            /* Links List */
            <LinksList 
              links={links} 
              onLinkDeleted={handleLinkDeleted}
            />
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-16 py-8 text-center text-gray-600">
        <p>Built with Django + React + PostgreSQL</p>
      </footer>
    </div>
  );
}

export default App;