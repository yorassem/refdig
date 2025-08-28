document.addEventListener('DOMContentLoaded', () => {
    const boutonAlerte = document.getElementById('bouton-alerte');
    boutonAlerte.addEventListener('click', () => {
        alert("Bienvenue à la formation Référent Digital Moundou !");
    });
});
// On attend que la page soit entièrement chargée
document.addEventListener('DOMContentLoaded', () => {
    // On trouve le bouton grâce à son identifiant
    const boutonAlerte = document.getElementById('bouton-alerte');
    
    // On ajoute un "écouteur d'événement" qui attend le clic
    boutonAlerte.addEventListener('click', () => {
        // Le code qui s'exécute quand le bouton est cliqué
        alert("Bravo ! Vous avez cliqué sur le bouton.");
    });
});