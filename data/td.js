// TD1 à TD4. Pour les QCM, la PREMIÈRE réponse de "choix" est la bonne ;
// s'il y a "n", les n premières réponses sont bonnes (l'ordre est mélangé à l'affichage).

CHAPITRES.push({titre:"TD1 Rectangle",
fiche:[
["Ce qu'on construit","Point (x, y) et Rectangle : un coin supérieur gauche (un Point), une largeur, une hauteur et un numéro unique. Le Rectangle crée son propre Point."],
["static : le numéro unique","prochainNumero est partagé par toute la classe, numero est propre à chaque rectangle.",`private static int prochainNumero = 1;
private int numero;

// dans le constructeur
this.numero = Rectangle.prochainNumero;
Rectangle.prochainNumero++;`],
["Plusieurs constructeurs et this(...)","this(...) appelle un autre constructeur de la même classe. Il doit être la première instruction : on n'écrit l'initialisation qu'une fois.",`public Rectangle(int x, int y, int largeur, int hauteur) {
    this();
    this.coin.setCoordonnees(x, y);
    this.setLargeur(largeur);
    this.setHauteur(hauteur);
}`],
["final sur un objet","private final Point coin; : on ne peut plus remplacer le Point, mais on peut toujours modifier ses coordonnées."],
["Setter qui contrôle","Une valeur invalide est ignorée.",`public void setHauteur(int h) {
    if (h > 0) {
        this.hauteur = h;
    }
}`],
["toString et main","println(objet) appelle toString(). Sans redéfinition, on obtient le nom de la classe suivi de @ et d'un code peu lisible.\nmain est static : elle s'exécute avant qu'aucun objet n'existe. Le sujet dit « une seule main par projet » ; le TD4 en a pourtant deux (Main et MainCommand). On en lance une à la fois.",`public static void main(String[] args)`]
],
questions:[
{q:"Combien d'exemplaires d'un attribut static existe-t-il ?",choix:["Un seul, partagé par la classe","Un par objet","Un par constructeur"],exp:"static appartient à la classe."},
{q:"Qu'affiche ce code ?",code:`class R {
    private static int prochain = 1;
    private int numero;
    R() { numero = prochain; prochain++; }
    int getNumero() { return numero; }
}

R a = new R();
R b = new R();
System.out.println(a.getNumero() + " " + b.getNumero());`,choix:["1 2","2 2","1 1"],exp:"Le compteur est commun, le numéro est propre à chaque objet."},
{q:"Que fait this(); en première ligne d'un constructeur ?",choix:["Il appelle un autre constructeur de la même classe","Il appelle le constructeur de la classe mère","Il crée un second objet"],exp:"Pour la classe mère, c'est super()."},
{q:"Avec private final Point coin; dans Rectangle, qu'est-ce qui est permis dans une méthode ?",choix:["coin.setX(4);","coin = new Point(4, 0);","coin = null;"],exp:"final bloque la réaffectation, pas la modification de l'objet."},
{q:"estDedans(int, int), estDedans(Point) et estDedans(Rectangle) illustrent :",choix:["La surcharge","La redéfinition","L'héritage"],exp:"Même nom, paramètres différents."},
{q:"setHauteur n'accepte que les valeurs > 0. Qu'affiche ce code ?",code:`Rectangle r = new Rectangle();  // hauteur 5 par défaut
r.setHauteur(-3);
System.out.println(r.getHauteur());`,choix:["5","-3","0"],exp:"La valeur invalide est ignorée."},
{q:"Écris calculerSurface et calculerPerimetre (attributs int largeur et hauteur).",corrige:`public int calculerSurface() {
    return this.largeur * this.hauteur;
}

public int calculerPerimetre() {
    return 2 * this.largeur + 2 * this.hauteur;
}`,exp:"Deux méthodes sans paramètre qui renvoient un int."},
{q:"Écris estDedans(int x, int y), bords compris (attributs Point coin, int largeur, int hauteur ; y augmente à partir du coin, comme au TD).",corrige:`public boolean estDedans(int x, int y) {
    return x >= this.coin.getX() && x <= this.coin.getX() + this.largeur
        && y >= this.coin.getY() && y <= this.coin.getY() + this.hauteur;
}`,exp:"Quatre conditions reliées par &&."}
]});

