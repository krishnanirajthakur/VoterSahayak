import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { APIProvider, Map, Marker } from '@vis.gl/react-google-maps';
import ErrorBoundary from './ErrorBoundary';

type VoterStatus = 'Registered' | 'Not Registered' | 'Just Moved' | null;

/**
 * Core VoterAssistant component that provides an interactive chat-like interface
 * to guide voters based on their current status.
 */
const VoterAssistantContent: React.FC = () => {
  const [status, setStatus] = useState<VoterStatus>(null);
  const [showMap, setShowMap] = useState<boolean>(false);

  /**
   * Handles the selection of the voter's status.
   * @param selectedStatus - The status selected by the user.
   */
  const handleStatusSelection = (selectedStatus: VoterStatus) => {
    setStatus(selectedStatus);
    setShowMap(false); // Reset map view on new selection
  };

  /**
   * Generates a markdown timeline of steps based on the user's status.
   * @param userStatus - The current status of the voter.
   * @returns A markdown string outlining the required steps.
   */
  const getTimelineMarkdown = (userStatus: VoterStatus): string => {
    switch (userStatus) {
      case 'Registered':
        return `
### Next Steps for Registered Voters:
1. **Verify Your Details**: Check your name on the electoral roll.
2. **Find Polling Station**: Locate where you need to vote.
3. **Vote**: Bring your EPIC card or a valid ID on election day.
        `;
      case 'Not Registered':
        return `
### Next Steps for New Voters:
1. **Fill Form 6**: Apply online via the Voter Portal.
2. **Document Verification**: Upload proof of age and residence.
3. **BLO Visit**: A Booth Level Officer may visit for verification.
4. **Get EPIC**: Receive your Voter ID card via post.
        `;
      case 'Just Moved':
        return `
### Next Steps for Moved Voters:
1. **Fill Form 8**: Apply for shifting of residence within or outside constituency.
2. **Update Details**: Provide your new address proof.
3. **Verification**: Wait for BLO verification at your new address.
        `;
      default:
        return '';
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg mt-8" aria-labelledby="assistant-title">
      <h2 id="assistant-title" className="text-2xl font-bold mb-4 text-center text-blue-700">Voter Assistant</h2>
      
      {/* Step 1: Status Selection */}
      <div className="mb-6">
        <p className="text-lg mb-3 font-medium text-gray-800">What is your current voter status?</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <button 
            className={`flex-1 py-2 px-4 rounded-lg border transition-colors ${status === 'Registered' ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-gray-300'}`}
            onClick={() => handleStatusSelection('Registered')}
          >
            Registered
          </button>
          <button 
            className={`flex-1 py-2 px-4 rounded-lg border transition-colors ${status === 'Not Registered' ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-gray-300'}`}
            onClick={() => handleStatusSelection('Not Registered')}
          >
            Not Registered
          </button>
          <button 
            className={`flex-1 py-2 px-4 rounded-lg border transition-colors ${status === 'Just Moved' ? 'bg-blue-600 text-white border-blue-600' : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border-gray-300'}`}
            onClick={() => handleStatusSelection('Just Moved')}
          >
            Just Moved
          </button>
        </div>
      </div>

      {/* Step 2: Timeline Markdown */}
      {status && (
        <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-100" aria-live="polite">
          <div className="prose prose-blue max-w-none">
            <ReactMarkdown>
              {getTimelineMarkdown(status)}
            </ReactMarkdown>
          </div>
        </div>
      )}

      {/* Step 3: Nearby Polling Station */}
      {status === 'Registered' && (
        <div className="mt-6 border-t pt-6">
          <button 
            className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-4 rounded-lg transition-colors shadow"
            onClick={() => setShowMap(!showMap)}
            aria-expanded={showMap}
          >
            {showMap ? 'Hide Map' : 'Find Nearby Polling Station'}
          </button>

          {showMap && (
            <div className="mt-4 h-[300px] w-full rounded-lg overflow-hidden border border-gray-300 shadow-inner bg-gray-100 relative">
              <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || 'AIzaSyPlaceholder'}>
                <Map
                  defaultCenter={{ lat: 28.6139, lng: 77.2090 }} // Default to New Delhi
                  defaultZoom={14}
                  gestureHandling={'greedy'}
                  disableDefaultUI={true}
                >
                  {/* Example Marker for Polling Station */}
                  <Marker position={{ lat: 28.6139, lng: 77.2090 }} />
                </Map>
              </APIProvider>
              <div className="absolute top-2 left-2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded shadow text-sm font-medium z-10 pointer-events-none">
                Demo Map View
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const VoterAssistant: React.FC = () => (
  <ErrorBoundary>
    <VoterAssistantContent />
  </ErrorBoundary>
);

export default VoterAssistant;
