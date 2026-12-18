/* Rise Again — contenu intégré (fonctionne hors ligne). Anglais américain de tous les jours.
   Palier (tier) : 1 = premiers mots, 2 = phrases simples, 3 = quotidien, 4 = conversation, 5 = aisance. */
window.RA_TOPICS = [
 ["intro","Se présenter"],["school","À l'école, entre camarades"],["food","Restaurant et café"],
 ["friends","Amis et sorties"],["shop","Courses et magasins"],["move","Transport et directions"],
 ["tech","Informatique et recherche"],["work","Travail et réunions"],["phone","Téléphone et messages"],
 ["travel","Voyage et aéroport"],["small","Petite discussion (small talk)"],["slang","Expressions américaines"]
];

/* [palier, thème, anglais, français, prononciation à la française, logique] */
window.RA_PHRASES = [
 [1,"intro","Hi, I'm Karim.","Salut, je suis Karim.","haï, aïm Karim","I'm = I am (je suis). Les Américains contractent presque toujours : I'm plutôt que I am."],
 [1,"intro","Nice to meet you.","Enchanté.","naïs tou mit you","Mot à mot : « agréable de te rencontrer ». On répond souvent : Nice to meet you too."],
 [1,"intro","I'm from Cameroon.","Je viens du Cameroun.","aïm from ka-meu-roun","Sujet + am + from + pays. L'anglais dit « je suis de » au lieu de « je viens de »."],
 [1,"intro","I'm a student.","Je suis étudiant.","aïm eu stou-deunt","Devant un métier, l'anglais met toujours a : I'm a student, jamais I'm student."],
 [2,"intro","I'm twenty-two years old.","J'ai vingt-deux ans.","aïm touen-ti tou yirz ôld","Piège : pour l'âge, l'anglais utilise be (être), pas have. On dit « je suis 22 ans vieux »."],
 [2,"intro","I study computer science.","J'étudie l'informatique.","aï steu-di keum-piou-teur saï-euns","Computer science = informatique. Pas de the devant une matière en général."],
 [3,"intro","I've been learning English for a month.","J'apprends l'anglais depuis un mois.","aïv bin leur-ning ing-glich for eu meunth","Pour une action qui dure encore, l'anglais utilise have been + -ing, et for pour la durée (depuis)."],
 [4,"intro","I'm still working on my English, so bear with me.","Je travaille encore mon anglais, alors sois patient avec moi.","aïm stil weur-king on maï ing-glich, sô bèr wiz mi","Bear with me = sois patient avec moi. Phrase très utile face à un natif."],

 [1,"school","Can I sit here?","Je peux m'asseoir ici ?","kèn aï sit hir","Pour une question, le verbe can passe devant le sujet : Can I… ? (Je peux… ?)"],
 [1,"school","What's your name?","Comment tu t'appelles ?","ouats yor néïm","Mot à mot : « Quel est ton nom ? ». What's = What is."],
 [2,"school","Did you do the homework?","Tu as fait les devoirs ?","did you dou ze hôm-weurk","Question au passé : Did + sujet + verbe à la base (do, pas did)."],
 [2,"school","I didn't get it.","Je n'ai pas compris.","aï di-deunt guèt it","Get it = comprendre (familier). Négatif passé : didn't + verbe de base."],
 [3,"school","Can I borrow your notes?","Je peux emprunter tes notes ?","kèn aï ba-rô yor nôts","Borrow = emprunter (prendre). Lend = prêter (donner). Les francophones les confondent souvent."],
 [3,"school","When is the exam due?","C'est pour quand l'examen ?","ouèn iz zi ig-zèm dou","Due = à rendre / prévu pour. Très utilisé pour les devoirs et projets : The project is due Friday."],
 [4,"school","Do you want to study together before the test?","Tu veux réviser ensemble avant le contrôle ?","dou you ouann-eu steu-di tou-guè-zeur bi-for ze tèst","À l'oral, want to se prononce souvent wanna. Study = réviser aussi."],
 [5,"school","I totally bombed that quiz.","J'ai complètement raté ce contrôle.","aï tô-teu-li bamd zat kouiz","To bomb a test = rater un examen (argot américain). Attention : au Royaume-Uni, bomb peut vouloir dire réussir !"],

 [1,"food","A coffee, please.","Un café, s'il vous plaît.","eu ka-fi, pliiz","Please à la fin rend la phrase polie."],
 [1,"food","The check, please.","L'addition, s'il vous plaît.","ze tchèk, pliiz","Aux États-Unis : check. En Angleterre : bill."],
 [2,"food","Can I get a burger and fries?","Je peux avoir un burger et des frites ?","kèn aï guèt eu beur-gueur ènd fraïz","Les Américains commandent avec Can I get… ? (plus naturel que I want)."],
 [2,"food","For here or to go?","Sur place ou à emporter ?","for hir or tou gô","Question qu'on t'entendra poser partout. Réponds : For here ou To go."],
 [3,"food","Could we get a table for two?","On pourrait avoir une table pour deux ?","koud oui guèt eu téï-beul for tou","Could est plus poli que can. Le l de could ne se prononce pas."],
 [3,"food","I'm allergic to peanuts.","Je suis allergique aux cacahuètes.","aïm eu-leur-djik tou pi-neuts","Allergic to = allergique à. Phrase importante à savoir dire clairement."],
 [4,"food","Could I get the dressing on the side?","Je pourrais avoir la sauce à part ?","koud aï guèt ze drè-sing on ze saïd","On the side = à part, à côté. Très courant dans les restaurants américains."],
 [5,"food","Everything was great, we'll definitely come back.","Tout était super, on reviendra sans faute.","èv-ri-thing ouaz gréït, ouil dè-fi-neut-li keum bak","We'll = we will (futur). Definitely = sans aucun doute."],

 [1,"friends","What's up?","Quoi de neuf ?","ouat-seup","Salutation très américaine. On répond souvent : Not much, you?"],
 [1,"friends","See you later!","À plus tard !","si you léï-teur","Mot à mot : « je te vois plus tard ». Version courte : See ya!"],
 [2,"friends","Do you want to hang out?","Tu veux traîner ensemble ?","dou you ouann-eu hèng aout","Hang out = passer du temps ensemble, traîner. Très courant entre amis."],
 [2,"friends","I'm free on Saturday.","Je suis libre samedi.","aïm fri on sa-teur-déï","On + jour : on Saturday. Pas de « le » comme en français."],
 [3,"friends","Let's grab a bite after class.","On mange un morceau après le cours.","lèts grab eu baït af-teur klas","Let's = proposons de. Grab a bite = manger un morceau rapidement."],
 [4,"friends","I'm down, just text me the address.","Je suis partant, envoie-moi juste l'adresse par message.","aïm daoun, djeust tèkst mi zi a-drès","I'm down = je suis partant (argot). Text = envoyer un SMS."],
 [5,"friends","I can't make it tonight, can we take a rain check?","Je ne peux pas venir ce soir, on remet ça ?","aï kènt méïk it tou-naït, kèn oui téïk eu réïn tchèk","Make it = réussir à venir. A rain check = reporter une invitation à plus tard."],

 [1,"shop","How much is this?","Combien ça coûte ?","haou meutch iz ziss","How much = combien (pour un prix ou une quantité qu'on ne compte pas)."],
 [2,"shop","Do you have this in a medium?","Vous l'avez en taille M ?","dou you hav ziss in eu mi-di-eum","Small, medium, large = S, M, L."],
 [2,"shop","Can I pay by card?","Je peux payer par carte ?","kèn aï péï baï kard","By card = par carte. In cash = en espèces."],
 [3,"shop","I'm just looking, thanks.","Je regarde seulement, merci.","aïm djeust lou-king, thènks","Réponse parfaite quand un vendeur demande : Can I help you?"],
 [4,"shop","Is this on sale?","Est-ce que c'est en promotion ?","iz ziss on séïl","On sale = en promo. For sale = à vendre. Petite différence, grand changement !"],

 [1,"move","Where is the bus stop?","Où est l'arrêt de bus ?","ouèr iz ze beus stop","Where is = où est. Question simple : mot interrogatif + is + chose."],
 [2,"move","How do I get to the station?","Comment je vais à la gare ?","haou dou aï guèt tou ze stéï-cheun","Get to = arriver à, aller à. Très utile pour demander son chemin."],
 [2,"move","Turn left at the light.","Tourne à gauche au feu.","teurn lèft at ze laït","Pour une direction, on commence directement par le verbe (impératif), sans sujet."],
 [3,"move","Is it within walking distance?","On peut y aller à pied ?","iz it wi-zin wo-king dis-teuns","Within walking distance = à distance de marche. Expression toute faite très courante."],
 [4,"move","I think I missed my stop.","Je crois que j'ai raté mon arrêt.","aï think aï mist maï stop","Miss = rater (un bus, un arrêt, un appel). Passé : missed (prononcé « mist »)."],

 [1,"tech","My computer is slow.","Mon ordinateur est lent.","maï keum-piou-teur iz slô","Ordre simple : sujet + is + adjectif. L'adjectif ne change jamais en anglais."],
 [2,"tech","I'm learning Python.","J'apprends Python.","aïm leur-ning paï-thon","Présent continu (am + -ing) pour ce qu'on fait en ce moment de sa vie."],
 [2,"tech","The code doesn't work.","Le code ne marche pas.","ze kôd deu-zeunt weurk","Avec he/she/it, la négation est doesn't. Work = fonctionner aussi."],
 [3,"tech","I'm reading a paper about machine learning.","Je lis un article scientifique sur l'apprentissage automatique.","aïm ri-ding eu péï-peur eu-baout meu-chin leur-ning","Paper = article scientifique. About = sur, à propos de."],
 [3,"tech","Can you send me the link to the repo?","Tu peux m'envoyer le lien du dépôt ?","kèn you sènd mi ze link tou ze ri-pô","Repo = repository (dépôt Git). Send me = m'envoyer : le mi se place juste après le verbe."],
 [4,"tech","It works on my machine, but it crashes in production.","Ça marche sur ma machine, mais ça plante en production.","it weurks on maï meu-chin, beut it kra-chiz in preu-deuk-cheun","Crash = planter. Phrase culte chez les développeurs américains."],
 [4,"tech","I pushed a fix, could you review my pull request?","J'ai poussé un correctif, tu pourrais relire ma pull request ?","aï poucht eu fiks, koud you ri-viou maï poul ri-kouèst","Push, fix, review : le vocabulaire Git est le même en anglais. Pushed se prononce « poucht »."],
 [5,"tech","The results look promising, but we need a larger dataset to confirm them.","Les résultats semblent prometteurs, mais il nous faut un plus grand jeu de données pour les confirmer.","ze ri-zeults louk pra-mi-sing, beut oui nid eu lar-djeur déï-teu-sèt tou keun-feurm zèm","Look + adjectif = sembler. Larger = plus grand (adjectif court + -er)."],

 [1,"work","Good morning, everyone.","Bonjour à tous.","goud mor-ning, èv-ri-ouann","Everyone = tout le monde. Il est singulier en anglais."],
 [2,"work","I have a meeting at ten.","J'ai une réunion à dix heures.","aï hav eu mi-ting at tèn","At + heure : at ten, at 3 p.m."],
 [3,"work","Sorry, could you repeat that?","Désolé, tu pourrais répéter ?","sa-ri, koud you ri-pit zat","Phrase de survie face à un natif. Variante : Could you say that again, more slowly?"],
 [3,"work","I'll send you an email this afternoon.","Je t'envoie un mail cet après-midi.","aïl sènd you eun i-méïl ziss af-teur-noun","I'll = I will. Pour une promesse ou décision prise sur le moment, on utilise will."],
 [4,"work","Let me get back to you on that.","Laisse-moi revenir vers toi là-dessus.","lèt mi guèt bak tou you on zat","Get back to someone = recontacter quelqu'un avec une réponse. Idéal pour gagner du temps."],
 [5,"work","That's a fair point, but I'd push back a little on the timeline.","C'est un argument valable, mais je contesterais un peu le calendrier.","zats eu fèr poïnt, beut aïd pouch bak eu li-teul on ze taïm-laïn","Push back = s'opposer poliment. I'd = I would (conditionnel)."],

 [1,"phone","Hello, who's this?","Allô, c'est qui ?","hè-lô, houz ziss","Au téléphone, les Américains disent this pour la personne au bout du fil."],
 [2,"phone","Can I call you back?","Je peux te rappeler ?","kèn aï kol you bak","Call back = rappeler. Back = en retour."],
 [3,"phone","Sorry, you're breaking up.","Désolé, ça coupe.","sa-ri, yor bréï-king eup","Breaking up = la ligne coupe. (Ça veut aussi dire rompre dans un couple.)"],
 [4,"phone","I'll text you when I get there.","Je t'envoie un message quand j'arrive.","aïl tèkst you ouèn aï guèt zèr","Après when, l'anglais utilise le présent même pour le futur : when I get there (pas when I will get)."],

 [1,"travel","Where is gate twelve?","Où est la porte douze ?","ouèr iz gué-ït touèlv","Gate = porte d'embarquement."],
 [2,"travel","I have a reservation.","J'ai une réservation.","aï hav eu rè-zeur-véï-cheun","Mot transparent, mais l'accent tonique est sur véï."],
 [3,"travel","My flight was delayed.","Mon vol a été retardé.","maï flaït ouaz di-léïd","Was + participe passé = voix passive au passé (a été retardé)."],
 [4,"travel","I'm here on vacation for two weeks.","Je suis ici en vacances pour deux semaines.","aïm hir on véï-kéï-cheun for tou ouiks","Vacation = vacances (US). Holiday au Royaume-Uni. For + durée."],

 [1,"small","How are you?","Comment ça va ?","haou ar you","Réponse naturelle : Good, thanks! And you? Ce n'est pas une vraie question médicale."],
 [2,"small","It's really cold today.","Il fait vraiment froid aujourd'hui.","its ri-li kôld tou-déï","Pour la météo, l'anglais utilise it's (c'est), pas « il fait »."],
 [3,"small","How was your weekend?","Comment s'est passé ton week-end ?","haou ouaz yor ouik-ènd","How was… ? = Comment était… ? Question de small talk du lundi."],
 [4,"small","I've been meaning to ask you something.","Ça fait un moment que je voulais te demander quelque chose.","aïv bin mi-ning tou ask you seum-thing","I've been meaning to = j'avais l'intention depuis un moment de."],
 [5,"small","Honestly, I didn't see that coming.","Franchement, je ne m'y attendais pas.","a-neust-li, aï di-deunt si zat keu-ming","See something coming = voir venir quelque chose. Honestly = franchement."],

 [2,"slang","No worries.","Pas de souci.","nô oueu-riz","Réponse à Thank you ou Sorry. Très décontracté."],
 [2,"slang","Sounds good!","Ça marche !","saoundz goud","Pour accepter une proposition. Mot à mot : « ça sonne bien »."],
 [3,"slang","I'm gonna head out.","Je vais y aller.","aïm gon-na hèd aout","Gonna = going to (futur proche, à l'oral). Head out = partir."],
 [3,"slang","My bad.","Ma faute, désolé.","maï bad","Excuse rapide et familière pour une petite erreur."],
 [4,"slang","That's a no-brainer.","C'est évident, il n'y a pas à réfléchir.","zats eu nô-bréï-neur","No-brainer = décision évidente (« sans cerveau »)."],
 [5,"slang","Let's touch base next week.","Faisons le point la semaine prochaine.","lèts teutch béïs nèkst ouik","Touch base = reprendre contact pour faire le point. Très courant au bureau aux États-Unis."]
];

