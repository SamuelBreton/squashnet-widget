/**
 * Fonction serverless pour l'API SquashNet
 * Déployée sur Vercel
 */

const https = require('https');

// Configuration de l'API SquashNet
const SQUASHNET_API = {
    url: 'https://www.squashnet.fr/papi/events?asso=11',
    token: 'd_p=59M6=CzD'
};

/**
 * Fonction principale pour Vercel
 */
module.exports = async (req, res) => {
    // Configuration CORS
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, token');
    
    // Gérer les requêtes OPTIONS (preflight)
    if (req.method === 'OPTIONS') {
        res.status(200).end();
        return;
    }
    
    // Seulement GET autorisé
    if (req.method !== 'GET') {
        res.status(405).json({ error: 'Méthode non autorisée' });
        return;
    }
    
    console.log('🔄 Requête vers l\'API SquashNet via proxy...');
    
    const options = {
        hostname: 'www.squashnet.fr',
        port: 443,
        path: '/papi/events?asso=11',
        method: 'GET',
        headers: {
            'token': SQUASHNET_API.token,
            'Content-Type': 'application/json',
            'Accept': 'application/json',
            'User-Agent': 'SquashNet-Widget/1.0'
        }
    };
    
    const proxyReq = https.request(options, (proxyRes) => {
        let data = '';
        
        proxyRes.on('data', (chunk) => {
            data += chunk;
        });
        
        proxyRes.on('end', () => {
            console.log('✅ Réponse reçue de l\'API SquashNet');
            
            res.setHeader('Content-Type', 'application/json');
            res.status(proxyRes.statusCode).end(data);
        });
    });
    
    proxyReq.on('error', (error) => {
        console.error('❌ Erreur lors de la requête vers l\'API SquashNet:', error);
        
        res.status(500).json({
            error: 'Impossible de se connecter à l\'API SquashNet',
            message: error.message
        });
    });
    
    proxyReq.end();
};
