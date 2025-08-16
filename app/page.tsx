'use client';

import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { ProfileViewer } from '@/components/ProfileViewer';
import { Header } from '@/components/Header';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import { ErrorMessage } from '@/components/ErrorMessage';
import { SolidService } from '@/utils/solid-service';
import { WebIDResponse } from '@/types/solid';

export default function HomePage() {
  const searchParams = useSearchParams();
  const [webIdResponse, setWebIdResponse] = useState<WebIDResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [currentWebId, setCurrentWebId] = useState<string>('');

  useEffect(() => {
    const fetchProfile = async () => {
      setIsLoading(true);
      const webId = searchParams.get('webid') || SolidService.getDefaultWebID();
      setCurrentWebId(webId);

      try {
        // Add timeout to prevent infinite loading
        const timeoutPromise = new Promise((_, reject) => {
          setTimeout(() => reject(new Error('Request timeout after 15 seconds')), 15000);
        });
        
        const fetchPromise = SolidService.fetchWebID(webId);
        const response = await Promise.race([fetchPromise, timeoutPromise]) as WebIDResponse;
        
        setWebIdResponse(response);
        
        // Update URL if no webid parameter is present
        if (!searchParams.get('webid')) {
          const url = new URL(window.location.href);
          url.searchParams.set('webid', webId);
          window.history.replaceState({}, '', url.toString());
        }
      } catch (error) {
        console.error('Error fetching profile:', error);
        setWebIdResponse({
          success: false,
          error: error instanceof Error ? error.message : 'Failed to fetch profile data',
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, [searchParams]);

  const handleWebIdChange = async (newWebId: string) => {
    setIsLoading(true);
    setCurrentWebId(newWebId);
    
    try {
      const response = await SolidService.fetchWebID(newWebId);
      setWebIdResponse(response);
      
      // Update URL without page reload
      const url = new URL(window.location.href);
      url.searchParams.set('webid', newWebId);
      window.history.pushState({}, '', url.toString());
    } catch (error) {
      setWebIdResponse({
        success: false,
        error: 'Failed to fetch profile data',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header 
        currentWebId={currentWebId}
        onWebIdChange={handleWebIdChange}
        isLoading={isLoading}
      />
      
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {webIdResponse?.success && webIdResponse.data ? (
          <ProfileViewer profile={webIdResponse.data} />
        ) : (
          <ErrorMessage 
            error={webIdResponse?.error || 'Unknown error occurred'}
            webId={currentWebId}
          />
        )}
      </main>
    </div>
  );
}
