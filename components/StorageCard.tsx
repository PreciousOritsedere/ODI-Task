'use client';

import { Database, ExternalLink, FolderOpen } from 'lucide-react';
import { Storage } from '@/types/solid';

interface StorageCardProps {
  storage: Storage;
}

export function StorageCard({ storage }: StorageCardProps) {
  const getStorageIcon = (type?: string) => {
    if (!type) return Database;
    
    const typeLower = type.toLowerCase();
    if (typeLower.includes('folder') || typeLower.includes('directory')) {
      return FolderOpen;
    }
    return Database;
  };

  const Icon = getStorageIcon(storage.type);

  return (
    <div className="card hover:shadow-md transition-shadow duration-200 group">
      <div className="flex items-start gap-4">
        {/* Storage Icon */}
        <div className="flex-shrink-0">
          <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-solid-400 to-solid-600 flex items-center justify-center">
            <Icon className="w-8 h-8 text-white" />
          </div>
        </div>

        {/* Storage Info */}
        <div className="flex-1 min-w-0 space-y-3">
          <div>
            <h3 className="font-semibold text-solid-900 text-lg group-hover:text-primary-600 transition-colors duration-200">
              {storage.name}
            </h3>
            {storage.type && (
              <p className="text-sm text-solid-500 mt-1">
                Type: {storage.type}
              </p>
            )}
          </div>

          {/* Storage URL */}
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <Database className="w-4 h-4 text-solid-400 flex-shrink-0" />
              <span className="text-solid-600">Storage URL:</span>
            </div>
            <div className="bg-solid-50 rounded-lg p-3">
              <code className="text-xs text-solid-700 break-all">
                {storage.url}
              </code>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <a
              href={storage.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-primary-600 hover:text-primary-700 font-medium transition-colors duration-200"
            >
              <ExternalLink className="w-4 h-4" />
              Access Storage
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
