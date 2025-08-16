import { parseSolidProfile, validateWebId } from './solid-parser';
import { WebIDResponse, SolidProfile } from '@/types/solid';

export class SolidService {
  private static readonly DEFAULT_WEBID = 'https://timbl.solidcommunity.net/profile/card#me';
  private static readonly ACCEPT_HEADERS = [
    'text/turtle',
    'application/ld+json',
    'text/html',
    'application/rdf+xml'
  ].join(', ');

  static async fetchWebID(webId: string): Promise<WebIDResponse> {
    try {
      // Validate WebID format
      if (!validateWebId(webId)) {
        return {
          success: false,
          error: 'Invalid WebID format. Please provide a valid URL.',
        };
      }
      
      // direct fetch first with different Accept headers
      const acceptHeaders = [
        'text/turtle, application/turtle, text/n3, application/n3',
        'text/turtle',
        'application/ld+json',
        'text/html'
      ];
      
      for (const acceptHeader of acceptHeaders) {
        try {
          const response = await fetch(webId, {
            method: 'GET',
            headers: {
              'Accept': acceptHeader,
              'User-Agent': 'Solid Profile Viewer/1.0',
            },
            cache: 'no-cache',
          });

          if (response.ok) {
            const contentType = response.headers.get('content-type') || '';
            const content = await response.text();

            // If we get Turtle or JSON-LD, parse it
            if (contentType.includes('text/turtle') || contentType.includes('application/ld+json') || 
                contentType.includes('text/n3') || contentType.includes('application/n3')) {
              const profile = await parseSolidProfile(webId, content, contentType);
              return {
                success: true,
                data: profile,
                contentType,
              };
            }
            
            // If we get HTML, extract RDFa or microdata
            if (contentType.includes('text/html')) {
              const profile = await this.extractFromHTML(webId, content);
              if (profile && profile.name && profile.name !== 'SolidOS Web App') {
                return {
                  success: true,
                  data: profile,
                  contentType,
                };
              }
            }
          }
        } catch (headerError) {
          continue;
        }
      }

      // If direct fetch failed, try CORS proxies as fallbacks
      const corsProxies = [
        'https://api.allorigins.win/raw?url=',
        'https://cors.bridged.cc/',
        'https://thingproxy.freeboard.io/fetch/',
        'https://cors-anywhere.herokuapp.com/'
      ];

      let lastError = '';
      
      for (const proxy of corsProxies) {
        try {
          const proxyUrl = proxy + webId;
          
          const response = await fetch(proxyUrl, {
            method: 'GET',
            headers: {
              'Accept': this.ACCEPT_HEADERS,
              'User-Agent': 'Solid Profile Viewer/1.0',
            },
            cache: 'no-cache',
          });

          if (response.ok) {
            const contentType = response.headers.get('content-type') || '';
            const content = await response.text();

            // Parse the content based on content type
            if (contentType.includes('text/turtle') || contentType.includes('application/ld+json')) {
              const profile = await parseSolidProfile(webId, content, contentType);
              return {
                success: true,
                data: profile,
                contentType,
              };
            } else if (contentType.includes('text/html')) {
              // Try to extract RDFa or microdata from HTML
              const profile = await this.extractFromHTML(webId, content);
              if (profile) {
                return {
                  success: true,
                  data: profile,
                  contentType,
                };
              }
            }

            // If we get here, content type is not supported
            lastError = `Unsupported content type: ${contentType}`;
            continue;
          } else {
            lastError = `Proxy ${proxy} failed: ${response.status} ${response.statusText}`;
            continue;
          }
        } catch (error) {
          lastError = `Proxy ${proxy} error: ${error instanceof Error ? error.message : 'Unknown error'}`;
          continue;
        }
      }

      return {
        success: false,
        error: `All fetch methods failed. Last error: ${lastError}.`,
      };

    } catch (error) {
      console.error('Error fetching WebID:', error);
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error occurred',
      };
    }
  }

  private static async extractFromHTML(webId: string, html: string): Promise<SolidProfile | null> {
    try {
      // Look for JSON-LD scripts in HTML
      const jsonLdMatch = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/i);
      if (jsonLdMatch) {
        const jsonLdContent = jsonLdMatch[1];
        return await parseSolidProfile(webId, jsonLdContent, 'application/ld+json');
      }

      // Look for RDFa or microdata (basic extraction)
      const profile: SolidProfile = { webId, contacts: [], storages: [] };
      
      // Extract name from various HTML patterns
      const nameMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i) ||
                       html.match(/<h1[^>]*>([^<]+)<\/h1>/i) ||
                       html.match(/<meta[^>]*name="author"[^>]*content="([^"]+)"/i);
      
      if (nameMatch) {
        profile.name = nameMatch[1].trim();
      }

      // Extract image
      const imageMatch = html.match(/<img[^>]*src="([^"]+)"[^>]*alt="[^"]*profile[^"]*"/i) ||
                        html.match(/<img[^>]*alt="[^"]*profile[^"]*"[^>]*src="([^"]+)"/i);
      
      if (imageMatch) {
        profile.image = imageMatch[1];
      }

      // Extract email
      const emailMatch = html.match(/mailto:([^"'\s]+)/i);
      if (emailMatch) {
        profile.email = emailMatch[1];
      }

      // Extract homepage
      const homepageMatch = html.match(/<a[^>]*href="([^"]+)"[^>]*>homepage<\/a>/i);
      if (homepageMatch) {
        profile.homepage = homepageMatch[1];
      }

      return profile.name ? profile : null;
    } catch (error) {
      console.error('Error extracting from HTML:', error);
      return null;
    }
  }

  static getDefaultWebID(): string {
    return this.DEFAULT_WEBID;
  }

  static isDefaultWebID(webId: string): boolean {
    return webId === this.DEFAULT_WEBID;
  }

  static formatWebID(webId: string): string {
    try {
      const url = new URL(webId);
      return url.hostname + url.pathname;
    } catch {
      return webId;
    }
  }
}
