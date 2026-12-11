
// Importer les modules nécessaires
const https = require('https');
const fs = require('fs');

// URL de l'API
const API_URL = 'https://jsonplaceholder.typicode.com/posts';

// Fonction pour récupérer les posts
function fetchPosts() {
    https.get(API_URL, (response) => {
        let data = '';

        // Récupérer les données progressivement
        response.on('data', (chunk) => {
            data += chunk;
        });

        // Lorsque la récupération est terminée
        response.on('end', () => {
            try {
                const posts = JSON.parse(data);
                savePosts(posts);
            } catch (error) {
                console.error('Erreur de lecture des données:', error);
            }
        });

    }).on('error', (error) => {
        console.error('Erreur HTTP:', error);
    });
}

// Fonction pour sauvegarder les posts
function savePosts(posts) {
    fs.writeFile(
        'posts.json',
        JSON.stringify(posts, null, 2),
        'utf8',
        (error) => {
            if (error) {
                console.error('Erreur de sauvegarde:', error);
            } else {
                console.log('Les posts ont été sauvegardés avec succès !');
            }
        }
    );
}

// Exécution du script
fetchPosts();
