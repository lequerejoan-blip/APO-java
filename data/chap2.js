CHAPITRES.push({
titre: "2. Constructeurs, types, collections",
fiche: [
 ["Le constructeur", "Il crée l'objet quand on écrit new. Il porte le nom de la classe et n'a aucun type de retour (même pas void). Bonne pratique : initialiser tous les attributs. On peut en écrire plusieurs, avec des paramètres différents.", "public class Voiture {\n    private String immat;\n    private int km;\n\n    public Voiture(String immat) {\n        this.immat = immat;\n        this.km = 0;\n    }\n\n    public Voiture(String immat, int km) {\n        this.immat = immat;\n        this.km = km;\n    }\n}"],
 ["Types primitifs et objets", "Primitifs : byte, short, int, long, float, double, char, boolean. La méthode reçoit une copie de la valeur.\nObjets (String, Robot...) : la variable contient une référence. La méthode reçoit une copie de cette référence : elle peut modifier l'objet, mais pas faire pointer la variable de l'appelant vers un autre objet. Le cours dit « passage par référence »."],
 ["Tableau ou ArrayList", "Tableau : taille fixe. length sans parenthèses, indices à partir de 0.\nArrayList : taille variable. add, get, set, remove, size().", "int[] notes = new int[3];\nnotes[0] = 12;\n\nArrayList<String> noms = new ArrayList<>();  // import java.util.ArrayList;\nnoms.add(\"Ada\");\nString premier = noms.get(0);"],
 ["Les boucles", "for : quand on a besoin de l'indice. for each : pour lire chaque élément. while : tant qu'une condition est vraie. do while : au moins un passage.", "for (int i = 0; i < notes.length; i++) { }\nfor (String n : noms) { }\nwhile (x < 10) { x++; }"],
 ["Du diagramme au code", "Cardinalité 1 : un attribut objet. Multiple fixe : un tableau. Multiple variable : une ArrayList."],
 ["Tests", "== compare, = affecte. && : et, || : ou, ! : non. Entre deux int, / donne un entier et % le reste.\nswitch : avec « case x: », sans break on continue dans le cas suivant. Avec « case x -> », pas de break.\nPour comparer le texte de deux String, utiliser equals.", "switch (i) {\n    case 3, 4 -> System.out.println(\"Trois ou quatre\");\n    default -> System.out.println(\"Autre\");\n}"]
],
questions: [
 {q:"Quel est le bon constructeur de la classe Chien ?", choix:["public Chien(String nom) { this.nom = nom; }","public void Chien(String nom) { this.nom = nom; }","public chien(String nom) { this.nom = nom; }"], exp:"Même nom que la classe, majuscule comprise, et pas de type de retour."},
 {q:"Qu'affiche ce code ?", code:"static void f(int n) { n = 99; }\n\nint a = 5;\nf(a);\nSystem.out.println(a);", choix:["5","99","0"], exp:"f ne modifie que sa copie."},
 {q:"Qu'affiche ce code ?", code:"static void f(int[] t) { t[0] = 99; }\n\nint[] a = {5, 6};\nf(a);\nSystem.out.println(a[0]);", choix:["99","5","6"], exp:"La méthode reçoit une référence vers le même tableau."},
 {q:"Qu'affiche ce code ?", code:"int s = 0;\nfor (int i = 1; i < 4; i++) {\n    s += i;\n}\nSystem.out.println(s);", choix:["6","10","3"], exp:"i vaut 1, 2 puis 3."},
 {q:"Qu'affiche ce code ?", code:"System.out.println(7 / 2 + \" \" + 7 % 2);", choix:["3 1","3.5 1","3 0"], exp:"Division entière puis reste."},
 {q:"Qu'affiche ce code ?", code:"int i = 3;\nswitch (i) {\n    case 3: System.out.print(\"A\");\n    case 4: System.out.print(\"B\"); break;\n    default: System.out.print(\"C\");\n}", choix:["AB","A","ABC"], exp:"Sans break après A, on continue dans le cas 4."},
 {q:"Comment obtient-on le nombre d'éléments d'une ArrayList l ?", choix:["l.size()","l.length","l.length()"], exp:"length est pour les tableaux, length() pour les String."},
 {q:"Quel type primitif occupe 8 octets ?", choix:["long","int","float"], exp:"long et double occupent 8 octets."},
 {q:"Une relation de cardinalité variable (*) devient :", choix:["un attribut ArrayList","un tableau de taille fixe","un unique objet"], exp:"La liste grandit et rétrécit."},
 {q:"Écris une méthode somme qui reçoit un int[] et renvoie la somme (avec un for each).", corrige:"public int somme(int[] t) {\n    int total = 0;\n    for (int v : t) {\n        total += v;\n    }\n    return total;\n}", exp:"Initialise total et renvoie-le après la boucle."},
 {q:"Écris une classe Coffre avec une ArrayList de String, un constructeur, et une méthode ajouter.", corrige:"import java.util.ArrayList;\n\npublic class Coffre {\n    private ArrayList<String> objets;\n\n    public Coffre() {\n        this.objets = new ArrayList<>();\n    }\n\n    public void ajouter(String o) {\n        this.objets.add(o);\n    }\n}", exp:"N'oublie pas de créer la liste dans le constructeur."}
]
});
