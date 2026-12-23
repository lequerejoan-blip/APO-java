CHAPITRES.push({titre:"3. Héritage et interfaces",
fiche:[
["Héritage","class Fille extends Mere : « Fille est une Mere ». Une seule classe mère. Les attributs private de la mère existent mais passent par ses getters. Le constructeur de la mère s'appelle avec super(...), en première ligne.","public class Chien extends Animal {\n    public Chien(String nom) {\n        super(nom);\n    }\n\n    @Override\n    public String toString() {\n        return \"Chien \" + this.nom;   // nom protected\n    }\n}"],
["Redéfinir ou surcharger","Redéfinition : classe fille, même nom et mêmes paramètres. Surcharge : même nom, paramètres différents. Polymorphisme : c'est l'objet réel qui décide de la méthode exécutée.\ninstanceof est vrai pour la classe réelle et ses superclasses."],
["Abstraite ou interface","abstract class : modèle incomplet, pas de new ; peut avoir attributs et constructeur. Interface : une capacité (PeutVoler), implements, plusieurs possibles. Une classe concrète doit écrire toutes les méthodes abstraites. (Java permet aussi des méthodes default et static dans une interface.)","abstract class Forme {\n    public abstract double aire();   // pas d'accolades\n}\ninterface PeutVoler { void voler(); }"],
["Navigabilité","Flèche A → B : A a besoin de B. Seul A reçoit un attribut de type B."],
["Astuces","Ordre : extends avant implements.\nMets @Override : le compilateur détecte une faute dans la signature.\nUne méthode d'interface est public : écris public dans la classe."]
],
questions:[
{q:"Quelle déclaration est correcte ?",choix:["class C extends M implements I, J","class C implements I extends M","class C extends M, N"],exp:"Une seule mère, puis les interfaces."},
{q:"Qu'affiche ce code ?",code:"class A { void f() { System.out.print(\"A\"); } }\nclass B extends A { @Override void f() { System.out.print(\"B\"); } }\n\nA x = new B();\nx.f();",choix:["B","A","Erreur de compilation"],exp:"L'objet réel est un B."},
{q:"Quelles affirmations sur une classe abstraite sont vraies ?",n:2,choix:["On ne peut pas l'instancier","Elle peut avoir un constructeur","Toutes ses méthodes sont forcément abstraites","Une classe peut en hériter de plusieurs"],exp:"Le constructeur est appelé par super."},
{q:"Si v référence un Avion (sous-classe de Vehicule), lesquels sont vrais ?",n:2,choix:["v instanceof Avion","v instanceof Vehicule","v.getClass().getSimpleName() renvoie \"Vehicule\""],exp:"getSimpleName donne la classe réelle."},
{q:"void f(int a) et void f(String a) dans la même classe, c'est :",choix:["Une surcharge","Une redéfinition","Une erreur"],exp:"Paramètres différents."},
{q:"Écris l'interface Deplacable (méthode deplacer(int dx)) et une classe Pion qui l'implémente.",corrige:"public interface Deplacable {\n    void deplacer(int dx);\n}\n\npublic class Pion implements Deplacable {\n    private int x;\n\n    @Override\n    public void deplacer(int dx) {\n        this.x += dx;\n    }\n}",exp:"public obligatoire dans Pion."}
]});