/* Dialogues guidés : l'autre parle, tu réponds. ans = réponses acceptées (la 1re est le modèle). */
window.RA_DIALOGUES = [
 {id:"d1",tier:1,topic:"school",title:"Premier jour à la fac",who:"Jake, un camarade",scene:"Dans l'amphi, quelqu'un s'assoit à côté de toi.",turns:[
  {them:"Hey! Is this seat taken?",tfr:"Salut ! Cette place est prise ?",you:"Dis que non, qu'il peut s'asseoir.",ans:["No, go ahead.","No, it's free.","No, sit down.","No, you can sit here."],logic:"Go ahead = vas-y. Réponse naturelle et courte. Les Américains répondent rarement par une phrase longue."},
  {them:"Thanks! I'm Jake. What's your name?",tfr:"Merci ! Moi c'est Jake. Comment tu t'appelles ?",you:"Donne ton prénom et dis enchanté.",ans:["I'm Karim. Nice to meet you.","My name is Karim. Nice to meet you.","I'm Karim, nice to meet you."],logic:"I'm + prénom, puis Nice to meet you. Remplace Karim par ton prénom, c'est accepté."},
  {them:"Nice to meet you too. Are you new here?",tfr:"Enchanté aussi. Tu es nouveau ici ?",you:"Dis oui, c'est ton premier jour.",ans:["Yes, it's my first day.","Yeah, it's my first day.","Yes, this is my first day."],logic:"It's my first day = c'est mon premier jour. First = premier."},
  {them:"Cool! What are you studying?",tfr:"Cool ! Tu étudies quoi ?",you:"Dis que tu étudies l'informatique.",ans:["I study computer science.","I'm studying computer science.","Computer science."],logic:"I study (habitude) ou I'm studying (en ce moment) : les deux sont justes ici."},
  {them:"No way, me too! See you around?",tfr:"Sérieux, moi aussi ! On se voit plus tard ?",you:"Dis oui, à plus tard.",ans:["Sure, see you later!","Yes, see you later.","Sure, see you around!"],logic:"See you around = on se croisera. Sure = bien sûr."}]},
 {id:"d2",tier:1,topic:"food",title:"Commander un café",who:"La barista",scene:"Tu entres dans un café à New York.",turns:[
  {them:"Hi there! What can I get for you?",tfr:"Bonjour ! Qu'est-ce que je vous sers ?",you:"Commande un café au lait (latte), s'il te plaît.",ans:["Can I get a latte, please?","A latte, please.","I'd like a latte, please."],logic:"Can I get… ? est la façon la plus américaine de commander."},
  {them:"Sure. What size?",tfr:"Bien sûr. Quelle taille ?",you:"Dis moyen.",ans:["Medium, please.","A medium, please.","Medium."],logic:"Small, medium, large. Ajouter please reste toujours poli."},
  {them:"For here or to go?",tfr:"Sur place ou à emporter ?",you:"Dis à emporter.",ans:["To go, please.","To go."],logic:"To go = à emporter. For here = sur place."},
  {them:"Can I get a name for the order?",tfr:"C'est à quel nom ?",you:"Donne ton prénom.",ans:["It's Karim.","Karim.","My name is Karim."],logic:"Les cafés américains écrivent ton prénom sur le gobelet. It's + prénom suffit."},
  {them:"That'll be four fifty.",tfr:"Ça fera quatre dollars cinquante.",you:"Demande si tu peux payer par carte.",ans:["Can I pay by card?","Can I pay with card?","Do you take cards?"],logic:"Four fifty = 4,50 $. Les Américains ne disent pas « dollars » ni « cents » pour les prix courts."}]},
 {id:"d3",tier:1,topic:"intro",title:"Rencontrer un nouveau collègue",who:"Emily, une collègue",scene:"Premier jour dans une entreprise tech.",turns:[
  {them:"Hi, you must be the new intern!",tfr:"Salut, tu dois être le nouveau stagiaire !",you:"Dis oui, et donne ton prénom.",ans:["Yes, I'm Karim.","Yeah, I'm Karim.","Yes, my name is Karim."],logic:"Intern = stagiaire. Must be = dois être (supposition)."},
  {them:"Welcome! I'm Emily, I work on the data team.",tfr:"Bienvenue ! Je suis Emily, je travaille dans l'équipe data.",you:"Dis enchanté.",ans:["Nice to meet you, Emily.","Nice to meet you.","Nice to meet you too."],logic:"Ajouter le prénom de la personne rend la réponse plus chaleureuse."},
  {them:"Where are you from?",tfr:"Tu viens d'où ?",you:"Dis que tu viens du Cameroun.",ans:["I'm from Cameroon.","I come from Cameroon."],logic:"I'm from + pays. Remplace par ton pays si besoin."},
  {them:"Oh nice! How's your first day going?",tfr:"Oh sympa ! Comment se passe ton premier jour ?",you:"Dis que ça se passe bien, merci.",ans:["It's going well, thanks.","Good, thanks!","It's going great, thank you."],logic:"Réponse calquée sur la question : How's it going? → It's going well."}]},
 {id:"d4",tier:2,topic:"food",title:"Dîner au restaurant",who:"Le serveur",scene:"Un diner américain, le soir.",turns:[
  {them:"Good evening! How many in your party?",tfr:"Bonsoir ! Vous êtes combien ?",you:"Dis que vous êtes deux.",ans:["Two, please.","Just two.","Table for two, please."],logic:"Party = groupe ici, pas une fête. Réponds juste par le nombre."},
  {them:"Right this way. Can I start you off with something to drink?",tfr:"Par ici. Je vous sers quelque chose à boire pour commencer ?",you:"Demande de l'eau, s'il te plaît.",ans:["Just water, please.","Water, please.","Can I get some water, please?"],logic:"Start you off = commencer. L'eau du robinet est gratuite aux États-Unis."},
  {them:"Are you ready to order?",tfr:"Vous êtes prêts à commander ?",you:"Dis qu'il vous faut encore une minute.",ans:["We need a minute, please.","Can we have a minute?","Not yet, one more minute please."],logic:"A minute = une minute. Phrase très utile quand tu lis encore la carte."},
  {them:"No problem. Take your time.",tfr:"Pas de problème. Prenez votre temps.",you:"Maintenant commande le burger avec des frites.",ans:["Can I get the burger with fries?","I'll have the burger with fries.","The burger with fries, please."],logic:"I'll have… = je vais prendre… Autre formule très naturelle pour commander."},
  {them:"How would you like your burger cooked?",tfr:"Quelle cuisson pour votre burger ?",you:"Dis bien cuit.",ans:["Well done, please.","Well done."],logic:"Rare = saignant, medium = à point, well done = bien cuit."},
  {them:"Can I get you anything else?",tfr:"Je vous apporte autre chose ?",you:"Demande l'addition.",ans:["Just the check, please.","Can we get the check, please?","The check, please."],logic:"Check = addition (US). N'oublie pas le pourboire : 15 à 20 % aux États-Unis."}]},
 {id:"d5",tier:2,topic:"move",title:"Demander son chemin",who:"Un passant",scene:"Tu es perdu dans le centre-ville de Chicago.",turns:[
  {them:"You look lost. Can I help you?",tfr:"Tu as l'air perdu. Je peux t'aider ?",you:"Dis oui, tu cherches la gare.",ans:["Yes, I'm looking for the train station.","Yes, where is the train station?","Yeah, I'm looking for the station."],logic:"Look for = chercher. I'm looking for… est la façon polie de demander."},
  {them:"Sure. Go straight for two blocks, then turn right.",tfr:"Bien sûr. Va tout droit sur deux pâtés de maisons, puis tourne à droite.",you:"Demande si c'est loin.",ans:["Is it far?","Is it far from here?"],logic:"Far = loin. Block = pâté de maisons, unité de distance typique aux États-Unis."},
  {them:"Not really, about five minutes on foot.",tfr:"Pas vraiment, environ cinq minutes à pied.",you:"Remercie-le beaucoup.",ans:["Thank you so much!","Thanks a lot!","Thank you very much."],logic:"Thank you so much est plus chaleureux que Thank you seul."},
  {them:"You're welcome. Have a good one!",tfr:"De rien. Bonne journée !",you:"Dis toi aussi.",ans:["You too!","You too, bye!"],logic:"Have a good one = passe une bonne journée/soirée. Réponse : You too!"}]},
 {id:"d6",tier:2,topic:"school",title:"Pause entre camarades",who:"Maya, une camarade",scene:"À la cafétéria, entre deux cours.",turns:[
  {them:"Hey, did you finish the assignment?",tfr:"Hé, tu as fini le devoir ?",you:"Dis pas encore, c'est difficile.",ans:["Not yet, it's hard.","Not yet, it's really hard.","Not yet, it's difficult."],logic:"Not yet = pas encore. Assignment = devoir à rendre."},
  {them:"Same. I'm stuck on question three.",tfr:"Pareil. Je bloque sur la question trois.",you:"Dis que toi aussi tu bloques.",ans:["Me too, I'm stuck too.","Me too.","I'm stuck too."],logic:"Stuck = bloqué. Me too = moi aussi."},
  {them:"Do you want to work on it together tonight?",tfr:"Tu veux qu'on le fasse ensemble ce soir ?",you:"Dis oui, bonne idée.",ans:["Yes, good idea!","Sure, sounds good!","Yeah, that's a good idea."],logic:"Sounds good = ça me va. Work on = travailler sur."},
  {them:"Cool. Library at seven?",tfr:"Cool. Bibliothèque à sept heures ?",you:"Dis parfait, à ce soir.",ans:["Perfect, see you tonight!","Perfect, see you then.","OK, see you at seven."],logic:"See you then = à ce moment-là. Library = bibliothèque (piège : librairie = bookstore)."}]},
 {id:"d7",tier:2,topic:"shop",title:"À la caisse du supermarché",who:"Le caissier",scene:"Tu fais tes courses.",turns:[
  {them:"Hi! Did you find everything okay?",tfr:"Bonjour ! Vous avez trouvé tout ce qu'il vous fallait ?",you:"Dis oui, merci.",ans:["Yes, thanks.","Yes, thank you.","Yeah, I did, thanks."],logic:"Question de politesse classique aux caisses américaines."},
  {them:"Do you need a bag?",tfr:"Vous voulez un sac ?",you:"Dis non, tu as le tien.",ans:["No, I have one.","No thanks, I have my own bag.","No, I brought my own."],logic:"My own = le mien, mon propre."},
  {them:"Your total is twenty-three dollars.",tfr:"Ça fait vingt-trois dollars au total.",you:"Demande si tu peux payer par carte.",ans:["Can I pay by card?","Can I pay with my card?","Do you take cards?"],logic:"Total = montant total."},
  {them:"Of course. Do you want your receipt?",tfr:"Bien sûr. Vous voulez le ticket ?",you:"Dis oui, s'il te plaît.",ans:["Yes, please.","Yes please."],logic:"Receipt = ticket de caisse. Le p ne se prononce pas : « ri-sit »."}]},
 {id:"d8",tier:3,topic:"small",title:"Small talk du lundi",who:"Tom, un collègue américain",scene:"Lundi matin, devant la machine à café.",turns:[
  {them:"Morning! How was your weekend?",tfr:"Salut ! C'était comment ton week-end ?",you:"Dis que c'était bien et que tu t'es reposé.",ans:["It was good, I relaxed.","It was nice, I just relaxed.","Good, I rested a lot."],logic:"Au passé : It was… Relax = se reposer, se détendre (plus naturel que rest)."},
  {them:"Nice. Did you do anything fun?",tfr:"Sympa. Tu as fait quelque chose d'amusant ?",you:"Dis que tu as regardé un film avec des amis.",ans:["I watched a movie with friends.","I watched a movie with some friends.","Yeah, I saw a movie with my friends."],logic:"Watch → watched (passé régulier en -ed). Movie = film (US)."},
  {them:"Oh cool, what did you watch?",tfr:"Ah cool, vous avez regardé quoi ?",you:"Dis que c'était un film de science-fiction.",ans:["It was a sci-fi movie.","A science fiction movie.","We watched a sci-fi movie."],logic:"Sci-fi = science fiction. L'adjectif se place avant le nom : a sci-fi movie."},
  {them:"I love sci-fi! We should watch something together sometime.",tfr:"J'adore la science-fiction ! On devrait regarder un truc ensemble un de ces jours.",you:"Dis avec plaisir.",ans:["I'd love that!","Sure, I'd like that.","Yes, that would be great."],logic:"I'd love that = j'adorerais. Sometime = un de ces jours."}]},
 {id:"d9",tier:3,topic:"tech",title:"Le daily stand-up",who:"Sarah, la cheffe de projet",scene:"Réunion rapide de l'équipe de développement.",turns:[
  {them:"Okay, your turn. What did you work on yesterday?",tfr:"Bon, à toi. Tu as travaillé sur quoi hier ?",you:"Dis que tu as travaillé sur la page de connexion.",ans:["I worked on the login page.","Yesterday I worked on the login page."],logic:"Work on = travailler sur. Passé : worked. Login page = page de connexion."},
  {them:"Great. What's the plan for today?",tfr:"Super. Et le plan pour aujourd'hui ?",you:"Dis qu'aujourd'hui tu vas corriger un bug.",ans:["Today I'm going to fix a bug.","I'm going to fix a bug today.","Today I'll fix a bug."],logic:"Going to + verbe = futur prévu. Fix a bug = corriger un bug."},
  {them:"Any blockers?",tfr:"Des points bloquants ?",you:"Dis que tu as besoin d'accéder à la base de données.",ans:["I need access to the database.","Yes, I need access to the database.","I need to access the database."],logic:"Blocker = ce qui t'empêche d'avancer. Access to = accès à."},
  {them:"Got it, I'll ask the admin. Anything else?",tfr:"Compris, je vais demander à l'admin. Autre chose ?",you:"Dis non, c'est tout pour toi.",ans:["No, that's it for me.","No, that's all.","Nope, that's it."],logic:"That's it for me = c'est tout pour moi. Fin typique d'un stand-up."}]},
 {id:"d10",tier:3,topic:"phone",title:"Réserver une table au téléphone",who:"Le restaurant",scene:"Tu appelles pour samedi soir.",turns:[
  {them:"Thanks for calling Luigi's, how can I help you?",tfr:"Merci d'appeler Luigi's, comment puis-je vous aider ?",you:"Dis que tu veux réserver une table.",ans:["I'd like to make a reservation.","I'd like to book a table.","Can I make a reservation?"],logic:"I'd like to = je voudrais. Make a reservation = réserver."},
  {them:"Sure! For what day?",tfr:"Bien sûr ! Pour quel jour ?",you:"Dis samedi soir.",ans:["Saturday night.","For Saturday night, please.","This Saturday night."],logic:"Pas de « le » : Saturday night."},
  {them:"And what time?",tfr:"Et à quelle heure ?",you:"Dis vers huit heures.",ans:["Around eight.","Around 8 p.m.","At eight, please."],logic:"Around = vers, environ. Les Américains disent a.m. / p.m. plutôt que 20 h."},
  {them:"For how many people?",tfr:"Pour combien de personnes ?",you:"Dis quatre personnes.",ans:["Four people.","For four.","Four, please."],logic:"Réponse courte acceptée : For four."},
  {them:"Perfect. Can I have a name and a phone number?",tfr:"Parfait. Je peux avoir un nom et un numéro ?",you:"Donne ton nom et épelle-le.",ans:["It's Karim, K-A-R-I-M.","Karim, K-A-R-I-M.","My name is Karim."],logic:"Les Américains demandent souvent d'épeler : How do you spell that? Entraîne-toi à l'alphabet."}]},
 {id:"d11",tier:3,topic:"travel",title:"Enregistrement à l'aéroport",who:"L'agent de la compagnie",scene:"Au comptoir d'enregistrement à JFK.",turns:[
  {them:"Hi, where are you flying today?",tfr:"Bonjour, vous allez où aujourd'hui ?",you:"Dis que tu vas à San Francisco.",ans:["I'm flying to San Francisco.","To San Francisco.","I'm going to San Francisco."],logic:"Fly to = aller en avion à. To indique la destination."},
  {them:"Can I see your passport, please?",tfr:"Je peux voir votre passeport ?",you:"Dis voilà.",ans:["Here you go.","Here it is.","Sure, here you go."],logic:"Here you go = voilà (en tendant quelque chose)."},
  {them:"Are you checking any bags?",tfr:"Vous enregistrez des bagages ?",you:"Dis juste une valise.",ans:["Just one suitcase.","Yes, just one bag.","One bag, please."],logic:"Check a bag = enregistrer un bagage. Suitcase = valise."},
  {them:"Would you prefer a window or an aisle seat?",tfr:"Vous préférez hublot ou couloir ?",you:"Dis côté hublot, s'il te plaît.",ans:["Window, please.","A window seat, please.","I'd prefer a window seat."],logic:"Window = hublot, aisle = couloir (le s ne se prononce pas : « aïl »)."}]},
 {id:"d12",tier:4,topic:"tech",title:"Expliquer un bug",who:"Dev, un ingénieur senior",scene:"Tu dois expliquer un problème à un collègue.",turns:[
  {them:"Hey, you said you found something weird?",tfr:"Hé, tu as dit que tu avais trouvé un truc bizarre ?",you:"Dis que l'appli plante quand on télécharge une grosse image.",ans:["Yeah, the app crashes when you upload a big image.","The app crashes when I upload a large image.","Yes, it crashes when users upload big images."],logic:"Crash = planter. Upload = téléverser. When + présent pour une situation qui se répète."},
  {them:"Hmm. Did you check the logs?",tfr:"Hmm. Tu as regardé les logs ?",you:"Dis oui, il y a une erreur de mémoire.",ans:["Yes, there's a memory error.","Yeah, I see an out of memory error.","Yes, there is a memory error."],logic:"There's = il y a. Out of memory = mémoire insuffisante."},
  {them:"Okay, that makes sense. Any idea how to fix it?",tfr:"Ok, c'est logique. Une idée pour corriger ?",you:"Dis qu'on pourrait redimensionner l'image avant de la sauvegarder.",ans:["We could resize the image before saving it.","Maybe we could resize the image before we save it.","We could resize images before saving them."],logic:"We could = on pourrait (suggestion polie). Before + verbe en -ing : before saving."},
  {them:"Good idea. Can you open a ticket for it?",tfr:"Bonne idée. Tu peux ouvrir un ticket ?",you:"Dis oui, tu le fais tout de suite.",ans:["Sure, I'll do it right now.","Yes, I'll do it right away.","Sure, I'm on it."],logic:"Right now / right away = tout de suite. I'm on it = je m'en occupe (très américain)."}]},
 {id:"d13",tier:4,topic:"friends",title:"Faire connaissance à une soirée",who:"Chris, à une fête",scene:"Une soirée chez un ami américain.",turns:[
  {them:"Hey, I don't think we've met. I'm Chris.",tfr:"Salut, je crois qu'on ne s'est jamais rencontrés. Moi c'est Chris.",you:"Présente-toi et dis que tu es un ami d'Alex.",ans:["Hi Chris, I'm Karim. I'm a friend of Alex.","I'm Karim, I'm Alex's friend.","Hey, I'm Karim, a friend of Alex."],logic:"A friend of Alex = un ami d'Alex. Ou Alex's friend avec le 's possessif."},
  {them:"Oh nice! How do you guys know each other?",tfr:"Ah sympa ! Vous vous connaissez comment ?",you:"Dis que vous étudiez ensemble.",ans:["We study together.","We're in the same class.","We go to school together."],logic:"You guys = vous (familier, même pour un groupe mixte). Each other = l'un l'autre."},
  {them:"Cool. So what do you do for fun?",tfr:"Cool. Et tu fais quoi pour t'amuser ?",you:"Dis que tu aimes coder et jouer au foot.",ans:["I like coding and playing soccer.","I love coding and playing soccer.","I like to code and play soccer."],logic:"Like + verbe en -ing. Aux États-Unis, le football se dit soccer (football = football américain)."},
  {them:"No way! We play soccer every Sunday. You should come!",tfr:"Sérieux ! On joue au foot tous les dimanches. Tu devrais venir !",you:"Dis que tu adorerais, et demande où.",ans:["I'd love to! Where do you play?","I'd love that, where is it?","That sounds great, where do you play?"],logic:"I'd love to = j'adorerais. Puis une question simple : Where do you play?"}]},
 {id:"d14",tier:4,topic:"work",title:"Entretien d'embauche",who:"La recruteuse",scene:"Entretien en visio pour un poste de développeur junior.",turns:[
  {them:"Thanks for joining us. Can you tell me a little about yourself?",tfr:"Merci d'être là. Pouvez-vous me parler un peu de vous ?",you:"Dis que tu es étudiant en informatique et que tu aimes construire des applis web.",ans:["I'm a computer science student and I love building web apps.","I'm studying computer science and I enjoy building web applications."],logic:"Love/enjoy + verbe en -ing. Build an app = créer une application."},
  {them:"What programming languages are you comfortable with?",tfr:"Avec quels langages êtes-vous à l'aise ?",you:"Dis Python et JavaScript surtout.",ans:["Mostly Python and JavaScript.","I'm comfortable with Python and JavaScript.","Python and JavaScript, mostly."],logic:"Comfortable with = à l'aise avec. Mostly = principalement."},
  {them:"Tell me about a challenge you faced in a project.",tfr:"Parlez-moi d'une difficulté rencontrée dans un projet.",you:"Dis que ton code était lent et que tu l'as rendu deux fois plus rapide.",ans:["My code was slow and I made it twice as fast.","Our app was slow, so I made it two times faster."],logic:"Make + objet + adjectif : make it faster. Twice as fast = deux fois plus rapide."},
  {them:"Impressive. Why do you want to work with us?",tfr:"Impressionnant. Pourquoi voulez-vous travailler avec nous ?",you:"Dis que tu veux apprendre et grandir dans une équipe forte.",ans:["I want to learn and grow in a strong team.","I'd like to learn and grow with a great team."],logic:"Grow = progresser, grandir. Want to + verbe."}]},
 {id:"d15",tier:5,topic:"tech",title:"Débat : l'IA et les développeurs",who:"Alex, un chercheur",scene:"Discussion après une conférence tech.",turns:[
  {them:"So, do you think AI will replace developers?",tfr:"Alors, tu penses que l'IA va remplacer les développeurs ?",you:"Dis que tu ne crois pas, mais que ça va changer notre façon de travailler.",ans:["I don't think so, but it will change the way we work.","Not really, but it's going to change how we work."],logic:"I don't think so = je ne pense pas. The way we work = notre façon de travailler."},
  {them:"Interesting. What makes you say that?",tfr:"Intéressant. Qu'est-ce qui te fait dire ça ?",you:"Dis que quelqu'un doit toujours comprendre le problème.",ans:["Someone still has to understand the problem.","Somebody still needs to understand the problem."],logic:"Has to = doit (obligation). Still = toujours, encore."},
  {them:"Fair enough. Do you use AI tools in your own work?",tfr:"C'est juste. Tu utilises des outils d'IA dans ton travail ?",you:"Dis que oui, surtout pour lire des articles plus vite.",ans:["Yes, mostly to read papers faster.","Yeah, mainly to read research papers faster."],logic:"To + verbe = pour (but). Faster = plus vite."},
  {them:"Same here. It's a game changer for research.",tfr:"Pareil pour moi. Ça change tout pour la recherche.",you:"Dis que tu es d'accord, mais qu'il faut toujours vérifier les résultats.",ans:["I agree, but we always need to check the results.","I agree, but you still have to double-check the results."],logic:"Piège : I agree, jamais I am agree. Double-check = revérifier."}]}
];

