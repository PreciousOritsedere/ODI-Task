import { Parser, Store, NamedNode, Literal } from 'n3';
import { SolidProfile, Contact, Storage, ParsedTriple } from '@/types/solid';

const SOLID_VOCAB = {
  FOAF: 'http://xmlns.com/foaf/0.1/',
  VCARD: 'http://www.w3.org/2006/vcard/ns#',
  SOLID: 'http://www.w3.org/ns/solid/terms#',
  RDFS: 'http://www.w3.org/2000/01/rdf-schema#',
  SCHEMA: 'http://schema.org/',
};

export async function parseSolidProfile(webId: string, content: string, contentType: string): Promise<SolidProfile> {
  try {
    const store = new Store();
    
    if (contentType.includes('text/turtle')) {
      const parser = new Parser();
      const quads = parser.parse(content);
      store.addQuads(quads);
    } else if (contentType.includes('application/ld+json')) {
      const jsonData = JSON.parse(content);
      if (Array.isArray(jsonData)) {
        jsonData.forEach(item => {
          if (item['@graph']) {
            item['@graph'].forEach((graphItem: any) => {
              addJsonLdToStore(store, graphItem);
            });
          } else {
            addJsonLdToStore(store, item);
          }
        });
      } else {
        addJsonLdToStore(store, jsonData);
      }
    }

    return extractProfileFromStore(store, webId);
  } catch (error) {
    console.error('Error parsing Solid profile:', error);
    throw new Error('Failed to parse Solid profile data');
  }
}

function addJsonLdToStore(store: Store, item: any) {
  if (item['@id'] && item['@type']) {
    const subject = new NamedNode(item['@id']);
    Object.entries(item).forEach(([key, value]) => {
      if (key.startsWith('@')) return;
      
      if (typeof value === 'string') {
        store.addQuad(subject, new NamedNode(key), new Literal(value));
      } else if (Array.isArray(value)) {
        value.forEach(v => {
          if (typeof v === 'string') {
            store.addQuad(subject, new NamedNode(key), new Literal(v));
          } else if (v['@id']) {
            store.addQuad(subject, new NamedNode(key), new NamedNode(v['@id']));
          }
        });
      } else if (value && typeof value === 'object' && (value as any)['@id']) {
        store.addQuad(subject, new NamedNode(key), new NamedNode((value as any)['@id']));
      }
    });
  }
}

