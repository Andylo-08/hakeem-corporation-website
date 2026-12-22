import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  type Timestamp,
} from 'firebase/firestore';
import {
  BOOTSTRAPPED_ADMIN_EMAIL,
  OperationType,
  auth,
  db,
  handleFirestoreError,
} from './firebase';

export const WAITLIST_COLLECTION = 'batisseurs_waitlist';

export const WAITLIST_DOMAINS = [
  'Hôtellerie et restauration',
  'Informatique et maintenance',
  'Électricité bâtiment',
  'Couture et stylisme',
  'Esthétique et coiffure',
  'Graphisme',
  'Langues',
  'Autres domaines',
] as const;

export type WaitlistDomain = (typeof WAITLIST_DOMAINS)[number];

export type WaitlistStatus = 'nouveau' | 'contacte' | 'archive';

export const WAITLIST_LIMITS = {
  fullNameMin: 2,
  fullNameMax: 120,
  whatsappMin: 7,
  whatsappMax: 25,
  messageMax: 1000,
  whatsappPattern: /^[+0-9][0-9\s().\-]{6,24}$/,
} as const;

export interface WaitlistSubmissionInput {
  fullName: string;
  whatsapp: string;
  domain: WaitlistDomain;
  message?: string;
  consent: boolean;
}

export interface WaitlistRecord {
  id: string;
  fullName: string;
  whatsapp: string;
  domain: WaitlistDomain;
  message?: string;
  consent: boolean;
  status: WaitlistStatus;
  createdAt: Timestamp | null;
}

function generateEntryId(): string {
  const random =
    typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
      ? crypto.randomUUID().replace(/-/g, '')
      : `${Date.now()}_${Math.random().toString(36).slice(2, 12)}`;
  return `wl_${random}`;
}

export async function submitWaitlistEntry(input: WaitlistSubmissionInput): Promise<string> {
  const fullName = input.fullName.trim().slice(0, WAITLIST_LIMITS.fullNameMax);
  const whatsapp = input.whatsapp.trim().slice(0, WAITLIST_LIMITS.whatsappMax);
  const message = (input.message ?? '').trim().slice(0, WAITLIST_LIMITS.messageMax);

  if (fullName.length < WAITLIST_LIMITS.fullNameMin) {
    throw new Error('Veuillez saisir votre nom et prénom (au moins 2 caractères).');
  }
  if (
    whatsapp.length < WAITLIST_LIMITS.whatsappMin ||
    !WAITLIST_LIMITS.whatsappPattern.test(whatsapp)
  ) {
    throw new Error('Veuillez saisir un numéro WhatsApp valide.');
  }
  if (!WAITLIST_DOMAINS.includes(input.domain)) {
    throw new Error('Veuillez sélectionner un domaine de formation valide.');
  }
  if (input.consent !== true) {
    throw new Error('Votre consentement est requis pour rejoindre la liste d’intérêt.');
  }

  const entryId = generateEntryId();
  const payload: Record<string, unknown> = {
    fullName,
    whatsapp,
    domain: input.domain,
    consent: true,
    status: 'nouveau',
    createdAt: serverTimestamp(),
  };

  if (message.length > 0) {
    payload.message = message;
  }

  const docRef = doc(db, WAITLIST_COLLECTION, entryId);
  try {
    await setDoc(docRef, payload);
    return entryId;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${WAITLIST_COLLECTION}/${entryId}`);
  }
}

export async function checkCurrentUserIsAdmin(): Promise<boolean> {
  const user = auth.currentUser;
  if (!user || !user.emailVerified) return false;
  if (user.email === BOOTSTRAPPED_ADMIN_EMAIL) return true;
  try {
    const snap = await getDoc(doc(db, 'admins', user.uid));
    return snap.exists();
  } catch {
    return false;
  }
}

export async function fetchWaitlistEntries(): Promise<WaitlistRecord[]> {
  if (!auth.currentUser) {
    throw new Error('Authentification requise.');
  }
  const path = WAITLIST_COLLECTION;
  try {
    const q = query(
      collection(db, path),
      where('consent', '==', true),
      limit(200)
    );
    const snapshot = await getDocs(q);
    const records: WaitlistRecord[] = snapshot.docs.map((d) => {
      const data = d.data();
      return {
        id: d.id,
        fullName: String(data.fullName ?? ''),
        whatsapp: String(data.whatsapp ?? ''),
        domain: data.domain as WaitlistDomain,
        message: typeof data.message === 'string' ? data.message : undefined,
        consent: Boolean(data.consent),
        status: (data.status as WaitlistStatus) ?? 'nouveau',
        createdAt: (data.createdAt as Timestamp | null) ?? null,
      };
    });

    records.sort((a, b) => {
      const tA = a.createdAt?.toMillis?.() ?? 0;
      const tB = b.createdAt?.toMillis?.() ?? 0;
      return tB - tA;
    });

    return records;
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateWaitlistStatus(
  entryId: string,
  status: WaitlistStatus
): Promise<void> {
  const docPath = `${WAITLIST_COLLECTION}/${entryId}`;
  try {
    await updateDoc(doc(db, WAITLIST_COLLECTION, entryId), { status });
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, docPath);
  }
}

export async function deleteWaitlistEntry(entryId: string): Promise<void> {
  const docPath = `${WAITLIST_COLLECTION}/${entryId}`;
  try {
    await deleteDoc(doc(db, WAITLIST_COLLECTION, entryId));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, docPath);
  }
}