/* Pièges fréquents des francophones : [motif à détecter (regex), explication] */
window.RA_PITFALLS = [
 ["\\bi am agree\\b|\\bi'm agree\\b","On dit I agree (verbe), jamais I am agree. Agree est déjà un verbe."],
 ["\\bi have \\d+ years\\b|\\bi have [a-z-]+ years\\b","Pour l'âge, on utilise be : I'm 22 (years old), pas I have 22 years."],
 ["\\bi am (student|developer|engineer|teacher|doctor)\\b|\\bi'm (student|developer|engineer|teacher|doctor)\\b","Devant un métier, il faut a/an : I'm a student, I'm an engineer."],
 ["\\binformations\\b","Information est indénombrable : jamais de s. On dit some information."],
 ["\\bpeople is\\b","People est pluriel : people are."],
 ["\\bmake a photo\\b","On dit take a photo (prendre une photo)."],
 ["\\bdepends of\\b","On dit depends on, pas depends of."],
 ["\\bexplain me\\b","On dit explain to me ou explain it to me, pas explain me."],
 ["\\bi am boring\\b|\\bi'm boring\\b","I'm boring = je suis ennuyeux ! Pour « je m'ennuie », dis I'm bored."],
 ["\\bsince (\\d+|two|three|four|five|ten) (years|months|days|weeks)\\b","Pour une durée, on utilise for : for two years. Since s'utilise avec un point de départ : since 2020."],
 ["\\bdid (\\w+)ed\\b","Après did, le verbe reste à la base : did you watch, pas did you watched."],
 ["\\bhe (go|like|want|work|have)\\b|\\bshe (go|like|want|work|have)\\b","Avec he/she/it au présent, on ajoute -s : he goes, she likes, he has."],
 ["\\bactually\\b","Attention : actually veut dire « en fait », pas « actuellement » (currently)."],
 ["\\blibrary\\b.*\\bbuy\\b|\\bbuy\\b.*\\blibrary\\b","Library = bibliothèque. Pour acheter des livres, c'est une bookstore."]
];
