CHAPITRES.push({titre:"7. Architecture et patterns",
fiche:[
["NULL et JDBC","Un objet lu vaut null, un primitif vaut 0 : vérifier avec rs.wasNull() juste après. Écrire NULL : setNull."],
["Packages et couches","Package en minuscules, déclaré en première ligne. Il range, crée un espace de noms et aide l'encapsulation.\n3 couches : IHM, Services (métier), Données (DAL). Le métier ignore l'IHM et le SGBD."],
["Design patterns","Adapter : fait le pont entre la cible attendue et un service existant.\nStrategy : plusieurs algorithmes interchangeables derrière une même méthode.\nCommand : une action devient un objet (executer) ; l'Invoker la déclenche, le Receiver fait le travail. Remplace un gros switch.","interface Action { void executer(); }"],
["Clavier","Scanner : tout flux ; après nextInt(), appeler nextLine(). Console (System.console()) : readLine, readPassword ; souvent null dans un IDE."]
],
questions:[
{q:"Pattern pour choisir entre plusieurs modes de paiement ?",choix:["Strategy","Adapter","Command"],exp:"Même besoin, plusieurs algorithmes."},
{q:"InputStreamReader est un exemple de :",choix:["Adapter","Strategy","Command"],exp:"Il adapte des octets en caractères."},
{q:"Dans Command, qui déclenche l'action sans savoir ce qu'elle fait ?",choix:["L'Invoker","Le Receiver","Le Client"],exp:"Le Client assemble, le Receiver travaille."},
{q:"Quelles sont les trois couches proposées ?",n:3,choix:["IHM","Services","Données","Compilation","Réseau"],exp:"IHM, métier, accès aux données."},
{q:"rs.getInt lit une colonne NULL. Que renvoie-t-il ?",choix:["0","null","Une exception"],exp:"Puis wasNull() renvoie true."}
]});
