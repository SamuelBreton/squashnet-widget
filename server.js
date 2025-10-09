/**
 * Serveur local simple pour contourner les problèmes CORS
 * Utilisation: node server.js
 * Puis ouvrez http://localhost:3000/exemple.html
 */

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;

// Configuration de l'API SquashNet
const SQUASHNET_API = {
    url: 'https://www.squashnet.fr/papi/events?asso=11',
    token: 'd_p=59M6=CzD'
};

/**
 * Fonction pour gérer les requêtes vers l'API SquashNet
 */
function handleSquashNetAPI(req, res) {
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
            
            // Ajouter les en-têtes CORS
            res.writeHead(proxyRes.statusCode, {
                'Content-Type': 'application/json',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization, token'
            });
            
            res.end(data);
        });
    });
    
    proxyReq.on('error', (error) => {
        console.error('❌ Erreur lors de la requête vers l\'API SquashNet:', error);
        
        res.writeHead(500, {
            'Content-Type': 'application/json',
            'Access-Control-Allow-Origin': '*'
        });
        
        res.end(JSON.stringify({
            error: 'Impossible de se connecter à l\'API SquashNet',
            message: error.message
        }));
    });
    
    proxyReq.end();
}

// Types MIME
const mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'application/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.jpg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
    '.txt': 'text/plain; charset=utf-8'
};

const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    let pathname = parsedUrl.pathname;
    
    // Route proxy pour l'API SquashNet (format local)
    if (pathname === '/api/squashnet/tournois') {
        handleSquashNetAPI(req, res);
        return;
    }
    
    // Route proxy pour l'API SquashNet (format Vercel)
    if (pathname === '/api/squashnet-tournois') {
        handleSquashNetAPI(req, res);
        return;
    }
    
    // Route spécifique pour le fichier JavaScript SquashNet
    if (pathname === '/squashnet-tournois.js') {
        console.log('📁 Servir le fichier JavaScript SquashNet');
        const filePath = path.join(__dirname, 'squashnet-tournois.js');
        
        fs.readFile(filePath, (err, data) => {
            if (err) {
                console.log(`❌ Erreur de lecture du fichier JS:`, err);
                res.writeHead(404, { 
                    'Content-Type': 'text/html',
                    'Access-Control-Allow-Origin': '*'
                });
                res.end('Fichier JavaScript non trouvé');
                return;
            }
            
            console.log('✅ Fichier JavaScript SquashNet servi avec succès');
            res.writeHead(200, {
                'Content-Type': 'application/javascript; charset=utf-8',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization, token',
                'Cache-Control': 'public, max-age=3600' // Cache pendant 1 heure
            });
            res.end(data);
        });
        return;
    }
    
    // Route spécifique pour index.html
    if (pathname === '/index.html') {
        console.log('📁 Servir le fichier index.html');
        const filePath = path.join(__dirname, 'index.html');
        
        fs.readFile(filePath, (err, data) => {
            if (err) {
                console.log(`❌ Erreur de lecture d'index.html:`, err);
                res.writeHead(404, { 
                    'Content-Type': 'text/html',
                    'Access-Control-Allow-Origin': '*'
                });
                res.end('Fichier index.html non trouvé');
                return;
            }
            
            console.log('✅ Fichier index.html servi avec succès');
            res.writeHead(200, {
                'Content-Type': 'text/html; charset=utf-8',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization, token'
            });
            res.end(data);
        });
        return;
    }
    
    // Route spécifique pour exemple.html
    if (pathname === '/exemple.html') {
        console.log('📁 Servir le fichier exemple.html');
        const filePath = path.join(__dirname, 'exemple.html');
        
        fs.readFile(filePath, (err, data) => {
            if (err) {
                console.log(`❌ Erreur de lecture d'exemple.html:`, err);
                res.writeHead(404, { 
                    'Content-Type': 'text/html',
                    'Access-Control-Allow-Origin': '*'
                });
                res.end('Fichier exemple.html non trouvé');
                return;
            }
            
            console.log('✅ Fichier exemple.html servi avec succès');
            res.writeHead(200, {
                'Content-Type': 'text/html; charset=utf-8',
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization, token'
            });
            res.end(data);
        });
        return;
    }
    
    // Route par défaut
    if (pathname === '/') {
        pathname = '/exemple.html';
    }
    
    // Ajouter le point si pas d'extension
    if (!path.extname(pathname)) {
        pathname += '.html';
    }
    
    const filePath = path.join(__dirname, pathname);
    const ext = path.extname(filePath).toLowerCase();
    const contentType = mimeTypes[ext] || 'application/octet-stream';
    
    console.log(`📁 Tentative de servir le fichier: ${pathname}`);
    
    // Vérifier si le fichier existe
    fs.access(filePath, fs.constants.F_OK, (err) => {
        if (err) {
            console.log(`❌ Fichier non trouvé: ${pathname}`);
            res.writeHead(404, { 
                'Content-Type': 'text/html',
                'Access-Control-Allow-Origin': '*'
            });
            res.end(`
                <html>
                <head><title>404 - Fichier non trouvé</title></head>
                <body>
                    <h1>404 - Fichier non trouvé</h1>
                    <p>Le fichier ${pathname} n'existe pas.</p>
                    <p><a href="/exemple.html">Retour à l'exemple</a></p>
                </body>
                </html>
            `);
            return;
        }
        
        // Lire et servir le fichier
        fs.readFile(filePath, (err, data) => {
            if (err) {
                console.log(`❌ Erreur de lecture: ${pathname}`, err);
                res.writeHead(500, { 
                    'Content-Type': 'text/html',
                    'Access-Control-Allow-Origin': '*'
                });
                res.end(`
                    <html>
                    <head><title>500 - Erreur serveur</title></head>
                    <body>
                        <h1>500 - Erreur serveur</h1>
                        <p>Impossible de lire le fichier ${pathname}</p>
                    </body>
                    </html>
                `);
                return;
            }
            
            console.log(`✅ Fichier servi avec succès: ${pathname}`);
            
            // Ajouter les en-têtes CORS
            res.writeHead(200, {
                'Content-Type': contentType,
                'Access-Control-Allow-Origin': '*',
                'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
                'Access-Control-Allow-Headers': 'Content-Type, Authorization, token'
            });
            
            res.end(data);
        });
    });
});

server.listen(PORT, () => {
    console.log(`🚀 Serveur démarré sur http://localhost:${PORT}`);
    console.log(`📄 Ouvrez http://localhost:${PORT}/exemple.html dans votre navigateur`);
    console.log(`🛑 Appuyez sur Ctrl+C pour arrêter le serveur`);
});

// Gestion gracieuse de l'arrêt
process.on('SIGINT', () => {
    console.log('\n🛑 Arrêt du serveur...');
    server.close(() => {
        console.log('✅ Serveur arrêté');
        process.exit(0);
    });
});
