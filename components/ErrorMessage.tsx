'use client';

import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { SolidService } from '@/utils/solid-service';

interface ErrorMessageProps {
  error: string;
  webId: string;
}

export function ErrorMessage({ error, webId }: ErrorMessageProps) {
  const handleRetry = () => {
    window.location.reload();
  };

  const handleGoToDefault = () => {
    const defaultWebId = SolidService.getDefaultWebID();
    const url = new URL(window.location.href);
    url.searchParams.set('webid', defaultWebId);
    window.location.href = url.toString();
  };

  const isDefaultWebId = SolidService.isDefaultWebID(webId);

  return (
    <div className="max-w-2xl mx-auto">
      <div className="card border-red-200 bg-red-50">
        <div className="flex items-start gap-4">
          {/* Error Icon */}
          <div className="flex-shrink-0">
            <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
              <AlertTriangle className="w-6 h-6 text-red-600" />
            </div>
          </div>

          {/* Error Content */}
          <div className="flex-1 space-y-4">
            <div>
              <h2 className="text-xl font-semibold text-red-900 mb-2">
                Failed to Load Profile
              </h2>
              <p className="text-red-700 mb-3">
                {error}
              </p>
              <div className="bg-red-100 rounded-lg p-3">
                <code className="text-sm text-red-800 break-all">
                  {webId}
                </code>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={handleRetry}
                className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors duration-200"
              >
                <RefreshCw className="w-4 h-4" />
                Try Again
              </button>
              
              {!isDefaultWebId && (
                <button
                  onClick={handleGoToDefault}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-solid-600 hover:bg-solid-700 text-white font-medium rounded-lg transition-colors duration-200"
                >
                  <Home className="w-4 h-4" />
                  Go to Default Profile
                </button>
              )}
            </div>

            {/* Help Text */}
            <div className="pt-4 border-t border-red-200">
              <p className="text-sm text-red-600">
                <strong>Common issues:</strong>
              </p>
              <ul className="text-sm text-red-600 mt-2 space-y-1 list-disc list-inside">
                <li>Check if the WebID URL is correct and accessible</li>
                <li>Ensure the WebID returns text/turtle or application/ld+json content</li>
                <li>Verify the WebID is publicly accessible (no authentication required)</li>
                <li>Try refreshing the page or using a different WebID</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
