CHAPITRES.push({titre:"6. Bases de données (JDBC)",
fiche:[
["Connexion","API java.sql et un driver propre au SGBD (ici PostgreSQL, port 5432).","String url = \"jdbc:postgresql://serveur:5432/mabase\";\ntry (Connection c = DriverManager.getConnection(url, user, mdp)) { }"],
["Statement ou PreparedStatement","PreparedStatement : paramètres ? typés, numérotés à partir de 1, plan réutilisé, protège des injections SQL. Statement : texte assemblé, analysé à chaque valeur.","PreparedStatement ps = c.prepareStatement(\n    \"SELECT nom FROM users WHERE id = ?\");\nps.setInt(1, 42);\ntry (ResultSet rs = ps.executeQuery()) {\n    while (rs.next()) {\n        System.out.println(rs.getString(\"nom\"));\n    }\n}"],
["Exécuter","executeQuery : SELECT, renvoie un ResultSet. executeUpdate : INSERT, UPDATE, DELETE, renvoie le nombre de lignes. execute : renvoie un boolean, puis getUpdateCount."],
["Transactions","autocommit vaut true par défaut. Tout ou rien :","c.setAutoCommit(false);\ntry {\n    // requêtes\n    c.commit();\n} catch (SQLException e) {\n    c.rollback();\n} finally {\n    c.setAutoCommit(true);\n}"],
["Astuces","Appelle next() avant de lire.\nIndices JDBC à partir de 1, tableaux Java à partir de 0.\nAvec PostgreSQL, lire par lots (setFetchSize) exige autocommit à false."]
],
questions:[
{q:"Quel est le premier indice d'un paramètre ? ?",choix:["1","0","-1"],exp:"JDBC compte à partir de 1."},
{q:"Quels sont les avantages du PreparedStatement ?",n:2,choix:["Protège des injections SQL","Typage des paramètres","Plan d'exécution recalculé à chaque valeur","Pas besoin de connexion"],exp:"Le plan est réutilisé."},
{q:"Que fait c.rollback() ?",choix:["Annule la transaction","La valide","Ferme la connexion"],exp:"commit valide."},
{q:"Quelle méthode pour un SELECT ?",choix:["executeQuery()","executeUpdate()","commit()"],exp:"Elle renvoie un ResultSet."},
{q:"Écris l'insertion d'un nom dans la table users avec un PreparedStatement (connexion c).",corrige:"try (PreparedStatement ps = c.prepareStatement(\n        \"INSERT INTO users(nom) VALUES (?)\")) {\n    ps.setString(1, nom);\n    ps.executeUpdate();\n}",exp:"Jamais de concaténation de la valeur."}
]});
