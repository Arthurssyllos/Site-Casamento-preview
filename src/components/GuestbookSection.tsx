import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import {
  addDoc,
  collection,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  Timestamp,
  where,
} from 'firebase/firestore';
import { Check } from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';

const COLLECTION_PATH = 'guestbookMessages';
const MAX_AUTHOR_LENGTH = 80;
const MIN_AUTHOR_LENGTH = 2;
const MAX_RELATIONSHIP_LENGTH = 60;
const MAX_MESSAGE_LENGTH = 500;
const MIN_MESSAGE_LENGTH = 3;

interface GuestbookEntry {
  id: string;
  authorName: string;
  relationship?: string;
  message: string;
  createdAtMs: number;
  createdAtLabel: string;
}

function formatDatePt(timestamp: Timestamp | null): string {
  if (!timestamp) return 'Agora';
  try {
    return new Intl.DateTimeFormat('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(timestamp.toDate());
  } catch {
    return '';
  }
}

export function GuestbookSection() {
  const [entries, setEntries] = useState<GuestbookEntry[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  const [authorName, setAuthorName] = useState('');
  const [relationship, setRelationship] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const q = query(
      collection(db, COLLECTION_PATH),
      where('status', '==', 'published'),
      limit(50)
    );

    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        const loaded: GuestbookEntry[] = snapshot.docs
          .map((docSnap) => {
            const data = docSnap.data();
            const ts = data.createdAt instanceof Timestamp ? data.createdAt : null;
            return {
              id: docSnap.id,
              authorName: typeof data.authorName === 'string' ? data.authorName : '',
              relationship:
                typeof data.relationship === 'string' && data.relationship.trim().length > 0
                  ? data.relationship
                  : undefined,
              message: typeof data.message === 'string' ? data.message : '',
              createdAtMs: ts ? ts.toMillis() : Date.now(),
              createdAtLabel: formatDatePt(ts),
            };
          })
          .sort((a, b) => b.createdAtMs - a.createdAtMs);

        setEntries(loaded);
        setLoadError(null);
        setIsLoading(false);
      },
      (error) => {
        setIsLoading(false);
        const rawMessage = error instanceof Error ? error.message : String(error);
        if (rawMessage.toLowerCase().includes('quota')) {
          setLoadError('O mural está temporariamente indisponível. Tente novamente mais tarde.');
        } else {
          setLoadError('Não foi possível carregar os recados no momento.');
        }
        try {
          handleFirestoreError(error, OperationType.LIST, COLLECTION_PATH);
        } catch {
          // Structured error logged via handleFirestoreError; keep UI friendly for guests
        }
      }
    );

    return unsubscribe;
  }, []);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);
    setSubmitted(false);

    const cleanAuthor = authorName.trim();
    const cleanRelationship = relationship.trim();
    const cleanMessage = message.trim();

    if (cleanAuthor.length < MIN_AUTHOR_LENGTH || cleanAuthor.length > MAX_AUTHOR_LENGTH) {
      setFormError(`Informe seu nome (entre ${MIN_AUTHOR_LENGTH} e ${MAX_AUTHOR_LENGTH} caracteres).`);
      return;
    }

    if (cleanRelationship.length > MAX_RELATIONSHIP_LENGTH) {
      setFormError(`O vínculo deve ter no máximo ${MAX_RELATIONSHIP_LENGTH} caracteres.`);
      return;
    }

    if (cleanMessage.length < MIN_MESSAGE_LENGTH || cleanMessage.length > MAX_MESSAGE_LENGTH) {
      setFormError(`Escreva uma mensagem entre ${MIN_MESSAGE_LENGTH} e ${MAX_MESSAGE_LENGTH} caracteres.`);
      return;
    }

    setIsSubmitting(true);
    try {
      const payload: {
        authorName: string;
        relationship?: string;
        message: string;
        status: 'published';
        createdAt: ReturnType<typeof serverTimestamp>;
      } = {
        authorName: cleanAuthor,
        message: cleanMessage,
        status: 'published',
        createdAt: serverTimestamp(),
      };

      if (cleanRelationship.length > 0) {
        payload.relationship = cleanRelationship;
      }

      await addDoc(collection(db, COLLECTION_PATH), payload);
      setAuthorName('');
      setRelationship('');
      setMessage('');
      setSubmitted(true);
      window.setTimeout(() => setSubmitted(false), 4500);
    } catch (error) {
      const rawMessage = error instanceof Error ? error.message : String(error);
      if (rawMessage.toLowerCase().includes('quota')) {
        setFormError('Limite temporário atingido. Por favor, tente novamente amanhã.');
      } else {
        setFormError('Não foi possível enviar seu recado agora. Tente novamente.');
      }
      try {
        handleFirestoreError(error, OperationType.CREATE, COLLECTION_PATH);
      } catch {
        // Logged via handleFirestoreError
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="recados"
      className="border-t border-[#E6DFD2] bg-[#F4F0E8] px-6 py-20 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <div className="text-center">
          <p className="font-script text-[32px] leading-none text-[#8E6E36]">Deixe seu carinho</p>
          <h2 className="mt-1 font-serif text-3xl font-normal uppercase tracking-[0.06em] text-[#2A2D25] sm:text-4xl">
            Recados aos Noivos
          </h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#66695D]">
            Escreva uma mensagem especial de felicitações para Caroliny e João Pedro.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mx-auto mt-12 max-w-xl space-y-6">
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label
                htmlFor="guestbook-author"
                className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#626559]"
              >
                Seu nome
              </label>
              <input
                id="guestbook-author"
                type="text"
                required
                minLength={MIN_AUTHOR_LENGTH}
                maxLength={MAX_AUTHOR_LENGTH}
                value={authorName}
                onChange={(e) => setAuthorName(e.target.value)}
                placeholder="Ex.: Ana e Lucas"
                className="mt-2 w-full border-b border-[#CFC7B8] bg-transparent pb-2.5 text-sm text-[#2A2D25] placeholder:text-[#9A988E] transition-colors focus:border-[#3E4F38] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="guestbook-relationship"
                className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#626559]"
              >
                Vínculo (opcional)
              </label>
              <input
                id="guestbook-relationship"
                type="text"
                maxLength={MAX_RELATIONSHIP_LENGTH}
                value={relationship}
                onChange={(e) => setRelationship(e.target.value)}
                placeholder="Ex.: Amigos, família"
                className="mt-2 w-full border-b border-[#CFC7B8] bg-transparent pb-2.5 text-sm text-[#2A2D25] placeholder:text-[#9A988E] transition-colors focus:border-[#3E4F38] focus:outline-none"
              />
            </div>
          </div>

          <div>
            <div className="flex items-baseline justify-between gap-4">
              <label
                htmlFor="guestbook-message"
                className="block text-[11px] font-medium uppercase tracking-[0.12em] text-[#626559]"
              >
                Sua mensagem
              </label>
              <span className="text-[11px] text-[#8E8B80] tabular-nums">
                {message.length}/{MAX_MESSAGE_LENGTH}
              </span>
            </div>
            <textarea
              id="guestbook-message"
              required
              rows={3}
              minLength={MIN_MESSAGE_LENGTH}
              maxLength={MAX_MESSAGE_LENGTH}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Escreva seus votos para o casal..."
              className="mt-2 w-full resize-none border-b border-[#CFC7B8] bg-transparent pb-2.5 text-sm leading-relaxed text-[#2A2D25] placeholder:text-[#9A988E] transition-colors focus:border-[#3E4F38] focus:outline-none"
            />
          </div>

          {formError && (
            <p role="alert" className="text-center text-xs text-[#8A3B2D]">
              {formError}
            </p>
          )}

          {submitted && (
            <p
              role="status"
              className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#3E4F38]"
            >
              <Check className="h-4 w-4 stroke-[2]" aria-hidden="true" />
              Recado enviado com sucesso. Obrigado pelo carinho!
            </p>
          )}

          <div className="pt-2 text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-11 items-center justify-center rounded-sm bg-[#3E4F38] px-8 text-xs font-medium uppercase tracking-[0.1em] text-[#FDFBF7] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#2C3927] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#3E4F38]"
            >
              {isSubmitting ? 'Enviando...' : 'Enviar recado'}
            </button>
          </div>
        </form>

        <div className="mt-16 border-t border-[#E6DFD2] pt-12">
          {isLoading ? (
            <p className="text-center text-sm text-[#66695D]">Carregando recados...</p>
          ) : loadError ? (
            <p className="text-center text-sm text-[#8A3B2D]">{loadError}</p>
          ) : entries.length === 0 ? (
            <p className="text-center font-serif text-lg italic text-[#66695D]">
              Seja o primeiro a deixar uma mensagem para Caroliny e João Pedro.
            </p>
          ) : (
            <div className="divide-y divide-[#E8E2D6]">
              {entries.map((entry) => (
                <article key={entry.id} className="py-7 text-center first:pt-0 last:pb-0">
                  <p className="mx-auto max-w-xl font-serif text-xl italic leading-relaxed text-[#2A2D25]">
                    “{entry.message}”
                  </p>
                  <p className="mt-3 text-xs tracking-[0.08em] text-[#66695D]">
                    <span className="font-medium text-[#3E4F38]">{entry.authorName}</span>
                    {entry.relationship && (
                      <>
                        <span className="mx-2 text-[#CFC7B8]" aria-hidden="true">
                          ·
                        </span>
                        <span>{entry.relationship}</span>
                      </>
                    )}
                    {entry.createdAtLabel && (
                      <>
                        <span className="mx-2 text-[#CFC7B8]" aria-hidden="true">
                          ·
                        </span>
                        <span>{entry.createdAtLabel}</span>
                      </>
                    )}
                  </p>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
