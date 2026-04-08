import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Send, Loader2 } from 'lucide-react';
import axios from 'axios';

export default function CreateEvent() {
  const [description, setDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!description.trim()) return;

    setIsLoading(true);
    setError(null);

    try {
      const response = await axios.post('http://localhost:5000/api/generate-plan', {
        description: description
      });
      // Navigate to dashboard and pass the generated data
      navigate('/dashboard', { state: { planData: response.data } });
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.error || 'Failed to generate plan. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-12 px-4">
      <div className="glass-card mt-10">
        <h2 className="text-3xl font-bold mb-2 text-gray-800">Describe Your Event</h2>
        <p className="text-gray-600 mb-8">
          Provide as much detail as you can. Include the event type, audience size, location, budget, and duration.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <textarea
              className="w-full h-40 bg-white/50 border border-white/60 focus:border-brand-lightPurple focus:ring-4 focus:ring-brand-lightPurple/20 rounded-2xl p-6 text-lg resize-none shadow-inner transition-all outline-none backdrop-blur-sm"
              placeholder='e.g., "College symposium for 500 students, budget 200000 INR, 2 days in Chennai"'
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              disabled={isLoading}
            />
          </div>

          {error && (
            <div className="bg-red-100 border border-red-200 text-red-600 px-4 py-3 rounded-xl flex items-center">
              <span>{error}</span>
            </div>
          )}

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={isLoading || !description.trim()}
              className={`gradient-btn py-3 px-8 text-lg flex items-center space-x-2 ${
                isLoading || !description.trim() ? 'opacity-50 cursor-not-allowed' : ''
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="animate-spin h-5 w-5" />
                  <span>Generating Plan...</span>
                </>
              ) : (
                <>
                  <span>Generate Magic</span>
                  <Send className="h-5 w-5" />
                </>
              )}
            </button>
          </div>
        </form>
      </div>

      <div className="mt-12 text-center text-sm text-gray-500">
        <p>AI will process your request and generate a structured JSON plan, which will be visualized on the next page.</p>
      </div>
    </div>
  );
}