CHAPITRES.push({titre:"TD2 Parking",
fiche:[
["Du besoin aux classes","Les noms du sujet donnent les classes, les verbes les méthodes. « Est un » donne un héritage, « plusieurs » donne une ArrayList.\nParking, GestionnaireParking, Proprietaire, Abonnement, Vehicule (Voiture, Moto), Barriere (BarriereEntree, BarriereSortie)."],
["Qui connaît qui","Parking : listes de barrières, d'abonnements, de voitures et de motos présentes.\nAbonnement : son véhicule et son parking.\nVehicule : son propriétaire et son abonnement.\nProprietaire : sa liste de véhicules."],
["Héritage et abstraction","La classe mère regroupe ce qui est commun et impose la méthode à écrire.",`public abstract class Barriere {
    protected String identifiant;
    protected Parking parking;

    public Barriere(String id, Parking parking) {
        this.identifiant = id;
        this.parking = parking;
    }

    public abstract int gererPassageVehicule(String immat);
}

public class BarriereEntree extends Barriere {
    public BarriereEntree(String id, Parking parking) {
        super(id, parking);
    }

    @Override
    public int gererPassageVehicule(String immat) {
        return this.parking.gererEntree(immat) ? 1 : 0;
    }
}`],
["Polymorphisme et délégation","getBarriere(id) renvoie une Barriere ; c'est la classe réelle qui décide de la méthode exécutée. La barrière délègue le travail au parking, qui la crée avec new BarriereEntree(id, this)."],
["Codes de retour","Entrée : 1 autorisée, 0 refusée, -1 hors service.\nSortie : 1 abonnement valide, 2 abonnement dépassé, 0 véhicule absent, -1 hors service."],
["Chercher dans une liste","On s'arrête dès qu'on a trouvé ; on renvoie null sinon.",`for (Barriere b : this.listeBarrieres) {
    if (b.getIdentifiant().equals(id)) {
        return b;
    }
}
return null;`],
["Supprimer en parcourant","Retirer un élément d'une liste pendant un for each peut lever une ConcurrentModificationException. Au TD, on note d'abord les abonnements terminés dans une seconde liste, puis on les retire."]
],
questions:[
{q:"Pourquoi Vehicule est-elle abstraite ?",choix:["Un véhicule est toujours une voiture ou une moto : on n'en crée pas « tout court »","Pour lui interdire d'avoir des attributs","Pour empêcher Voiture de redéfinir ses méthodes"],exp:"Elle peut avoir attributs et constructeur, mais pas de new."},
{q:"Quelles écritures compilent ?",n:2,choix:["Vehicule v = new Moto(\"ZY-001-FR\");","ArrayList<Vehicule> liste = new ArrayList<>();","Vehicule v = new Vehicule(\"ZZ-001-FR\");","Moto m = new Voiture(\"ZZ-001-FR\");"],exp:"Vehicule est abstraite, et une Voiture n'est pas une Moto."},
{q:"Dans le constructeur de BarriereEntree, comment appeler celui de Barriere ?",choix:["super(identifiant, parking);","this(identifiant, parking);","Barriere(identifiant, parking);"],exp:"super(...) en première ligne."},
{q:"park.getBarriere(\"B1\").gererPassageVehicule(immat) : quelle méthode s'exécute ?",choix:["Celle de la classe réelle de la barrière","Celle écrite dans Barriere","Celle d'entrée puis celle de sortie"],exp:"Polymorphisme."},
{q:"Que renvoie une barrière hors service ?",choix:["-1","0","2"],exp:"-1 à l'entrée comme à la sortie."},
{q:"Comment comparer deux immatriculations de type String ?",choix:["a.equals(b)","a == b","a = b"],exp:"== compare les références."},
{q:"Qu'affiche ce code ?",code:`class Vehicule {
    @Override
    public String toString() { return "#Vehicule# AB"; }
}
class Moto extends Vehicule {
    @Override
    public String toString() {
        return super.toString().replaceAll("#Vehicule#", "Moto");
    }
}

Vehicule v = new Moto();
System.out.println(v);`,choix:["Moto AB","#Vehicule# AB","Vehicule AB"],exp:"toString de Moto reprend celui de la mère et remplace le mot."},
{q:"Écris la classe abstraite Vehicule (immatriculation, constructeur, getter), puis la classe Moto.",corrige:`public abstract class Vehicule {
    protected String immatriculation;

    public Vehicule(String immatriculation) {
        this.immatriculation = immatriculation;
    }

    public String getImmatriculation() {
        return this.immatriculation;
    }
}

public class Moto extends Vehicule {
    public Moto(String immatriculation) {
        super(immatriculation);
    }
}`,exp:"En pratique, une classe publique par fichier."},
{q:"Écris getNbMotos(), qui compte les motos d'un attribut ArrayList<Vehicule> vehicules.",corrige:`public int getNbMotos() {
    int nb = 0;
    for (Vehicule v : this.vehicules) {
        if (v instanceof Moto) {
            nb++;
        }
    }
    return nb;
}`,exp:"Parcours, test instanceof, compteur."}
]});

