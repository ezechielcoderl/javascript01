const etudiant1 = {
    nom: 'Mariam',
    age: 19,
    afficher() {
       console.log(`Je suis ${this.nom}, j'ai ${this.age} ans.`);
    }
};

etudiant1.afficher();