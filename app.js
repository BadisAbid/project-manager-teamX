console.log("ProjectManager démarre...");
function creerProjet(nom , description ){
    return {
        id : Date.now(),
        nom : nom,
        description : description,
        taches : []
    };
}
const projetExemple = creerProjet("Projet Démo", "Projet de test pour ProjectManager");
console.log("Projet créé :", projetDemo);