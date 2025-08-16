'use client';

import { useState } from 'react';
import { Mail, Phone, Globe, Building, Briefcase, Users, Database, ExternalLink } from 'lucide-react';
import { cn } from '@/utils/cn';
import { SolidProfile} from '@/types/solid';
import { ContactCard } from './ContactCard';
import { StorageCard } from './StorageCard';

interface ProfileViewerProps {
  profile: SolidProfile;
}

export function ProfileViewer({ profile }: ProfileViewerProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'contacts' | 'storages'>('overview');

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Briefcase },
    { id: 'contacts', label: 'Contacts', icon: Users, count: profile.contacts?.length || 0 },
    { id: 'storages', label: 'Storages', icon: Database, count: profile.storages?.length || 0 },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Profile Header */}
      <div className="card">
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6">
          {/* Profile Image */}
          <div className="relative">
            {profile.image ? (
              <img
                src={profile.image}
                alt={profile.name || 'Profile'}
                className="w-24 h-24 md:w-32 md:h-32 rounded-full object-cover border-4 border-white shadow-lg"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.style.display = 'none';
                  target.nextElementSibling?.classList.remove('hidden');
                }}
              />
            ) : null}
            <div className={cn(
              "w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-primary-400 to-primary-600",
              "flex items-center justify-center text-white text-3xl md:text-4xl font-bold",
              profile.image ? "hidden" : ""
            )}>
              {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
            </div>
          </div>

          {/* Profile Info */}
          <div className="flex-1 space-y-3">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-solid-900">
                {profile.name || 'Unknown User'}
              </h1>
              {profile.title && (
                <p className="text-xl text-solid-600 mt-1">{profile.title}</p>
              )}
              {profile.organization && (
                <p className="text-lg text-solid-500 mt-1 flex items-center gap-2">
                  <Building className="w-5 h-5" />
                  {profile.organization}
                </p>
              )}
            </div>

            {profile.description && (
              <p className="text-solid-700 text-lg leading-relaxed max-w-3xl">
                {profile.description}
              </p>
            )}

            {/* Contact Info */}
            <div className="flex flex-wrap gap-4 pt-2">
              {profile.email && (
                <a
                  href={`mailto:${profile.email}`}
                  className="flex items-center gap-2 text-solid-600 hover:text-primary-600 transition-colors duration-200"
                >
                  <Mail className="w-5 h-5" />
                  <span className="text-sm">{profile.email}</span>
                </a>
              )}
              {profile.phone && (
                <a
                  href={`tel:${profile.phone}`}
                  className="flex items-center gap-2 text-solid-600 hover:text-primary-600 transition-colors duration-200"
                >
                  <Phone className="w-5 h-5" />
                  <span className="text-sm">{profile.phone}</span>
                </a>
              )}
              {profile.homepage && (
                <a
                  href={profile.homepage}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-solid-600 hover:text-primary-600 transition-colors duration-200"
                >
                  <Globe className="w-5 h-5" />
                  <span className="text-sm">Homepage</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white rounded-xl shadow-sm border border-solid-200">
        <div className="flex border-b border-solid-200">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-4 px-6 font-medium transition-all duration-200",
                  "hover:bg-solid-50 border-b-2",
                  isActive
                    ? "border-primary-500 text-primary-600 bg-primary-50"
                    : "border-transparent text-solid-600 hover:text-solid-900"
                )}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
                {tab.count && tab.count > 0 && (
                  <span className="ml-1 px-2 py-1 text-xs bg-solid-200 text-solid-700 rounded-full">
                    {tab.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* WebID Information */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-solid-900 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-primary-600" />
                    WebID
                  </h3>
                  <div className="bg-solid-50 rounded-lg p-4">
                    <code className="text-sm text-solid-700 break-all">
                      {profile.webId}
                    </code>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-solid-900">Quick Stats</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-primary-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-primary-600">
                        {profile.contacts?.length || 0}
                      </div>
                      <div className="text-sm text-primary-700">Contacts</div>
                    </div>
                    <div className="bg-solid-50 rounded-lg p-4 text-center">
                      <div className="text-2xl font-bold text-solid-600">
                        {profile.storages?.length || 0}
                      </div>
                      <div className="text-sm text-solid-700">Storages</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Additional Information */}
              {(profile.email || profile.phone || profile.homepage || profile.organization) && (
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-solid-900">Additional Information</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {profile.email && (
                      <div className="flex items-center gap-3 p-3 bg-solid-50 rounded-lg">
                        <Mail className="w-5 h-5 text-solid-500" />
                        <div>
                          <div className="text-sm font-medium text-solid-700">Email</div>
                          <div className="text-solid-900">{profile.email}</div>
                        </div>
                      </div>
                    )}
                    {profile.phone && (
                      <div className="flex items-center gap-3 p-3 bg-solid-50 rounded-lg">
                        <Phone className="w-5 h-5 text-solid-500" />
                        <div>
                          <div className="text-sm font-medium text-solid-700">Phone</div>
                          <div className="text-solid-900">{profile.phone}</div>
                        </div>
                      </div>
                    )}
                    {profile.homepage && (
                      <div className="flex items-center gap-3 p-3 bg-solid-50 rounded-lg">
                        <Globe className="w-5 h-5 text-solid-500" />
                        <div>
                          <div className="text-sm font-medium text-solid-700">Homepage</div>
                          <a
                            href={profile.homepage}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary-600 hover:text-primary-700 transition-colors duration-200"
                          >
                            Visit Website
                          </a>
                        </div>
                      </div>
                    )}
                    {profile.organization && (
                      <div className="flex items-center gap-3 p-3 bg-solid-50 rounded-lg">
                        <Building className="w-5 h-5 text-solid-500" />
                        <div>
                          <div className="text-sm font-medium text-solid-700">Organization</div>
                          <div className="text-solid-900">{profile.organization}</div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'contacts' && (
            <div className="space-y-4">
              {profile.contacts && profile.contacts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {profile.contacts.map((contact, index) => (
                    <ContactCard key={index} contact={contact} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Users className="w-16 h-16 text-solid-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-solid-600 mb-2">No Contacts Found</h3>
                  <p className="text-solid-500">This profile doesn&apos;t have any contacts listed.</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'storages' && (
            <div className="space-y-4">
              {profile.storages && profile.storages.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {profile.storages.map((storage, index) => (
                    <StorageCard key={index} storage={storage} />
                  ))}
                </div>
              ) : (
                <div className="text-center py-12">
                  <Database className="w-16 h-16 text-solid-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-solid-600 mb-2">No Storages Found</h3>
                  <p className="text-solid-500">This profile doesn&apos;t have any storages listed.</p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