CHAPITRES.push({titre:"TD3 Tickets",
fiche:[
["Les quatre classes","Ticket : un passage (attributs final). JournalTickets : le compteur et le fichier. Borne implements Runnable : le travail d'une entrée. Main : prépare, lance, attend, relit."],
["Démarrer puis attendre","On démarre les deux threads avant d'attendre leur fin.",`Thread tA = new Thread(borneA, "Borne A");
Thread tB = new Thread(borneB, "Borne B");
tA.start();
tB.start();
tA.join();
tB.join();`],
["Protéger l'objet partagé","Numéro, écriture et incrément forment un tout. synchronized n'est efficace que parce que les deux bornes ont le même journal. La pause est hors de la méthode : le verrou est libre pendant ce temps.",`public synchronized Ticket enregistrer(String borne, String immat)
        throws IOException`],
["Ajouter à un fichier","true ajoute à la suite, false (ou rien) remplace le contenu.",`try (BufferedWriter f = new BufferedWriter(new FileWriter(nom, true))) {
    f.write(ticket.toLigne());
    f.newLine();
}`],
["Exceptions dans run()","run() de Runnable ne déclare pas d'exception : IOException et InterruptedException se traitent sur place. Après une interruption : Thread.currentThread().interrupt(); puis return."],
["Ordre d'affichage","L'ordre A/B n'est pas garanti, et la console peut différer du fichier. Le fichier fait foi."]
],
questions:[
{q:"Qu'affiche ce code ?",code:`System.out.println(1 + 2 + ";" + 1 + 2);`,choix:["3;12","3;3","12;12"],exp:"Lecture de gauche à droite : après la première chaîne, + colle du texte."},
{q:"Pourquoi les deux bornes partagent-elles le même JournalTickets ?",choix:["Pour avoir un seul compteur et un seul verrou","Pour que A passe toujours avant B","Pour que les bornes n'aient plus besoin de threads"],exp:"Deux journaux donneraient des numéros en double."},
{q:"Avec borneA.run(); borneB.run(); que se passe-t-il ?",choix:["B commence quand A a fini","A et B s'exécutent en parallèle","Seul le travail de B est exécuté"],exp:"Ce sont des appels de méthode ordinaires."},
{q:"Quelles affirmations sont vraies ?",n:2,choix:["join() fait attendre le thread appelant","Thread.sleep(500) suspend le thread courant","Démarrer A avant B garantit que A écrit en premier","La pause de 500 ms garde le verrou du journal"],exp:"L'ordre d'exécution des threads n'est pas imposé."},
{q:"L'écriture lève une IOException dans enregistrer. Que devient prochainNumero++ ?",choix:["Il n'est pas exécuté","Il est exécuté avant de quitter","Il est exécuté deux fois"],exp:"L'exception fait quitter la méthode."},
{q:"Écris toLigne() de Ticket, au format 1;A;AA-001-AA (attributs numero, borne, immatriculation).",corrige:`public String toLigne() {
    return this.numero + ";" + this.borne + ";" + this.immatriculation;
}`,exp:"Pas de retour à la ligne : c'est le journal qui l'ajoute."},
{q:"Écris une classe Compteur avec une méthode synchronisée suivant() qui renvoie 1, puis 2, puis 3...",corrige:`public class Compteur {
    private int prochain = 1;

    public synchronized int suivant() {
        int numero = this.prochain;
        this.prochain++;
        return numero;
    }
}`,exp:"Lire et incrémenter sous le même verrou."}
]});