function extractProfileFromStore(store: Store, webId: string): SolidProfile {
  const profile: SolidProfile = { webId, contacts: [], storages: [] };
  
  // The WebID might be referenced as both the full URL and as #me in the RDF
  const baseUrl = webId.split('#')[0];
  const subjectVariants = [
    new NamedNode(webId),
    new NamedNode(baseUrl + '#me'),
    new NamedNode('#me')
  ];
  
  // find the main subject by looking for common profile properties
  let mainSubject: NamedNode | null = null;
  
  for (const subject of subjectVariants) {
    const nameQuads = store.getQuads(subject, new NamedNode(SOLID_VOCAB.FOAF + 'name'), null, null);
    if (nameQuads.length > 0) {
      mainSubject = subject;
      break;
    }
  }
  
  // If we still don't have a main subject, try to find it by looking for Person types
  if (!mainSubject) {
    const personQuads = store.getQuads(null, new NamedNode('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), new NamedNode('http://xmlns.com/foaf/0.1/Person'), null);
    if (personQuads.length > 0 && personQuads[0].subject.termType === 'NamedNode') {
      mainSubject = personQuads[0].subject as NamedNode;
    }
  }
  
  if (!mainSubject) {
    mainSubject = new NamedNode(webId);
  }

  // Extract basic profile information
  const name = getLiteralValue(store, mainSubject, SOLID_VOCAB.FOAF + 'name');
  if (name) profile.name = name;

  const image = getUriValue(store, mainSubject, SOLID_VOCAB.FOAF + 'img');
  if (image) profile.image = image;

  const email = getUriValue(store, mainSubject, SOLID_VOCAB.FOAF + 'mbox');
  if (email) profile.email = email.replace('mailto:', '');

  const homepage = getUriValue(store, mainSubject, SOLID_VOCAB.FOAF + 'homepage');
  if (homepage) profile.homepage = homepage;

  const phone = getUriValue(store, mainSubject, SOLID_VOCAB.VCARD + 'hasTelephone');
  if (phone) profile.phone = phone.replace('tel:', '');

  const organization = getLiteralValue(store, mainSubject, SOLID_VOCAB.FOAF + 'organization');
  if (organization) profile.organization = organization;

  const title = getLiteralValue(store, mainSubject, SOLID_VOCAB.SCHEMA + 'jobTitle');
  if (title) profile.title = title;

  const description = getLiteralValue(store, mainSubject, SOLID_VOCAB.FOAF + 'description');
  if (description) profile.description = description;

 
  const vcardName = getLiteralValue(store, mainSubject, SOLID_VOCAB.VCARD + 'fn');
  if (vcardName && !profile.name) {
    profile.name = vcardName;
  }

  const vcardPhoto = getUriValue(store, mainSubject, SOLID_VOCAB.VCARD + 'hasPhoto');
  if (vcardPhoto && !profile.image) {
    profile.image = vcardPhoto;
  }

  const vcardEmail = getUriValue(store, mainSubject, SOLID_VOCAB.VCARD + 'hasEmail');
  if (vcardEmail && !profile.email) {
    // The email might be a reference to another node, try to resolve it
    if (vcardEmail.startsWith('#')) {
     
      const emailNode1 = new NamedNode(baseUrl + vcardEmail);
      const emailNode2 = new NamedNode(vcardEmail);
      
      //Try (baseUrl + reference)
      let emailValue = getUriValue(store, emailNode1, SOLID_VOCAB.VCARD + 'value') ||
                      getLiteralValue(store, emailNode1, SOLID_VOCAB.VCARD + 'value');
      
      // If the above didn't work, try the second approach (reference as-is)
      if (!emailValue) {
        emailValue = getUriValue(store, emailNode2, SOLID_VOCAB.VCARD + 'value') ||
                    getLiteralValue(store, emailNode2, SOLID_VOCAB.VCARD + 'value');
      }
      
      if (emailValue) {
        profile.email = emailValue.replace('mailto:', '');
      } else {
        profile.email = vcardEmail;
      }
    } else {
      profile.email = vcardEmail.replace('mailto:', '');
    }
  }

  const vcardOrg = getLiteralValue(store, mainSubject, SOLID_VOCAB.VCARD + 'organization-name');
  if (vcardOrg && !profile.organization) {
    profile.organization = vcardOrg;
  }

  const vcardRole = getLiteralValue(store, mainSubject, SOLID_VOCAB.VCARD + 'role');
  if (vcardRole && !profile.title) {
    profile.title = vcardRole;
  }

  // Extract contacts
  const contactSubjects = store.getQuads(mainSubject, new NamedNode(SOLID_VOCAB.FOAF + 'knows'), null, null);
  contactSubjects.forEach(quad => {
    if (quad.object instanceof NamedNode) {
      const contact = extractContact(store, quad.object);
      if (contact) {
        profile.contacts!.push(contact);
      }
    }
  });

  // extract contacts from vCard
  const vcardKnows = store.getQuads(mainSubject, new NamedNode(SOLID_VOCAB.VCARD + 'knows'), null, null);
  vcardKnows.forEach(quad => {
    if (quad.object instanceof NamedNode) {
      const contact = extractContact(store, quad.object);
      if (contact && !profile.contacts!.some(c => c.name === contact.name)) {
        profile.contacts!.push(contact);
      }
    }
  });

  // If we still don't have contacts, try to extract basic contact info from the knows relationship
  if (profile.contacts!.length === 0) {
    const knowsQuads = store.getQuads(mainSubject, new NamedNode(SOLID_VOCAB.FOAF + 'knows'), null, null);
    knowsQuads.forEach(quad => {
      if (quad.object instanceof NamedNode) {
        
        const contactName = getLiteralValue(store, quad.object, SOLID_VOCAB.FOAF + 'name') ||
                           getLiteralValue(store, quad.object, SOLID_VOCAB.VCARD + 'fn') ||
                           quad.object.value.split('/').pop()?.replace('#me', '').replace('card', 'Profile') || 'Unknown Contact';
        
        const contact: Contact = {
          name: contactName,
          webId: quad.object.value
        };
        
        // Try to get more contact details
        const contactEmail = getUriValue(store, quad.object, SOLID_VOCAB.FOAF + 'mbox') ||
                           getUriValue(store, quad.object, SOLID_VOCAB.VCARD + 'hasEmail');
        if (contactEmail) contact.email = contactEmail.replace('mailto:', '');
        
        const contactImage = getUriValue(store, quad.object, SOLID_VOCAB.FOAF + 'img') ||
                           getUriValue(store, quad.object, SOLID_VOCAB.VCARD + 'hasPhoto');
        if (contactImage) contact.image = contactImage;
        
        profile.contacts!.push(contact);
      }
    });
  }

  // Extract storages
  const storageSubjects = store.getQuads(mainSubject, new NamedNode(SOLID_VOCAB.SOLID + 'storage'), null, null);
  storageSubjects.forEach(quad => {
    if (quad.object instanceof NamedNode) {
      const storage = extractStorage(store, quad.object);
      if (storage) {
        profile.storages!.push(storage);
      }
    }
  });

  // extract storages from space:storage relationships
  const spaceStorage = store.getQuads(mainSubject, new NamedNode('http://www.w3.org/ns/pim/space#storage'), null, null);
  spaceStorage.forEach(quad => {
    if (quad.object instanceof NamedNode) {
      const storage = extractStorage(store, quad.object);
      if (storage && !profile.storages!.some(s => s.url === storage.url)) {
        profile.storages!.push(storage);
      }
    }
  });
  
  return profile;
}

function extractContact(store: Store, subject: NamedNode): Contact | null {
  const name = getLiteralValue(store, subject, SOLID_VOCAB.FOAF + 'name');
  if (!name) return null;

  const contact: Contact = { name };
  
  const webId = getUriValue(store, subject, SOLID_VOCAB.FOAF + 'homepage');
  if (webId) contact.webId = webId;

  const email = getUriValue(store, subject, SOLID_VOCAB.FOAF + 'mbox');
  if (email) contact.email = email.replace('mailto:', '');

  const phone = getUriValue(store, subject, SOLID_VOCAB.VCARD + 'hasTelephone');
  if (phone) contact.phone = phone.replace('tel:', '');

  const image = getUriValue(store, subject, SOLID_VOCAB.FOAF + 'img');
  if (image) contact.image = image;

  return contact;
}

function extractStorage(store: Store, subject: NamedNode): Storage | null {
  const name = getLiteralValue(store, subject, SOLID_VOCAB.RDFS + 'label') || 'Storage';
  const url = subject.value;

  const storage: Storage = { name, url };
  
  const type = getLiteralValue(store, subject, SOLID_VOCAB.RDFS + 'type');
  if (type) storage.type = type;

  return storage;
}

function getLiteralValue(store: Store, subject: NamedNode, predicate: string): string | null {
  const quads = store.getQuads(subject, new NamedNode(predicate), null, null);
  return quads.length > 0 && quads[0].object instanceof Literal ? quads[0].object.value : null;
}

function getUriValue(store: Store, subject: NamedNode, predicate: string): string | null {
  const quads = store.getQuads(subject, new NamedNode(predicate), null, null);
  return quads.length > 0 && quads[0].object instanceof NamedNode ? quads[0].object.value : null;
}

export function validateWebId(webId: string): boolean {
  try {
    const url = new URL(webId);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}
