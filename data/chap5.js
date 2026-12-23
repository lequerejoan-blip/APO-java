CHAPITRES.push({titre:"5. Threads",
fiche:[
["Créer et lancer","Soit extends Thread, soit implements Runnable puis new Thread(objet). On écrit run() mais on appelle start(). Appeler run() ne crée aucun thread.","Thread t = new Thread(new Client(banque, 1, 100));\nt.start();\nt.join();   // attendre la fin (InterruptedException)"],
["États","NEW, RUNNABLE, BLOCKED (moniteur occupé), WAITING (wait, join), TIMED_WAITING (sleep), TERMINATED (ne redémarre pas)."],
["synchronized","Lire puis écrire n'est pas atomique : des mises à jour se perdent. synchronized : un seul thread à la fois détient le verrou de l'objet.","public synchronized void deposer(int m) {\n    this.solde += m;\n}"],
["wait et notify","Uniquement avec le verrou. wait() libère le verrou et attend. notify / notifyAll réveillent mais ne libèrent PAS le verrou : il est rendu à la sortie du bloc synchronized (une diapo dit l'inverse pour notify). Toujours attendre dans un while.","public synchronized void retirer() throws InterruptedException {\n    while (nb == 0) {\n        wait();\n    }\n    nb--;\n    notifyAll();\n}"],
["Problèmes et réseau","Interblocage : attente en cercle. Famine : toujours devancé. Livelock : on s'agite sans avancer. Des essais réussis ne prouvent pas la correction.\nServeur : un ServerSocket écoute un port, une Socket et un thread par client."]
],
questions:[
{q:"Que fait t.run() ?",choix:["Exécute run dans le thread courant","Crée un nouveau thread","Attend la fin de t"],exp:"Seul start crée un thread."},
{q:"Deux threads font chacun 1000 fois solde++ sans synchronized. Résultat ?",choix:["Au plus 2000, parfois moins","Toujours 2000","Toujours 1000"],exp:"Des mises à jour peuvent être perdues."},
{q:"Quelles affirmations sont vraies ?",n:2,choix:["wait libère le verrou","sleep garde les verrous détenus","notifyAll libère immédiatement le verrou","yield garantit qu'un autre thread s'exécute"],exp:"yield n'est qu'une suggestion."},
{q:"Pourquoi Runnable plutôt que Thread ?",choix:["La classe peut hériter d'une autre","run devient inutile","Les accès sont synchronisés"],exp:"Héritage simple en Java."},
{q:"Un thread bloqué à l'entrée d'une méthode synchronized est :",choix:["BLOCKED","WAITING","NEW"],exp:"Il attend le moniteur."},
{q:"Écris un Runnable qui affiche 1 à 3, puis lance-le et attends sa fin.",corrige:"public class Compte implements Runnable {\n    @Override\n    public void run() {\n        for (int i = 1; i <= 3; i++) {\n            System.out.println(i);\n        }\n    }\n}\n\n// dans main(...) throws InterruptedException\nThread t = new Thread(new Compte());\nt.start();\nt.join();",exp:"start puis join."}
]});
