CHAPITRES.push({titre:"4. Exceptions et fichiers",
fiche:[
["Exceptions","Une exception est un objet. On l'attrape avec try / catch, ou on la délègue avec throws dans la signature. throw la lance. Une exception personnelle hérite d'Exception.","public class SoldeException extends Exception {\n    public SoldeException(String msg) { super(msg); }\n}\n\npublic void retirer(double s) throws SoldeException {\n    if (s > this.solde) {\n        throw new SoldeException(\"Solde insuffisant\");\n    }\n    this.solde -= s;\n}"],
["Ordre des catch","Du plus spécifique au plus général, sinon erreur de compilation. finally s'exécute avec ou sans exception."],
["Fichiers","File décrit un fichier ou un dossier (exists, isDirectory, mkdir, delete, length, listFiles). Reader / Writer : caractères. InputStream / OutputStream : octets. try-with-resources ferme automatiquement.","try (BufferedReader br = new BufferedReader(new FileReader(\"a.txt\"))) {\n    String ligne;\n    while ((ligne = br.readLine()) != null) {\n        System.out.println(ligne);\n    }\n} catch (IOException e) {\n    System.out.println(e.getMessage());\n}"],
["Astuces","throw = action, throws = annonce.\nreadLine renvoie null à la fin du fichier.\nLes RuntimeException (NullPointerException...) n'obligent pas à écrire catch ni throws."]
],
questions:[
{q:"Quel mot-clé lance une exception ?",choix:["throw","throws","catch"],exp:"throws annonce dans la signature."},
{q:"Qu'affiche ce code ?",code:"try {\n    System.out.print(\"A\");\n    int x = 1 / 0;\n    System.out.print(\"B\");\n} catch (ArithmeticException e) {\n    System.out.print(\"C\");\n} finally {\n    System.out.print(\"D\");\n}",choix:["ACD","ABCD","AC"],exp:"B est sauté, finally passe toujours."},
{q:"Quel ordre de catch compile ?",choix:["FileNotFoundException puis IOException","IOException puis FileNotFoundException","Exception puis IOException"],exp:"Spécifique d'abord."},
{q:"Que garantit try-with-resources ?",choix:["La fermeture automatique des ressources","Qu'aucune exception ne se produit","La création du fichier lu"],exp:"close() est appelé."},
{q:"Quelles classes lisent ou écrivent des caractères ?",n:2,choix:["FileReader","BufferedWriter","InputStream","OutputStream"],exp:"Les Stream traitent des octets."},
{q:"Écris le code qui écrit « Bonjour » dans salut.txt, avec try-with-resources.",corrige:"try (BufferedWriter bw = new BufferedWriter(new FileWriter(\"salut.txt\"))) {\n    bw.write(\"Bonjour\");\n} catch (IOException e) {\n    System.out.println(e.getMessage());\n}",exp:"Pas de close() à écrire."}
]});
