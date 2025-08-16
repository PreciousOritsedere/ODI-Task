'use client';

import { Mail, Phone, User, ExternalLink } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Contact } from '@/types/solid';

interface ContactCardProps {
  contact: Contact;
}

export function ContactCard({ contact }: ContactCardProps) {
  return (
    <div className="card hover:shadow-md transition-shadow duration-200 group">
      <div className="flex items-start gap-4">
        {/* Contact Avatar */}
        <div className="flex-shrink-0">
          {contact.image ? (
            <img
              src={contact.image}
              alt={contact.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-solid-200"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
                target.nextElementSibling?.classList.remove('hidden');
              }}
            />
          ) : null}
          <div className={cn(
            "w-16 h-16 rounded-full bg-gradient-to-br from-solid-400 to-solid-600",
            "flex items-center justify-center text-white text-xl font-bold",
            contact.image ? "hidden" : ""
          )}>
            {contact.name.charAt(0).toUpperCase()}
          </div>
        </div>

        {/* Contact Info */}
        <div className="flex-1 min-w-0 space-y-2">
          <div>
            <h3 className="font-semibold text-solid-900 text-lg group-hover:text-primary-600 transition-colors duration-200">
              {contact.name}
            </h3>
          </div>

          {/* Contact Details */}
          <div className="space-y-2">
            {contact.webId && (
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4 text-solid-400 flex-shrink-0" />
                <a
                  href={contact.webId}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:text-primary-700 transition-colors duration-200 truncate"
                >
                  View Profile
                </a>
                <ExternalLink className="w-3 h-3 text-solid-400" />
              </div>
            )}

            {contact.email && (
              <div className="flex items-center gap-2 text-sm">
                <Mail className="w-4 h-4 text-solid-400 flex-shrink-0" />
                <a
                  href={`mailto:${contact.email}`}
                  className="text-solid-600 hover:text-primary-600 transition-colors duration-200 truncate"
                >
                  {contact.email}
                </a>
              </div>
            )}

            {contact.phone && (
              <div className="flex items-center gap-2 text-sm">
                <Phone className="w-4 h-4 text-solid-400 flex-shrink-0" />
                <a
                  href={`tel:${contact.phone}`}
                  className="text-solid-600 hover:text-primary-600 transition-colors duration-200"
                >
                  {contact.phone}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
