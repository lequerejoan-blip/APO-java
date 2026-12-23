// Pour les QCM, la PREMIÈRE réponse de "choix" est la bonne (l'ordre est mélangé à l'affichage).
CHAPITRES.push({
titre: "1. Introduction à la POO",
fiche: [
 ["Pourquoi l'objet ?", "En programmation procédurale, les variables et les fonctions sont séparées. Quand le programme grossit, n'importe quelle fonction peut modifier n'importe quelle variable : les bugs deviennent difficiles à trouver.\nEn objet, on regroupe les données et les actions qui vont ensemble. Le code est découpé, plus proche du réel, plus facile à faire évoluer et à écrire en équipe."],
 ["Classe et objet", "La classe est le plan : elle décrit ce que possède et ce que sait faire un type de chose. L'objet est un exemplaire construit d'après ce plan (une instance). Avec une seule classe Robot, on crée autant de robots que voulu, chacun avec ses propres valeurs.", "Robot r1 = new Robot();\nRobot r2 = new Robot();   // deux objets distincts"],
 ["Attributs et méthodes", "Un attribut est une donnée de l'objet (son état). Une méthode est une action qu'il sait faire. this désigne l'objet sur lequel on appelle la méthode.", "public class Robot {\n    private double x;              // attribut\n\n    public void avancer(double d) { // méthode\n        this.x += d;\n    }\n}"],
 ["Les 4 visibilités", "private (-) : seulement dans la classe.\nSans mot-clé (~) : toutes les classes du package.\nprotected (#) : le package et les classes héritées.\npublic (+) : tout le monde.\nEn pratique : attributs private, méthodes utiles aux autres en public."],
 ["Encapsulation, getters et setters", "L'objet est responsable de ses données : on ne les touche pas directement, on passe par ses méthodes. Le getter lit, le setter modifie. Un setter n'est pas obligatoire, et il peut refuser une valeur absurde.", "public int getAge() {\n    return this.age;\n}\n\npublic void setAge(int age) {\n    if (age >= 0) {\n        this.age = age;\n    }\n}"],
 ["Relations entre classes", "Utilisation : une classe se sert d'une autre ponctuellement.\nAssociation : des objets sont liés durablement.\nAgrégation : un tout contient des parties qui peuvent vivre sans lui (voiture et roues).\nComposition : les parties disparaissent avec le tout (voiture et moteur dans le cours).\nHéritage : une classe est un cas particulier d'une autre."]
],
questions: [
 {q:"Qu'est-ce qu'un objet ?", choix:["Une instance d'une classe","Un type de données défini par des attributs","Une fonction d'une classe"], exp:"La classe est le type, l'objet en est une instance."},
 {q:"Comment appelle-t-on une donnée propre à un objet ?", choix:["Un attribut","Une méthode","Une classe"], exp:"L'attribut est une caractéristique de l'objet."},
 {q:"Quelle visibilité s'applique si on n'écrit aucun mot-clé ?", choix:["package","private","public"], exp:"C'est la visibilité par défaut, à éviter d'après le cours."},
 {q:"Que signifie # en UML ?", choix:["protected","private","public"], exp:"- private, ~ package, # protected, + public."},
 {q:"Quelle visibilité donner en priorité à un attribut ?", choix:["private","public","package"], exp:"C'est la base de l'encapsulation."},
 {q:"Quelle déclaration d'attribut est correcte ?", choix:["private double vitesseMax;","private vitesseMax double;","double private vitesseMax;"], exp:"Ordre : visibilité, type, nom en camelCase."},
 {q:"Quelle est la bonne écriture du getter de l'attribut String nom ?", choix:["public String getNom() { return this.nom; }","public void getNom() { return this.nom; }","public String getNom(String nom) { this.nom = nom; }"], exp:"Un getter n'a pas de paramètre et renvoie le type de l'attribut."},
 {q:"Que fait cette méthode ?", code:"public void setAge(int age) {\n    this.age = age;\n}", choix:["Elle range le paramètre dans l'attribut age de l'objet","Elle renvoie l'âge de l'objet","Elle range l'attribut dans le paramètre age"], exp:"this.age est l'attribut, age seul est le paramètre."},
 {q:"Qu'affiche ce code ?", code:"// Robot a un attribut private double x, avec getX et setX\nRobot a = new Robot();\nRobot b = new Robot();\na.setX(3);\nb.setX(5);\nSystem.out.println(a.getX());", choix:["3.0","5.0","3"], exp:"Chaque objet a ses propres attributs, et x est un double."},
 {q:"Qu'affiche ce code ?", code:"Robot a = new Robot();\nRobot b = a;\nb.setX(7);\nSystem.out.println(a.getX());", choix:["7.0","0.0","Une erreur de compilation"], exp:"a et b désignent le même objet."},
 {q:"Depuis une autre classe, que se passe-t-il ?", code:"Robot r = new Robot();\nr.x = 2.0;   // x est private", choix:["Erreur de compilation","x vaut 2.0","x reste à 0.0 sans erreur"], exp:"Un attribut private n'est pas accessible hors de sa classe : utiliser setX."},
 {q:"Écris une classe Robot avec un attribut privé nom (String), son getter et son setter.", corrige:"public class Robot {\n    private String nom;\n\n    public String getNom() {\n        return this.nom;\n    }\n\n    public void setNom(String nom) {\n        this.nom = nom;\n    }\n}", exp:"Vérifie les types, void sur le setter et this."},
 {q:"Écris une méthode publique deplacer qui ajoute dx à l'attribut x et dy à l'attribut y (des double).", corrige:"public void deplacer(double dx, double dy) {\n    this.x += dx;\n    this.y += dy;\n}", exp:"La méthode ne renvoie rien : void."}
]
});
