export interface SolidProfile {
  webId: string;
  name?: string;
  image?: string;
  email?: string;
  homepage?: string;
  phone?: string;
  organization?: string;
  title?: string;
  description?: string;
  contacts?: Contact[];
  storages?: Storage[];
  rawData?: any;
}

export interface Contact {
  name: string;
  webId?: string;
  email?: string;
  phone?: string;
  image?: string;
}

export interface Storage {
  name: string;
  url: string;
  type?: string;
}

export interface WebIDResponse {
  success: boolean;
  data?: SolidProfile;
  error?: string;
  contentType?: string;
}

export interface ParsedTriple {
  subject: string;
  predicate: string;
  object: string;
  objectType: 'uri' | 'literal';
}
