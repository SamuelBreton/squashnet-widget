/**
 * Script SquashNet - Récupération et affichage des tournois
 * Auteur: Assistant IA
 * Version: 1.0
 */

(function() {
    'use strict';

    // Configuration par défaut de l'API
    const DEFAULT_CONFIG = {
        asso: 11, // Valeur par défaut
        // Utiliser le proxy local si disponible, sinon l'API directe
        useProxy: window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.hostname.includes('vercel.app')
    };

    // Configuration de l'API (sera mise à jour selon la config)
    let API_CONFIG = {
        url: '',
        asso: DEFAULT_CONFIG.asso
    };

    /**
     * Fonction pour mettre à jour la configuration de l'API
     * @param {Object} config - Configuration à appliquer
     */
    function updateConfig(config = {}) {
        API_CONFIG.asso = config.asso || DEFAULT_CONFIG.asso;
        
        if (config.useProxy !== undefined ? config.useProxy : DEFAULT_CONFIG.useProxy) {
            // Détecter si on est sur Vercel ou en local
            if (window.location.hostname.includes('vercel.app')) {
                // Utiliser l'API Vercel
                API_CONFIG.url = '/api/squashnet-tournois';
            } else {
                // Utiliser l'API locale
                API_CONFIG.url = '/api/squashnet/tournois';
            }
        } else {
            API_CONFIG.url = `https://www.squashnet.fr/papi/events?asso=${API_CONFIG.asso}`;
        }
        
        console.log('Configuration mise à jour:', API_CONFIG);
    }

    // Initialiser la configuration par défaut
    updateConfig();

    // Mappings pour les différentes clés
    const MAPPINGS = {
        type: {
            70: 'Individuel',
            71: 'Par équipe'
        },
        nature: {
            70: 'Promotion loisir',
            71: 'Championnat',
            79: 'Open'
        },
        level: {
            430: 'Interne',
            431: 'Régional',
            432: 'National',
            433: 'Européen',
            434: 'International',
            435: 'Ligue',
            436: 'France',
            437: 'Tinbox',
            438: 'Un soir',
            439: 'Interne',
            440: 'Un jour'
        },
        gender: {
            470: 'Homme',
            471: 'Femme',
            472: 'Mixte'
        },
        category: {
            440: 'Adulte',
            441: 'Jeune',
            442: 'Vétéran'
        }
    };

    /**
     * Fonction pour récupérer les tournois depuis l'API
     * @returns {Promise<Array>} Liste des tournois
     */
    async function fetchTournois() {
        try {
            console.log('Tentative de connexion à l\'API SquashNet...');
            console.log('URL utilisée:', API_CONFIG.url);
            
            // Configuration différente selon l'URL (proxy local ou API directe)
            const isLocalProxy = API_CONFIG.url.startsWith('/');
            const fetchOptions = {
                method: 'GET',
                mode: 'cors',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                }
            };
            
            // Ajouter le token seulement pour l'API directe (le proxy local gère déjà l'authentification)
            if (!isLocalProxy) {
                fetchOptions.headers['token'] = 'd_p=59M6=CzD';
            }
            
            const response = await fetch(API_CONFIG.url, fetchOptions);

            if (!response.ok) {
                throw new Error(`Erreur HTTP: ${response.status} - ${response.statusText}`);
            }

            const data = await response.json();
            console.log('Données récupérées avec succès:', data);
            
            // L'API SquashNet retourne une structure avec un champ 'data'
            if (data && typeof data === 'object' && 'data' in data) {
                return data.data; // Retourner seulement le tableau des tournois
            }
            
            return data;
        } catch (error) {
            console.error('Erreur lors de la récupération des tournois:', error);
            
            // Diagnostic plus détaillé de l'erreur
            if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
                throw new Error('Erreur de connexion: Problème CORS ou réseau. L\'API SquashNet ne permet pas les requêtes depuis le navigateur. Essayez d\'utiliser un serveur local ou un proxy.');
            } else if (error.name === 'TypeError' && error.message.includes('NetworkError')) {
                throw new Error('Erreur réseau: Impossible de se connecter au serveur SquashNet. Vérifiez votre connexion internet.');
            } else {
                throw error;
            }
        }
    }

    /**
     * Fonction pour formater une date au format "Jeudi 14 Octobre"
     * @param {string} dateString - Date au format string
     * @returns {string} Date formatée
     */
    function formatDate(dateString) {
        try {
            const date = new Date(dateString);
            return date.toLocaleDateString('fr-FR', {
                weekday: 'long',
                day: 'numeric',
                month: 'long'
            });
        } catch (error) {
            return dateString;
        }
    }

    /**
     * Fonction pour obtenir la valeur mappée d'une clé
     * @param {string} mappingType - Type de mapping (type, nature, level, gender, category)
     * @param {number} value - Valeur numérique à mapper
     * @returns {string} Valeur mappée ou valeur originale si non trouvée
     */
    function getMappedValue(mappingType, value) {
        if (MAPPINGS[mappingType] && MAPPINGS[mappingType][value]) {
            return MAPPINGS[mappingType][value];
        }
        return value;
    }

    /**
     * Fonction pour créer le HTML des tournois
     * @param {Array} tournois - Liste des tournois
     * @returns {string} HTML formaté
     */
    function createTournoisHTML(tournois) {
        if (!tournois || tournois.length === 0) {
            return '<div class="squashnet-no-tournois">Aucun tournoi disponible pour le moment.</div>';
        }

        let html = '<div class="squashnet-tournois-container">';
        html += '<h3>Tournois SquashNet</h3>';
        html += '<div class="squashnet-tournois-list">';

        tournois.forEach(tournoi => {
            // Récupérer le nom du tournoi
            const nomTournoi = tournoi.name || tournoi.nom || 'Tournoi sans nom';
            const placeTournoi = tournoi.place || tournoi.place || 'Tournoi sans lieu';
            
            // Récupérer et formater la date (priorité à firstday, sinon lastday)
            const dateTournoi = tournoi.firstday || tournoi.lastday;
            const dateFormatee = dateTournoi ? formatDate(dateTournoi) : '';
            
            // Construire les informations mappées
            const infosMappees = [];
            
            if (tournoi.type !== undefined) {
                infosMappees.push(getMappedValue('type', tournoi.type));
            }
            if (tournoi.nature !== undefined) {
                infosMappees.push(getMappedValue('nature', tournoi.nature));
            }
            if (tournoi.gender !== undefined) {
                infosMappees.push(getMappedValue('gender', tournoi.gender));
            }
            if (tournoi.category !== undefined) {
                infosMappees.push(getMappedValue('category', tournoi.category));
            }
            
            const infosMappeesText = infosMappees.length > 0 ? infosMappees.join(' • ') : '';

            // Construire l'URL du détail du tournoi
            const detailUrl = tournoi.id ? `https://www.squashnet.fr/competition/public/informations?eventid=${tournoi.id}` : '#';
            
            html += `
                <div class="squashnet-tournoi-item">
                    <a href="${detailUrl}" target="_blank" class="squashnet-tournoi-link">
                        <h4>${nomTournoi} - ${placeTournoi}</h4>
                        ${dateFormatee ? `<div class="squashnet-tournoi-date">${dateFormatee}</div>` : ''}
                        ${infosMappeesText ? `<div class="squashnet-tournoi-infos">${infosMappeesText}</div>` : ''}
                    </a>
                </div>
            `;
        });

        html += '</div>';
        html += '</div>';

        return html;
    }

    /**
     * Fonction pour afficher un message d'erreur
     * @param {string} message - Message d'erreur
     * @returns {string} HTML d'erreur
     */
    function createErrorHTML(message) {
        return `
            <div class="squashnet-error">
                <h3>Erreur de chargement</h3>
                <p>Impossible de charger les tournois: ${message}</p>
                <div class="squashnet-error-solutions">
                    <h4>Solutions possibles :</h4>
                    <ul>
                        <li>Vérifiez votre connexion internet</li>
                        <li>Ouvrez cette page via un serveur local (pas en double-cliquant sur le fichier)</li>
                        <li>Utilisez un serveur de développement comme Live Server</li>
                        <li>Contactez l'administrateur de l'API SquashNet</li>
                    </ul>
                </div>
                <button onclick="window.squashnetLoadTournois()" class="squashnet-retry-btn">Réessayer</button>
                <button onclick="window.squashnetLoadDemoData()" class="squashnet-demo-btn">Afficher des données de démonstration</button>
            </div>
        `;
    }

    /**
     * Fonction pour charger des données de démonstration
     */
    function loadDemoData() {
        const targetElement = document.getElementById('squashnet_tournoi');
        
        if (!targetElement) {
            console.error('Élément avec l\'ID "squashnet_tournoi" non trouvé');
            return;
        }

        const demoData = [
            {
                nom: "Championnat de France 2024",
                date_debut: "2024-03-15",
                date_fin: "2024-03-17",
                lieu: "Paris, France",
                description: "Tournoi national de squash - Catégorie Elite",
                niveau: "Elite"
            },
            {
                nom: "Open de Lyon",
                date_debut: "2024-04-20",
                date_fin: "2024-04-21",
                lieu: "Lyon, France",
                description: "Tournoi régional ouvert à tous les niveaux",
                niveau: "Tous niveaux"
            },
            {
                nom: "Coupe de Printemps",
                date_debut: "2024-05-10",
                date_fin: "2024-05-12",
                lieu: "Marseille, France",
                description: "Tournoi de printemps avec plusieurs catégories",
                niveau: "Amateur"
            }
        ];

        targetElement.innerHTML = createTournoisHTML(demoData);
        
        // Ajouter une note indiquant que ce sont des données de démonstration
        const note = document.createElement('div');
        note.className = 'squashnet-demo-note';
        note.innerHTML = '<p><em>⚠️ Données de démonstration - L\'API SquashNet n\'est pas accessible</em></p>';
        targetElement.appendChild(note);
    }

    /**
     * Fonction principale pour charger et afficher les tournois
     */
    async function loadTournois() {
        const targetElement = document.getElementById('squashnet_tournoi');
        
        if (!targetElement) {
            console.error('Élément avec l\'ID "squashnet_tournoi" non trouvé');
            return;
        }

        // Afficher un indicateur de chargement
        targetElement.innerHTML = '<div class="squashnet-loading">Chargement des tournois...</div>';

        try {
            const tournois = await fetchTournois();
            targetElement.innerHTML = createTournoisHTML(tournois);
        } catch (error) {
            targetElement.innerHTML = createErrorHTML(error.message);
        }
    }

    /**
     * Fonction pour ajouter les styles CSS de base
     */
    function addStyles() {
        if (document.getElementById('squashnet-styles')) {
            return; // Styles déjà ajoutés
        }

        const styles = document.createElement('style');
        styles.id = 'squashnet-styles';
        styles.textContent = `
            .squashnet-tournois-container {
                font-family: Arial, sans-serif;
                max-width: 800px;
                margin: 0 auto;
                padding: 20px;
            }
            
            .squashnet-tournois-container h3 {
                color: #333;
                border-bottom: 2px solid #007bff;
                padding-bottom: 10px;
            }
            
            .squashnet-tournois-list {
                display: flex;
                flex-direction: column;
                gap: 15px;
            }
            
            .squashnet-tournoi-item {
                border: 1px solid #ddd;
                border-radius: 8px;
                background-color: #f9f9f9;
                box-shadow: 0 2px 4px rgba(0,0,0,0.1);
                transition: all 0.3s ease;
            }
            
            .squashnet-tournoi-item:hover {
                box-shadow: 0 4px 8px rgba(0,0,0,0.15);
                transform: translateY(-2px);
                cursor: pointer;
            }
            
            .squashnet-tournoi-link {
                display: block;
                text-decoration: none;
                color: inherit;
                padding: 15px;
                position: relative;
            }
            
            .squashnet-tournoi-link:hover {
                text-decoration: none;
                color: inherit;
            }
            
            .squashnet-tournoi-link::after {
                content: '↗';
                position: absolute;
                top: 15px;
                right: 15px;
                color: #007bff;
                font-size: 1.2em;
                opacity: 0.7;
            }
            
            .squashnet-tournoi-item h4 {
                color: #007bff;
                margin: 0 0 8px 0;
                font-size: 1.2em;
            }
            
            .squashnet-tournoi-date {
                color: #333;
                font-weight: 500;
                margin-bottom: 8px;
                font-size: 1.1em;
            }
            
            .squashnet-tournoi-infos {
                color: #666;
                font-size: 0.9em;
                font-style: italic;
            }
            
            .squashnet-tournoi-details p {
                margin: 5px 0;
                color: #666;
            }
            
            .squashnet-loading {
                text-align: center;
                padding: 20px;
                color: #666;
            }
            
            .squashnet-error {
                text-align: center;
                padding: 20px;
                color: #dc3545;
                border: 1px solid #dc3545;
                border-radius: 8px;
                background-color: #f8d7da;
            }
            
            .squashnet-retry-btn {
                background-color: #007bff;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 4px;
                cursor: pointer;
                margin-top: 10px;
            }
            
            .squashnet-retry-btn:hover {
                background-color: #0056b3;
            }
            
            .squashnet-no-tournois {
                text-align: center;
                padding: 20px;
                color: #666;
                font-style: italic;
            }
            
            .squashnet-error-solutions {
                margin: 15px 0;
                text-align: left;
            }
            
            .squashnet-error-solutions h4 {
                color: #333;
                margin: 10px 0 5px 0;
            }
            
            .squashnet-error-solutions ul {
                margin: 10px 0;
                padding-left: 20px;
            }
            
            .squashnet-error-solutions li {
                margin: 5px 0;
                color: #666;
            }
            
            .squashnet-demo-btn {
                background-color: #28a745;
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 4px;
                cursor: pointer;
                margin: 10px 5px 0 0;
            }
            
            .squashnet-demo-btn:hover {
                background-color: #218838;
            }
            
            .squashnet-demo-note {
                background-color: #fff3cd;
                border: 1px solid #ffeaa7;
                border-radius: 4px;
                padding: 10px;
                margin-top: 15px;
                text-align: center;
            }
            
            .squashnet-demo-note p {
                margin: 0;
                color: #856404;
            }
        `;
        
        document.head.appendChild(styles);
    }

    // Initialisation
    function init() {
        addStyles();
        
        // Exposer les fonctions globalement
        window.squashnetLoadTournois = loadTournois;
        window.squashnetLoadDemoData = loadDemoData;
        window.squashnetCreateTournoisHTML = createTournoisHTML;
        window.squashnetUpdateConfig = updateConfig;
        
        // Charger automatiquement si l'élément existe
        if (document.getElementById('squashnet_tournoi')) {
            loadTournois();
        }
    }

    // Démarrer quand le DOM est prêt
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
