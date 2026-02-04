import { useState, useEffect } from 'react';
import { Accueil } from './components/Accueil';
import { Authentification } from './components/Authentification';
import { TableauDeBordClient } from './components/TableauDeBordClient';
import { TableauDeBordProprietaire } from './components/TableauDeBordProprietaire';
import { TableauDeBordAdmin } from './components/TableauDeBordAdmin';
import { DetailsSalle } from './components/DetailsSalle';
import { LogOut, User } from 'lucide-react';

export default function App() {
  const [pageActuelle, setPageActuelle] = useState<string>('accueil');
  const [utilisateurConnecte, setUtilisateurConnecte] = useState<any>(null);
  const [salleSelectionnee, setSalleSelectionnee] = useState<any>(null);

  // Charger l'utilisateur depuis le localStorage
  useEffect(() => {
    const utilisateurStocke = localStorage.getItem('utilisateur');
    if (utilisateurStocke) {
      setUtilisateurConnecte(JSON.parse(utilisateurStocke));
    }
  }, []);

  const seConnecter = (utilisateur: any) => {
    setUtilisateurConnecte(utilisateur);
    localStorage.setItem('utilisateur', JSON.stringify(utilisateur));
    
    // Rediriger selon le rôle
    if (utilisateur.role === 'client') {
      setPageActuelle('tableau-bord-client');
    } else if (utilisateur.role === 'proprietaire') {
      setPageActuelle('tableau-bord-proprietaire');
    } else if (utilisateur.role === 'administrateur') {
      setPageActuelle('tableau-bord-admin');
    } else {
      setPageActuelle('accueil');
    }
  };

  const seDeconnecter = () => {
    setUtilisateurConnecte(null);
    localStorage.removeItem('utilisateur');
    setPageActuelle('accueil');
  };

  const afficherDetailsSalle = (salle: any) => {
    setSalleSelectionnee(salle);
    setPageActuelle('details-salle');
  };

  const afficherAccueil = () => {
    setSalleSelectionnee(null);
    setPageActuelle('accueil');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* En-tête */}
      <header className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div 
              className="flex items-center gap-2 cursor-pointer"
              onClick={afficherAccueil}
            >
              <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <div>
                <h1 className="text-2xl font-bold">SallesAlgérie</h1>
                <p className="text-xs text-blue-100">Réservation de salles en Algérie</p>
              </div>
            </div>

            <nav className="flex items-center gap-4">
              {!utilisateurConnecte ? (
                <>
                  <button
                    onClick={afficherAccueil}
                    className="px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Accueil
                  </button>
                  <button
                    onClick={() => setPageActuelle('authentification')}
                    className="px-4 py-2 bg-white text-blue-600 rounded-lg hover:bg-blue-50 transition font-semibold"
                  >
                    Se connecter
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={afficherAccueil}
                    className="px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                  >
                    Accueil
                  </button>
                  
                  {utilisateurConnecte.role === 'client' && (
                    <button
                      onClick={() => setPageActuelle('tableau-bord-client')}
                      className="px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      Mes réservations
                    </button>
                  )}
                  
                  {utilisateurConnecte.role === 'proprietaire' && (
                    <button
                      onClick={() => setPageActuelle('tableau-bord-proprietaire')}
                      className="px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      Mes salles
                    </button>
                  )}
                  
                  {utilisateurConnecte.role === 'administrateur' && (
                    <button
                      onClick={() => setPageActuelle('tableau-bord-admin')}
                      className="px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                    >
                      Administration
                    </button>
                  )}

                  <div className="flex items-center gap-2 px-4 py-2 bg-blue-700 rounded-lg">
                    <User size={18} />
                    <span className="text-sm">{utilisateurConnecte.prenom} {utilisateurConnecte.nom}</span>
                    <span className="text-xs bg-blue-600 px-2 py-1 rounded">
                      {utilisateurConnecte.role}
                    </span>
                  </div>

                  <button
                    onClick={seDeconnecter}
                    className="px-4 py-2 bg-red-500 rounded-lg hover:bg-red-600 transition flex items-center gap-2"
                  >
                    <LogOut size={18} />
                    Déconnexion
                  </button>
                </>
              )}
            </nav>
          </div>
        </div>
      </header>

      {/* Contenu principal */}
      <main>
        {pageActuelle === 'accueil' && (
          <Accueil
            utilisateurConnecte={utilisateurConnecte}
            afficherDetailsSalle={afficherDetailsSalle}
            allerVersConnexion={() => setPageActuelle('authentification')}
          />
        )}

        {pageActuelle === 'authentification' && (
          <Authentification
            seConnecter={seConnecter}
            retourAccueil={afficherAccueil}
          />
        )}

        {pageActuelle === 'details-salle' && salleSelectionnee && (
          <DetailsSalle
            salle={salleSelectionnee}
            utilisateurConnecte={utilisateurConnecte}
            retourAccueil={afficherAccueil}
            allerVersConnexion={() => setPageActuelle('authentification')}
          />
        )}

        {pageActuelle === 'tableau-bord-client' && utilisateurConnecte && (
          <TableauDeBordClient
            utilisateur={utilisateurConnecte}
            afficherDetailsSalle={afficherDetailsSalle}
          />
        )}

        {pageActuelle === 'tableau-bord-proprietaire' && utilisateurConnecte && (
          <TableauDeBordProprietaire
            utilisateur={utilisateurConnecte}
          />
        )}

        {pageActuelle === 'tableau-bord-admin' && utilisateurConnecte && (
          <TableauDeBordAdmin
            utilisateur={utilisateurConnecte}
          />
        )}
      </main>

      {/* Pied de page */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">SallesAlgérie</h3>
              <p className="text-gray-300 text-sm">
                La plateforme de référence pour la location de salles en Algérie.
                Trouvez la salle parfaite pour vos événements professionnels.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Liens rapides</h3>
              <ul className="space-y-2 text-sm text-gray-300">
                <li className="hover:text-white cursor-pointer">À propos</li>
                <li className="hover:text-white cursor-pointer">Contact</li>
                <li className="hover:text-white cursor-pointer">Conditions d'utilisation</li>
                <li className="hover:text-white cursor-pointer">Confidentialité</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Contact</h3>
              <p className="text-gray-300 text-sm">
                Email: contact@salles-algerie.dz<br />
                Tél: +213 (0) 123 456 789<br />
                Alger, Algérie
              </p>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-sm text-gray-400">
            © 2026 SallesAlgérie. Tous droits réservés.
          </div>
        </div>
      </footer>
    </div>
  );
}
