'use client';

import { useState } from 'react';
import { Search, Globe, User } from 'lucide-react';
import { cn } from '@/utils/cn';
import { SolidService } from '@/utils/solid-service';

interface HeaderProps {
  currentWebId: string;
  onWebIdChange: (webId: string) => void;
  isLoading: boolean;
}

export function Header({ currentWebId, onWebIdChange, isLoading }: HeaderProps) {
  const [inputValue, setInputValue] = useState(currentWebId);
  const [isValidating, setIsValidating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim() && inputValue !== currentWebId) {
      setIsValidating(true);
      await onWebIdChange(inputValue.trim());
      setIsValidating(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit(e as any);
    }
  };

  const isDefaultWebId = SolidService.isDefaultWebID(currentWebId);

  return (
    <header className="bg-white shadow-sm border-b border-solid-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 max-w-6xl">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo and Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
              <Globe className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-solid-900">Solid Profile Viewer</h1>
              <p className="text-sm text-solid-600">Explore Solid WebIDs</p>
            </div>
          </div>

          {/* WebID Input Form */}
          <form onSubmit={handleSubmit} className="flex-1 max-w-2xl mx-auto w-full">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <User className="h-5 w-5 text-solid-400" />
              </div>
              <input
                type="url"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Enter WebID (e.g., https://timbl.solidcommunity.net/profile/card#me)"
                className={cn(
                  "w-full pl-10 pr-4 py-3 border border-solid-300 rounded-xl",
                  "focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent",
                  "transition-all duration-200 text-solid-900 placeholder-solid-400",
                  "bg-solid-50 hover:bg-white focus:bg-white"
                )}
                disabled={isLoading || isValidating}
              />
              <button
                type="submit"
                disabled={isLoading || isValidating || !inputValue.trim() || inputValue === currentWebId}
                className={cn(
                  "absolute inset-y-0 right-0 px-4 flex items-center",
                  "bg-primary-600 hover:bg-primary-700 disabled:bg-solid-300",
                  "text-white font-medium rounded-r-xl transition-colors duration-200",
                  "disabled:cursor-not-allowed disabled:opacity-50"
                )}
              >
                {isValidating ? (
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : (
                  <Search className="w-5 h-5" />
                )}
              </button>
            </div>
          </form>

          {/* Status Indicator */}
          <div className="flex items-center gap-2 text-sm">
            <div className={cn(
              "w-2 h-2 rounded-full",
              isDefaultWebId ? "bg-green-500" : "bg-blue-500"
            )} />
            <span className="text-solid-600">
              {isDefaultWebId ? 'Default Profile' : 'Custom Profile'}
            </span>
          </div>
        </div>

        {/* Current WebID Display */}
        {currentWebId && (
          <div className="mt-3 pt-3 border-t border-solid-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-sm text-solid-600">
                <Globe className="w-4 h-4" />
                <span className="font-mono break-all">
                  {SolidService.formatWebID(currentWebId)}
                </span>
              </div>
              {!isDefaultWebId && (
                <button
                  onClick={() => onWebIdChange(SolidService.getDefaultWebID())}
                  className="text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200"
                >
                  Reset to Default
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
