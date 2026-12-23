CHAPITRES[0].fiche.push(["Astuces","Classe : Majuscule. Attribut et méthode : camelCase. Constante : MAJUSCULES.\nUn getter renvoie un type, un setter est void."]);
CHAPITRES[1].fiche.push(["Astuces","== sur des objets compare les références : utilise equals pour les String.\nAvec this.x = x, sans this le paramètre s'affecte à lui-même.\nDernier indice d'un tableau : length - 1."]);
CHAPITRES.push({titre:"Aide-mémoire",questions:[],
fiche:[
["Ordre d'une déclaration","visibilité, static, final ou abstract, type, nom.","public static final int AGE_MAX = 30;"],
["static et final","static : un seul exemplaire pour la classe, pas de this dans une méthode static.\nfinal : attribut affecté une fois, méthode non redéfinissable, classe sans fille.\nInterdits : abstract avec final, private ou static (pour une méthode)."],
["Type déclaré et type réel","Le type déclaré décide ce qu'on peut appeler, le type réel décide quelle version s'exécute.","Animal a = new Chien(\"Rex\");\na.crier();               // version de Chien\n((Chien) a).rapporter(); // cast nécessaire"],
["Visibilité : qui accède ?","cl. = dans la classe. pack = même package. fille = classe fille d'un autre package. tous = partout.","            cl. pack fille tous\nprivate -   oui non  non   non\n(rien)  ~   oui oui  non   non\nprotected # oui oui  oui   non\npublic  +   oui oui  oui   oui"],
["Interfaces et redéfinition","Dans une interface, les méthodes sans corps sont public abstract et les attributs sont des constantes public static final. Pas de constructeur.\nUne méthode redéfinie garde la même signature, avec une visibilité égale ou plus large."],
["Lire un schéma UML","Souligné : static. Italique : abstract. Trait plein à triangle vide : extends. Pointillés à triangle vide : implements."],
["Fichiers et classes","Une classe de premier niveau est public ou sans mot-clé. Une seule classe public par fichier, du même nom."],
["Relecture avant de rendre","Points-virgules et accolades.\nTypes de retour, et aucun sur un constructeur.\nListes et tableaux créés avec new.\nimport présent.\nExceptions traitées ou annoncées.\nString avec guillemets doubles, char avec apostrophes."]
]});