CHAPITRES.push({titre:"TD4 Chefs",
fiche:[
["Trois couches","bdchefs_ihm_console : l'interface, qui ne connaît que les services.\nbdchefs_gestion : les services, qui valident puis appellent les données.\nbdchefs_dal : la base de données."],
["Strategy : le mot de passe","Une interface, trois façons interchangeables : console, fichier, variable d'environnement (System.getenv).",`public interface SourceMotDePasse {
    String obtenirMotDePasse();
}

try (ConnexionBD c = new ConnexionBD(nomBD, compte, source, false)) {
    // ConnexionBD implements Closeable
}`],
["SELECT","prepareStatement, set..., executeQuery, puis next() avant de lire.",`try (PreparedStatement ps = connexionBD.preparerRequete(sql)) {
    ps.setInt(1, id);
    try (ResultSet rs = ps.executeQuery()) {
        if (rs.next()) {
            System.out.println(rs.getString("nom"));
        }
    }
} catch (SQLException e) {
    throw new ExceptionBD(e.getMessage());
}`],
["Affichage générique","Les métadonnées donnent le nombre et le nom des colonnes (numérotées à partir de 1).",`ResultSetMetaData meta = rs.getMetaData();
for (int i = 1; i <= meta.getColumnCount(); i++) {
    System.out.print(meta.getColumnLabel(i) + ";");
}`],
["Transaction","Supprimer la composition puis la recette (clé étrangère) : tout ou rien.",`connexion.setAutoCommit(false);
try {
    // les deux DELETE
    connexion.commit();
} catch (SQLException e) {
    connexion.rollback();
} finally {
    connexion.setAutoCommit(true);
}`],
["Une exception par couche","SQLException devient ExceptionBD (données), puis ExceptionGestion (services), qui garde la cause. L'IHM ignore tout de la base."],
["Command","Commande : l'interface (getLibelle, executer).\nCommandeService : classe abstraite qui regroupe le commun.\nMenuConsole : Invoker. ServiceRecettes : Receiver. MainCommand : Client, qui assemble le tout.",`this.commandes.get(iChoix - 1).executer();`],
["Saisie robuste","On lit du texte, on convertit, on redemande en cas d'erreur.",`while (true) {
    try {
        return Integer.parseInt(scanner.nextLine().trim());
    } catch (NumberFormatException e) {
        System.out.println("Veuillez saisir un entier.");
    }
}`]
],
questions:[
{q:"Quelle couche vérifie qu'une recette est prévue pour 1 à 99 personnes ?",choix:["Les services","L'IHM","Les données"],exp:"ServiceRecettes applique les règles métier."},
{q:"L'interface SourceMotDePasse et ses trois classes illustrent :",choix:["Strategy","Command","Adapter"],exp:"Des algorithmes interchangeables."},
{q:"CommandeService est abstraite, implémente Commande et n'écrit pas executer(). Résultat ?",choix:["C'est permis : les classes filles concrètes doivent l'écrire","Erreur de compilation","executer() devient facultative pour les filles"],exp:"Une classe abstraite peut laisser des méthodes à ses filles."},
{q:"Qui est le Receiver dans le TD4 ?",choix:["ServiceRecettes","MenuConsole","MainCommand"],exp:"C'est lui qui sait faire le travail."},
{q:"Pourquoi supprimer une recette dans une transaction ?",choix:["Pour que les deux suppressions réussissent ensemble ou pas du tout","Pour que la requête soit plus courte","Pour fermer la connexion automatiquement"],exp:"commit ou rollback."},
{q:"Que renvoie console.readPassword(...) ?",choix:["Un char[]","Un String","Un int"],exp:"Au TD : new String(...) pour le convertir."},
{q:"Lesquels peuvent être déclarés dans les parenthèses d'un try-with-resources ?",n:3,choix:["Un PreparedStatement","Un ResultSet","Une ConnexionBD qui implémente Closeable","Un int"],exp:"Il faut un objet que Java sait fermer."},
{q:"Qu'affiche ce code ?",code:`try {
    int n = Integer.parseInt("douze");
    System.out.print(n);
} catch (NumberFormatException e) {
    System.out.print("Erreur");
}`,choix:["Erreur","12","douze"],exp:"parseInt ne lit que des chiffres."},
{q:"Écris une méthode qui affiche plat_designation de la vue vw_Recettes pour un idRecette donné.",corrige:`public void afficherPlat(int id) throws ExceptionBD {
    String sql = "SELECT plat_designation FROM public.vw_Recettes WHERE idRecette = ?";
    try (PreparedStatement ps = this.connexionBD.preparerRequete(sql)) {
        ps.setInt(1, id);
        try (ResultSet rs = ps.executeQuery()) {
            if (rs.next()) {
                System.out.println(rs.getString("plat_designation"));
            }
        }
    } catch (SQLException e) {
        throw new ExceptionBD(e.getMessage());
    }
}`,exp:"Paramètre ?, next() avant lecture, ExceptionBD en sortie."},
{q:"Écris une commande CommandeBonjour qui implémente Commande (getLibelle et executer).",corrige:`public class CommandeBonjour implements Commande {
    @Override
    public String getLibelle() {
        return "Dire bonjour";
    }

    @Override
    public void executer() throws ExceptionGestion {
        System.out.println("Bonjour");
    }
}`,exp:"Les deux méthodes sont public."}
]});
