import { useState, useEffect } from 'react';
import { helloApi } from '../services/api';

export const Hello = () => {
  const [message, setMessage] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchHello = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await helloApi.getHello();
        setMessage(data.message);
      } catch (err) {
        setError('Erreur lors de la récupération du message');
        console.error('Error fetching hello:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchHello();
  }, []);

  return (
    <main 
      id="main-content" 
      className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4"
      role="main"
    >
      <div className="max-w-2xl w-full">
        <article 
          className="bg-white rounded-lg shadow-xl p-8 md:p-12"
          aria-labelledby="hello-heading"
        >
          <header className="text-center mb-8">
            <h1 
              id="hello-heading"
              className="text-4xl md:text-5xl font-bold text-primary mb-4"
            >
              Monorepo Full-Stack
            </h1>
            <p className="text-secondary text-lg">
              React 18 + NestJS + TypeScript
            </p>
          </header>

          <section 
            className="text-center"
            aria-live="polite"
            aria-atomic="true"
          >
            {loading && (
              <div 
                role="status" 
                aria-label="Chargement en cours"
                className="flex flex-col items-center gap-4"
              >
                <div 
                  className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"
                  aria-hidden="true"
                />
                <span className="text-secondary">Chargement...</span>
              </div>
            )}

            {error && (
              <div 
                role="alert" 
                className="bg-red-50 border-l-4 border-red-500 p-4 rounded"
              >
                <p className="text-red-700 font-medium">{error}</p>
              </div>
            )}

            {!loading && !error && message && (
              <div className="space-y-6">
                <div 
                  className="bg-primary/10 rounded-lg p-6 border-2 border-primary/20"
                  role="region"
                  aria-label="Message du serveur"
                >
                  <p className="text-3xl md:text-4xl font-bold text-primary">
                    {message}
                  </p>
                </div>
                
                <div className="text-sm text-secondary space-y-2">
                  <p>
                    <span className="font-semibold">Backend:</span> NestJS + TypeORM + SQLite
                  </p>
                  <p>
                    <span className="font-semibold">Frontend:</span> React 18 + Vite + Tailwind
                  </p>
                  <p>
                    <span className="font-semibold">Accessibilité:</span> RGAA Strict
                  </p>
                </div>
              </div>
            )}
          </section>
        </article>
      </div>
    </main>
  );
};
