/* Pitchara languages: French, Spanish, Portuguese. Translates the fixed interface text in the page.
   Team names, player names, news headlines and numbers are left as they are. */
(function(){
"use strict";
var LANGS={en:"English",fr:"Fran\u00e7ais",es:"Espa\u00f1ol",pt:"Portugu\u00eas"},IDX={fr:1,es:2,pt:3};
var L="en";
try{L=localStorage.getItem("fiq_lang")||""}catch(e){}
if(!LANGS[L]){var nv=((navigator.language||"en")+"").slice(0,2).toLowerCase();L=IDX[nv]?nv:"en"}

/* [English, French, Spanish, Portuguese] */
var R=[
["Home","Domicile","Local","Casa"],
["Away","Ext\u00e9rieur","Visitante","Fora"],
["Draw","Nul","Empate","Empate"],
["Scores","Scores","Resultados","Resultados"],
["News","Actus","Noticias","Not\u00edcias"],
["Model","Mod\u00e8le","Modelo","Modelo"],
["Tracker","Suivi","Seguimiento","Acompanhamento"],
["Matches","Matchs","Partidos","Jogos"],
["Table","Classement","Clasificaci\u00f3n","Classifica\u00e7\u00e3o"],
["Overview","Aper\u00e7u","Resumen","Resumo"],
["Lineups","Compositions","Alineaciones","Escala\u00e7\u00f5es"],
["Statistics","Statistiques","Estad\u00edsticas","Estat\u00edsticas"],
["Squad","Effectif","Plantilla","Elenco"],
["Team","\u00c9quipe","Equipo","Equipe"],
["Search","Rechercher","Buscar","Pesquisar"],
["Settings","R\u00e9glages","Ajustes","Configura\u00e7\u00f5es"],
["Language","Langue","Idioma","Idioma"],
["\u2039 Back","\u2039 Retour","\u2039 Atr\u00e1s","\u2039 Voltar"],
["\u2039 Table","\u2039 Classement","\u2039 Clasificaci\u00f3n","\u2039 Classifica\u00e7\u00e3o"],
["\u2039 Matches","\u2039 Matchs","\u2039 Partidos","\u2039 Jogos"],
["See all","Tout voir","Ver todo","Ver tudo"],
["Today","Aujourd\u2019hui","Hoy","Hoje"],
["Tomorrow","Demain","Ma\u00f1ana","Amanh\u00e3"],
["Yesterday","Hier","Ayer","Ontem"],
["All","Tous","Todos","Todos"],
["All season","Toute la saison","Toda la temporada","Toda a temporada"],
["Last 14d","14 derniers j","\u00daltimos 14 d","\u00daltimos 14 d"],
["Last 30d","30 derniers j","\u00daltimos 30 d","\u00daltimos 30 d"],
["Last 5","5 derniers","\u00daltimos 5","\u00daltimos 5"],
["\u2605 My matches","\u2605 Mes matchs","\u2605 Mis partidos","\u2605 Meus jogos"],
["Live, results and next","En direct, r\u00e9sultats et \u00e0 venir","En directo, resultados y pr\u00f3ximos","Ao vivo, resultados e pr\u00f3ximos"],
["\u25cf LIVE","\u25cf EN DIRECT","\u25cf EN VIVO","\u25cf AO VIVO"],
["FT","Fin","Final","Fim"],
["HT","MT","Desc.","Int."],
["Main","Principal","Principal","Principal"],
["Both","Les deux","Ambos","Ambos"],
["Leagues","Championnats","Ligas","Ligas"],
["Transfers","Transferts","Fichajes","Transfer\u00eancias"],
["Injuries","Blessures","Lesiones","Les\u00f5es"],
["Next matches","Prochains matchs","Pr\u00f3ximos partidos","Pr\u00f3ximos jogos"],
["Live scores","Scores en direct","Resultados en directo","Placares ao vivo"],
["Scores \u00b7 all competitions","Scores \u00b7 toutes comp\u00e9titions","Resultados \u00b7 todas las competiciones","Resultados \u00b7 todas as competi\u00e7\u00f5es"],
["LIVE","EN DIRECT","EN VIVO","AO VIVO"],
["FEATURED","\u00c0 LA UNE","DESTACADO","EM DESTAQUE"],
["Featured","\u00c0 la une","Destacado","Em destaque"],

/* settings, alerts, welcome */
["Theme","Thème","Tema","Tema"],
["Push notifications","Notifications push","Notificaciones push","Notificações push"],
["Enable teams","Équipes activées","Equipos activados","Times ativados"],
["More ›","Plus ›","Más ›","Mais ›"],
["Default","Par défaut","Predeterminado","Padrão"],
["Use the event sounds","Utiliser les sons des événements","Usar los sonidos de eventos","Usar os sons dos eventos"],
["System sound","Son du système","Sonido del sistema","Som do sistema"],
["Use your phone’s default notification tone for every alert","Utiliser la tonalité de notification par défaut du téléphone pour chaque alerte","Usar el tono de notificación predeterminado del teléfono para cada alerta","Usar o toque de notificação padrão do celular para cada alerta"],
["Classic sounds","Sons classiques","Sonidos clásicos","Sons clássicos"],
["Use one classic tone for every alert","Utiliser une seule tonalité classique pour chaque alerte","Usar un tono clásico para todas las alertas","Usar um toque clássico para todos os alertas"],
["Other options · Mute sound","Autres options · Couper le son","Otras opciones · Silenciar sonido","Outras opções · Silenciar som"],
["Mute all in-app notification sounds","Couper tous les sons de notification dans l’application","Silenciar todos los sonidos de notificación de la app","Silenciar todos os sons de notificação do app"],
["Classic 1","Classique 1","Clásico 1","Clássico 1"],
["Classic 2","Classique 2","Clásico 2","Clássico 2"],
["Classic 3","Classique 3","Clásico 3","Clássico 3"],
["Choose a league","Choisir une ligue","Elegir una liga","Escolher uma liga"],
["Auto","Auto","Auto","Auto"],
["Light","Clair","Claro","Claro"],
["Dark","Sombre","Oscuro","Escuro"],
["Notifications","Notifications","Notificaciones","Notifica\u00e7\u00f5es"],
["Notification sounds","Sons de notification","Sonidos de notificaci\u00f3n","Sons de notifica\u00e7\u00e3o"],
["Open notification sound settings","Ouvrir les r\u00e9glages des sons","Abrir los ajustes de sonido","Abrir as configura\u00e7\u00f5es de som"],
["Open Pitchara notification centre","Ouvrir le centre de notifications Pitchara","Abrir el centro de notificaciones de Pitchara","Abrir a central de notifica\u00e7\u00f5es do Pitchara"],
["Notification types and test alert","Types de notifications et alerte test","Tipos de notificaci\u00f3n y alerta de prueba","Tipos de notifica\u00e7\u00e3o e alerta de teste"],
["Notification types","Types de notifications","Tipos de notificaci\u00f3n","Tipos de notifica\u00e7\u00e3o"],
["Turn phone alerts on","Activer les alertes sur t\u00e9l\u00e9phone","Activar las alertas en el tel\u00e9fono","Ativar os alertas no celular"],
["Turn phone alerts off","D\u00e9sactiver les alertes sur t\u00e9l\u00e9phone","Desactivar las alertas en el tel\u00e9fono","Desativar os alertas no celular"],
["\ud83d\udd14 Get phone alerts","\ud83d\udd14 Activer les alertes sur t\u00e9l\u00e9phone","\ud83d\udd14 Activar alertas en el tel\u00e9fono","\ud83d\udd14 Ativar alertas no celular"],
["Turn on phone alerts first (the Get phone alerts button).","Activez d\u2019abord les alertes sur t\u00e9l\u00e9phone (bouton Activer les alertes).","Activa primero las alertas en el tel\u00e9fono (bot\u00f3n Activar alertas).","Ative primeiro os alertas no celular (bot\u00e3o Ativar alertas)."],
["Off","D\u00e9sactiv\u00e9es","Desactivadas","Desativados"],
["On: alerts reach your phone when Pitchara is closed","Activ\u00e9es : les alertes arrivent sur votre t\u00e9l\u00e9phone m\u00eame quand Pitchara est ferm\u00e9","Activadas: las alertas llegan a tu tel\u00e9fono aunque Pitchara est\u00e9 cerrado","Ativados: os alertas chegam ao seu celular mesmo com o Pitchara fechado"],
["Blocked in your browser settings","Bloqu\u00e9es dans les r\u00e9glages du navigateur","Bloqueadas en los ajustes del navegador","Bloqueados nas configura\u00e7\u00f5es do navegador"],
["Not set up yet. Turn on phone alerts here in Settings","Pas encore configur\u00e9es. Activez les alertes sur t\u00e9l\u00e9phone ici, dans les R\u00e9glages","A\u00fan sin configurar. Activa las alertas en el tel\u00e9fono aqu\u00ed, en Ajustes","Ainda n\u00e3o configurados. Ative os alertas no celular aqui, em Configura\u00e7\u00f5es"],
["In-app alerts only (this browser cannot send phone alerts)","Alertes dans l\u2019app uniquement (ce navigateur ne peut pas envoyer d\u2019alertes sur t\u00e9l\u00e9phone)","Solo alertas dentro de la app (este navegador no puede enviar alertas al tel\u00e9fono)","Somente alertas no app (este navegador n\u00e3o pode enviar alertas ao celular)"],
["Teams you follow","\u00c9quipes suivies","Equipos que sigues","Times que voc\u00ea segue"],
["None yet. Tap the \u2606 on a team or match page.","Aucune pour l\u2019instant. Touchez \u2606 sur la page d\u2019une \u00e9quipe ou d\u2019un match.","Ninguno todav\u00eda. Toca \u2606 en la p\u00e1gina de un equipo o partido.","Nenhum ainda. Toque em \u2606 na p\u00e1gina de um time ou jogo."],
["None yet. Tap the \u2606 on a match or team page.","Aucune pour l\u2019instant. Touchez \u2606 sur la page d\u2019un match ou d\u2019une \u00e9quipe.","Ninguno todav\u00eda. Toca \u2606 en la p\u00e1gina de un partido o equipo.","Nenhum ainda. Toque em \u2606 na p\u00e1gina de um jogo ou time."],
["None yet. Tap the \u2606 on a team or match.","Aucune pour l\u2019instant. Touchez \u2606 sur une \u00e9quipe ou un match.","Ninguno todav\u00eda. Toca \u2606 en un equipo o partido.","Nenhum ainda. Toque em \u2606 em um time ou jogo."],
["Welcome guide","Guide de bienvenue","Gu\u00eda de bienvenida","Guia de boas-vindas"],
["Show welcome guide","Afficher le guide de bienvenue","Mostrar la gu\u00eda de bienvenida","Mostrar o guia de boas-vindas"],
["About","\u00c0 propos","Acerca de","Sobre"],
["Reload latest data","Recharger les derni\u00e8res donn\u00e9es","Recargar los \u00faltimos datos","Recarregar os dados mais recentes"],
["Clear saved data on this device","Effacer les donn\u00e9es enregistr\u00e9es sur cet appareil","Borrar los datos guardados en este dispositivo","Apagar os dados salvos neste dispositivo"],
["Reset","R\u00e9initialiser","Restablecer","Redefinir"],
["Cancel","Annuler","Cancelar","Cancelar"],
["Change","Modifier","Cambiar","Alterar"],
["Favourite team","\u00c9quipe favorite","Equipo favorito","Time favorito"],
["Welcome to Pitchara","Bienvenue sur Pitchara","Te damos la bienvenida a Pitchara","Boas-vindas ao Pitchara"],
["Live football with predictions you can check.","Le football en direct, avec des pronostics v\u00e9rifiables.","F\u00fatbol en directo con predicciones que puedes comprobar.","Futebol ao vivo com previs\u00f5es que voc\u00ea pode conferir."],
["Predictions next to the market","Pronostics face au march\u00e9","Predicciones junto al mercado","Previs\u00f5es ao lado do mercado"],
["Every match shows our chances beside the bookmakers\u2019, and the Model tab tracks how accurate both have been.","Chaque match affiche nos probabilit\u00e9s \u00e0 c\u00f4t\u00e9 de celles des bookmakers, et l\u2019onglet Mod\u00e8le suit la pr\u00e9cision des deux.","Cada partido muestra nuestras probabilidades junto a las de las casas de apuestas, y la pesta\u00f1a Modelo sigue la precisi\u00f3n de ambas.","Cada jogo mostra nossas chances ao lado das casas de apostas, e a aba Modelo acompanha a precis\u00e3o de ambas."],
["Live scores and lineups","Scores en direct et compositions","Resultados en directo y alineaciones","Placares ao vivo e escala\u00e7\u00f5es"],
["Minute, goals, cards and lineups for every league we cover.","Minute, buts, cartons et compositions pour chaque championnat couvert.","Minuto, goles, tarjetas y alineaciones de todas las ligas que cubrimos.","Minuto, gols, cart\u00f5es e escala\u00e7\u00f5es de todas as ligas que cobrimos."],
["Star a team to get alerts","Suivez une \u00e9quipe pour recevoir des alertes","Marca un equipo con estrella para recibir alertas","Marque um time com estrela para receber alertas"],
["Tap \u2606 on a team or match, then open Settings to turn on phone alerts. On iPhone, add Pitchara to your Home Screen first.","Touchez \u2606 sur une \u00e9quipe ou un match, puis ouvrez les R\u00e9glages pour activer les alertes sur t\u00e9l\u00e9phone. Sur iPhone, ajoutez d\u2019abord Pitchara \u00e0 l\u2019\u00e9cran d\u2019accueil.","Toca \u2606 en un equipo o partido y abre Ajustes para activar las alertas en el tel\u00e9fono. En iPhone, a\u00f1ade antes Pitchara a la pantalla de inicio.","Toque em \u2606 em um time ou jogo e abra as Configura\u00e7\u00f5es para ativar os alertas no celular. No iPhone, adicione antes o Pitchara \u00e0 Tela de In\u00edcio."],
["Get started","Commencer","Empezar","Come\u00e7ar"],
["Starting lineups","Compositions de d\u00e9part","Alineaciones iniciales","Escala\u00e7\u00f5es iniciais"],
["When confirmed team sheets are available","Quand les compositions officielles sont disponibles","Cuando est\u00e1n disponibles las alineaciones confirmadas","Quando as escala\u00e7\u00f5es confirmadas est\u00e3o dispon\u00edveis"],
["1 hour before","1 heure avant","1 hora antes","1 hora antes"],
["Reminder before a followed team's match","Rappel avant le match d\u2019une \u00e9quipe suivie","Recordatorio antes del partido de un equipo que sigues","Lembrete antes do jogo de um time que voc\u00ea segue"],
["Kick-off","Coup d\u2019envoi","Inicio","In\u00edcio"],
["When the match starts","Quand le match commence","Cuando empieza el partido","Quando o jogo come\u00e7a"],
["Half-time","Mi-temps","Descanso","Intervalo"],
["When the first half ends","Quand la premi\u00e8re mi-temps se termine","Cuando termina la primera parte","Quando o primeiro tempo termina"],
["Second-half kick-off","Reprise de la seconde p\u00e9riode","Inicio de la segunda parte","In\u00edcio do segundo tempo"],
["When the second half starts","Quand la seconde mi-temps commence","Cuando empieza la segunda parte","Quando o segundo tempo come\u00e7a"],
["Full-time","Fin du match","Final del partido","Fim de jogo"],
["When the match ends","Quand le match se termine","Cuando termina el partido","Quando o jogo termina"],
["Extra time","Prolongations","Pr\u00f3rroga","Prorroga\u00e7\u00e3o"],
["When extra time begins","Quand les prolongations commencent","Cuando empieza la pr\u00f3rroga","Quando a prorroga\u00e7\u00e3o come\u00e7a"],
["Sending-off","Carton rouge","Expulsi\u00f3n","Expuls\u00e3o"],
["When a red card is recorded","Quand un carton rouge est enregistr\u00e9","Cuando se registra una tarjeta roja","Quando um cart\u00e3o vermelho \u00e9 registrado"],
["Goals","Buts","Goles","Gols"],
["When a goal is recorded","Quand un but est marqu\u00e9","Cuando se marca un gol","Quando um gol \u00e9 marcado"],
["Bookmaker prices","Cotes des bookmakers","Cuotas de las casas de apuestas","Odds das casas de apostas"],
["Match winner","Vainqueur du match","Ganador del partido","Vencedor da partida"],
["Goals over / under","Buts plus / moins de","Goles m\u00e1s / menos de","Gols acima / abaixo de"],
["Both teams to score","Les deux \u00e9quipes marquent","Ambos equipos marcan","Ambas marcam"],
["Draw no bet","Rembours\u00e9 si match nul","Empate no acci\u00f3n","Empate anula aposta"],
["Draw is refunded.","Le match nul est rembours\u00e9.","El empate se devuelve.","O empate \u00e9 reembolsado."],
["Most likely exact scores","Scores exacts les plus probables","Marcadores exactos m\u00e1s probables","Resultados exatos mais prov\u00e1veis"],
["Market % includes the bookmaker margin here.","Le % march\u00e9 inclut ici la marge du bookmaker.","El % de mercado incluye aqu\u00ed el margen de la casa.","O % de mercado inclui aqui a margem da casa."],
["BEST","MEILLEURE","MEJOR","MELHOR"],
["Best","Meilleure","Mejor","Melhor"],
["MARKET","MARCH\u00c9","MERCADO","MERCADO"],
["PITCHARA","PITCHARA","PITCHARA","PITCHARA"],
["EDGE","\u00c9CART","VENTAJA","VANTAGEM"],
["Yes (GG)","Oui (GG)","S\u00ed (GG)","Sim (GG)"],
["No (NG)","Non (NG)","No (NG)","N\u00e3o (NG)"],
["Tap \u2606 beside any selection to save it.","Touchez \u2606 \u00e0 c\u00f4t\u00e9 d\u2019un choix pour l\u2019enregistrer.","Toca \u2606 junto a una selecci\u00f3n para guardarla.","Toque em \u2606 ao lado de uma sele\u00e7\u00e3o para guard\u00e1-la."],
["Bookmaker prices appear about 2\u20133 days before kick-off. Until then, these are Pitchara estimates.","Les cotes apparaissent 2 \u00e0 3 jours avant le coup d\u2019envoi. D\u2019ici l\u00e0, ce sont des estimations Pitchara.","Las cuotas aparecen 2\u20133 d\u00edas antes del inicio. Hasta entonces, son estimaciones de Pitchara.","As odds aparecem 2 a 3 dias antes do in\u00edcio. At\u00e9 l\u00e1, s\u00e3o estimativas do Pitchara."],
["Bookmaker prices could not be loaded. Showing Pitchara estimates.","Les cotes n\u2019ont pas pu \u00eatre charg\u00e9es. Estimations Pitchara affich\u00e9es.","No se pudieron cargar las cuotas. Mostrando estimaciones de Pitchara.","N\u00e3o foi poss\u00edvel carregar as odds. Mostrando estimativas do Pitchara."],
["\u25bc / \u25b2 = price shortened / drifted since we first saw it (shorter price = more likely). Best = highest price across bookmakers. Market % is the median price with the bookmaker margin removed. Edge is Pitchara minus market, in points. Pitchara has no proven edge over the market, and this is not betting advice.","\u25bc / \u25b2 = cote en baisse / en hausse depuis la premi\u00e8re observation (cote plus basse = plus probable). Meilleure = cote la plus haute parmi les bookmakers. March\u00e9 % = cote m\u00e9diane sans la marge. \u00c9cart = Pitchara moins march\u00e9, en points. Pitchara n\u2019a pas d\u2019avantage prouv\u00e9 sur le march\u00e9 et ce n\u2019est pas un conseil de pari.","\u25bc / \u25b2 = cuota a la baja / al alza desde que la vimos (cuota m\u00e1s baja = m\u00e1s probable). Mejor = la cuota m\u00e1s alta entre casas. Mercado % = cuota mediana sin el margen. Ventaja = Pitchara menos mercado, en puntos. Pitchara no tiene ventaja probada sobre el mercado y esto no es consejo de apuestas.","\u25bc / \u25b2 = odd em queda / alta desde a primeira vez que vimos (odd menor = mais prov\u00e1vel). Melhor = a maior odd entre as casas. Mercado % = odd mediana sem a margem. Vantagem = Pitchara menos mercado, em pontos. O Pitchara n\u00e3o tem vantagem comprovada sobre o mercado e isto n\u00e3o \u00e9 conselho de apostas."],
["Injuries & team news","Blessures et infos \u00e9quipe","Lesiones y noticias del equipo","Les\u00f5es e not\u00edcias do time"],
["Team news is not available for this fixture yet.","Les infos \u00e9quipe ne sont pas encore disponibles pour ce match.","Las noticias del equipo a\u00fan no est\u00e1n disponibles para este partido.","As not\u00edcias do time ainda n\u00e3o est\u00e3o dispon\u00edveis para este jogo."],
["Team news could not be loaded. Please check again later.","Impossible de charger les infos \u00e9quipe. R\u00e9essayez plus tard.","No se pudieron cargar las noticias. Int\u00e9ntalo m\u00e1s tarde.","N\u00e3o foi poss\u00edvel carregar. Tente novamente mais tarde."],
["No absences reported","Aucune absence signal\u00e9e","Sin bajas reportadas","Nenhuma aus\u00eancia informada"],
["Out","Absent","Baja","Fora"],
["Doubtful","Incertain","Duda","D\u00favida"],
["Suspended","Suspendu","Sancionado","Suspenso"],
["KEY","CL\u00c9","CLAVE","CHAVE"],
["Lineups confirmed","Compositions confirm\u00e9es","Alineaciones confirmadas","Escala\u00e7\u00f5es confirmadas"],
["Lineups not out yet","Compositions pas encore publi\u00e9es","Alineaciones a\u00fan no publicadas","Escala\u00e7\u00f5es ainda n\u00e3o divulgadas"],
["See the Lineups tab for the full XI.","Voir l\u2019onglet Compositions pour le XI complet.","Mira la pesta\u00f1a Alineaciones para el once completo.","Veja a aba Escala\u00e7\u00f5es para o onze completo."],
["Check again closer to kick-off.","Revenez plus pr\u00e8s du coup d\u2019envoi.","Vuelve a mirar m\u00e1s cerca del inicio.","Volte mais perto do in\u00edcio."],
["Latest headlines","Derni\u00e8res actualit\u00e9s","\u00daltimos titulares","\u00daltimas manchetes"],
["Absences are reported availability, not proof that a player will miss the match. KEY marks players with 5 or more goal contributions this season. Team news does not yet change Pitchara probabilities.","Les absences sont des disponibilit\u00e9s signal\u00e9es, pas la preuve qu\u2019un joueur manquera le match. CL\u00c9 = 5 contributions de but ou plus cette saison. Les infos \u00e9quipe ne modifient pas encore les probabilit\u00e9s Pitchara.","Las bajas son disponibilidad reportada, no prueba de que el jugador se pierda el partido. CLAVE = 5 o m\u00e1s participaciones en gol esta temporada. Las noticias a\u00fan no cambian las probabilidades de Pitchara.","As aus\u00eancias s\u00e3o disponibilidade informada, n\u00e3o prova de que o jogador perder\u00e1 o jogo. CHAVE = 5 ou mais participa\u00e7\u00f5es em gols nesta temporada. As not\u00edcias ainda n\u00e3o alteram as probabilidades do Pitchara."],
["just now","\u00e0 l\u2019instant","ahora mismo","agora mesmo"],
["Bookmaker prices are in the Market tab of the match page. Team news is in the Team news tab and does not yet change the probabilities.","Les cotes sont dans l\u2019onglet March\u00e9 de la page du match. Les infos \u00e9quipe sont dans l\u2019onglet Infos \u00e9quipe et ne modifient pas encore les probabilit\u00e9s.","Las cuotas est\u00e1n en la pesta\u00f1a Mercado. Las noticias est\u00e1n en la pesta\u00f1a Noticias del equipo y a\u00fan no cambian las probabilidades.","As odds est\u00e3o na aba Mercado. As not\u00edcias est\u00e3o na aba Not\u00edcias do time e ainda n\u00e3o alteram as probabilidades."],
["Edge","\u00c9cart","Ventaja","Vantagem"],
["Price moves","Mouvements de cotes","Cambios de cuotas","Mudan\u00e7as de odds"],
["When bookmaker win prices shift by 10% or more","Quand la cote de victoire bouge de 10 % ou plus","Cuando la cuota de victoria cambia un 10 % o m\u00e1s","Quando a odd de vit\u00f3ria muda 10% ou mais"],
["\ud83d\udcc8 Biggest price moves","\ud83d\udcc8 Plus fortes variations de cotes","\ud83d\udcc8 Mayores cambios de cuotas","\ud83d\udcc8 Maiores mudan\u00e7as de odds"],
["Win prices since first seen","Cotes de victoire depuis la premi\u00e8re observation","Cuotas de victoria desde que las vimos","Odds de vit\u00f3ria desde a primeira vez"],
["\u25bc = price shortened (seen as more likely). Not betting advice.","\u25bc = cote en baisse (vue comme plus probable). Pas un conseil de pari.","\u25bc = cuota a la baja (vista como m\u00e1s probable). No es consejo de apuestas.","\u25bc = odd em queda (vista como mais prov\u00e1vel). N\u00e3o \u00e9 conselho de apostas."],
["Video","Vid\u00e9o","V\u00eddeo","V\u00eddeo"],
["Risk level (share of your bankroll on one bet)","Niveau de risque (part de votre bankroll sur un pari)","Nivel de riesgo (parte de tu bankroll en una apuesta)","N\u00edvel de risco (parte da sua banca em uma aposta)"],
["Low","Faible","Bajo","Baixo"],
["Medium","Moyen","Medio","M\u00e9dio"],
["High","\u00c9lev\u00e9","Alto","Alto"],
["Risk picks for this match","Id\u00e9es par niveau de risque pour ce match","Ideas por nivel de riesgo para este partido","Ideias por n\u00edvel de risco para este jogo"],
["One idea per risk level, based on the bookmaker-implied chance.","Une id\u00e9e par niveau de risque, selon la probabilit\u00e9 implicite des bookmakers.","Una idea por nivel de riesgo, seg\u00fan la probabilidad impl\u00edcita de las casas.","Uma ideia por n\u00edvel de risco, com base na probabilidade impl\u00edcita das casas."],
["One idea per risk level, based on Pitchara estimates.","Une id\u00e9e par niveau de risque, selon les estimations Pitchara.","Una idea por nivel de riesgo, seg\u00fan las estimaciones de Pitchara.","Uma ideia por n\u00edvel de risco, com base nas estimativas do Pitchara."],
["Low risk","Risque faible","Riesgo bajo","Risco baixo"],
["Medium risk","Risque moyen","Riesgo medio","Risco m\u00e9dio"],
["High risk","Risque \u00e9lev\u00e9","Riesgo alto","Risco alto"],
["Most likely to land, small return","Tr\u00e8s probable, petit gain","Muy probable, poca ganancia","Mais prov\u00e1vel, retorno pequeno"],
["Around a coin flip","\u00c0 peu pr\u00e8s pile ou face","Casi un cara o cruz","Quase cara ou coroa"],
["Unlikely, bigger return","Peu probable, gain plus grand","Poco probable, mayor ganancia","Improv\u00e1vel, retorno maior"],
["Ideas, not advice. Every bet can lose, and Pitchara has no proven edge over the market.","Des id\u00e9es, pas des conseils. Tout pari peut perdre et Pitchara n\u2019a pas d\u2019avantage prouv\u00e9 sur le march\u00e9.","Ideas, no consejos. Toda apuesta puede perderse y Pitchara no tiene ventaja probada sobre el mercado.","Ideias, n\u00e3o conselhos. Toda aposta pode perder e o Pitchara n\u00e3o tem vantagem comprovada sobre o mercado."],
["Both teams score","Les deux \u00e9quipes marquent","Ambos equipos marcan","Ambas marcam"],
["Not both teams score","Pas les deux \u00e9quipes marquent","No marcan ambos equipos","N\u00e3o marcam ambas"],
["+ Tracker","+ Suivi","+ Seguimiento","+ Acompanhamento"],
["Profit by risk level","B\u00e9n\u00e9fice par niveau de risque","Beneficio por nivel de riesgo","Lucro por n\u00edvel de risco"],
["Risk","Risque","Riesgo","Risco"],
["Own stake","Mise libre","Apuesta propia","Aposta pr\u00f3pria"],
["Won","Gagn\u00e9s","Ganadas","Ganhas"],
["Current bankroll","Bankroll actuel","Bankroll actual","Banca atual"],
["Profit","B\u00e9n\u00e9fice","Beneficio","Lucro"],
["Yield","Rendement","Rendimiento","Rendimento"],
["Win rate","Taux de r\u00e9ussite","Tasa de acierto","Taxa de acerto"],
["Avg odds","Cote moyenne","Cuota media","Odd m\u00e9dia"],
["Profit factor","Facteur de profit","Factor de beneficio","Fator de lucro"],
["Max drawdown","Perte maximale","Ca\u00edda m\u00e1xima","Queda m\u00e1xima"],
["Longest loss run","Plus longue s\u00e9rie de pertes","Racha de p\u00e9rdidas m\u00e1s larga","Maior sequ\u00eancia de derrotas"],
["Add a bet","Ajouter un pari","A\u00f1adir una apuesta","Adicionar uma aposta"],
["Add bet","Ajouter le pari","A\u00f1adir apuesta","Adicionar aposta"],
["Match result","R\u00e9sultat du match","Resultado del partido","Resultado da partida"],
["Over/Under goals","Plus/Moins de buts","M\u00e1s/Menos goles","Mais/Menos gols"],
["Asian handicap","Handicap asiatique","H\u00e1ndicap asi\u00e1tico","Handicap asi\u00e1tico"],
["Double chance","Double chance","Doble oportunidad","Dupla chance"],
["Other","Autre","Otro","Outro"],
["Your bets","Vos paris","Tus apuestas","Suas apostas"],
["Bets","Paris","Apuestas","Apostas"],
["Profit by market","B\u00e9n\u00e9fice par march\u00e9","Beneficio por mercado","Lucro por mercado"],
["Deposit","D\u00e9p\u00f4t","Dep\u00f3sito","Dep\u00f3sito"],
["Withdraw","Retrait","Retirada","Saque"],
["Value check","V\u00e9rification de valeur","Comprobaci\u00f3n de valor","Verifica\u00e7\u00e3o de valor"],
["Check","V\u00e9rifier","Comprobar","Verificar"],
["Sign out","Se d\u00e9connecter","Cerrar sesi\u00f3n","Sair"],
["Enter the odds and your own probability.","Saisissez la cote et votre propre probabilit\u00e9.","Introduce la cuota y tu propia probabilidad.","Informe a odd e a sua pr\u00f3pria probabilidade."],
["This tracker records your own results. The model has no proven edge over the bookmakers, so do not treat its numbers as a reason to bet. Only bet what you can afford to lose.","Ce suivi enregistre vos propres r\u00e9sultats. Le mod\u00e8le n\u2019a pas d\u2019avantage prouv\u00e9 sur les bookmakers : ne voyez pas ses chiffres comme une raison de parier. Ne pariez que ce que vous pouvez perdre.","Este seguimiento registra tus propios resultados. El modelo no tiene ventaja probada sobre las casas, as\u00ed que no uses sus n\u00fameros como raz\u00f3n para apostar. Apuesta solo lo que puedas permitirte perder.","Este acompanhamento registra os seus pr\u00f3prios resultados. O modelo n\u00e3o tem vantagem comprovada sobre as casas, ent\u00e3o n\u00e3o use os n\u00fameros dele como motivo para apostar. Aposte apenas o que pode perder."],
["Match or description","Match ou description","Partido o descripci\u00f3n","Jogo ou descri\u00e7\u00e3o"],
["Pick, e.g. Chelsea","Choix, ex. Chelsea","Selecci\u00f3n, p. ej. Chelsea","Palpite, ex. Chelsea"],
["Odds, e.g. 1.85","Cote, ex. 1.85","Cuota, p. ej. 1.85","Odd, ex. 1.85"],
["Stake in GHS","Mise en GHS","Apuesta en GHS","Aposta em GHS"],
["Amount in GHS","Montant en GHS","Importe en GHS","Valor em GHS"],
["Odds","Cote","Cuota","Odd"],
["Your probability %","Votre probabilit\u00e9 %","Tu probabilidad %","Sua probabilidade %"],
["Deposit or withdraw","D\u00e9p\u00f4t ou retrait","Dep\u00f3sito o retirada","Dep\u00f3sito ou saque"],
["Team news","Infos \u00e9quipe","Noticias del equipo","Not\u00edcias do time"],
["Player availability and injury updates","Disponibilit\u00e9 des joueurs et blessures","Disponibilidad de jugadores y lesiones","Disponibilidade de jogadores e les\u00f5es"],
["Top football news","\u00c0 la une du football","Lo \u00faltimo del f\u00fatbol","Destaques do futebol"],
["New headlines from BBC Sport football","Nouveaux titres de BBC Sport Football","Nuevos titulares de BBC Sport Football","Novas manchetes do BBC Sport Football"],
["Scores and lineups from API-Football and football-data.org. Historical results and odds from football-data.co.uk. Predictions are statistical estimates, not betting advice.","Scores et compositions via API-Football et football-data.org. R\u00e9sultats et cotes historiques via football-data.co.uk. Les pronostics sont des estimations statistiques, pas des conseils de paris.","Resultados y alineaciones de API-Football y football-data.org. Resultados y cuotas hist\u00f3ricos de football-data.co.uk. Las predicciones son estimaciones estad\u00edsticas, no consejos de apuestas.","Placares e escala\u00e7\u00f5es da API-Football e da football-data.org. Resultados e odds hist\u00f3ricos da football-data.co.uk. As previs\u00f5es s\u00e3o estimativas estat\u00edsticas, n\u00e3o conselhos de apostas."],
["Search teams, players, leagues","Rechercher \u00e9quipes, joueurs, championnats","Buscar equipos, jugadores, ligas","Pesquisar times, jogadores, ligas"],

/* top scorers, player sheet, squad */
["Top scorers","Meilleurs buteurs","M\u00e1ximos goleadores","Artilheiros"],
["Tap a player for details. Goals this season from API-Football, updated every few hours.","Touchez un joueur pour les d\u00e9tails. Buts cette saison via API-Football, mis \u00e0 jour toutes les quelques heures.","Toca un jugador para ver detalles. Goles de esta temporada de API-Football, actualizados cada pocas horas.","Toque em um jogador para ver detalhes. Gols desta temporada da API-Football, atualizados a cada poucas horas."],
["Assists","Passes d\u00e9cisives","Asistencias","Assist\u00eancias"],
["Appearances","Apparitions","Partidos jugados","Jogos disputados"],
["Minutes","Minutes","Minutos","Minutos"],
["Goals per 90","Buts par 90 min","Goles por 90","Gols por 90"],
["Average rating","Note moyenne","Nota media","Nota m\u00e9dia"],
["Shots","Tirs","Tiros","Finaliza\u00e7\u00f5es"],
["Shots on target","Tirs cadr\u00e9s","Tiros a puerta","Chutes no alvo"],
["Key passes","Passes cl\u00e9s","Pases clave","Passes-chave"],
["Penalties scored","P\u00e9naltys marqu\u00e9s","Penaltis marcados","P\u00eanaltis marcados"],
["Yellow cards","Cartons jaunes","Tarjetas amarillas","Cart\u00f5es amarelos"],
["Red cards","Cartons rouges","Tarjetas rojas","Cart\u00f5es vermelhos"],
["Squad player","Joueur de l\u2019effectif","Jugador de la plantilla","Jogador do elenco"],
["Season statistics are shown for the league\u2019s top scorers. This player is not in that list yet.","Les statistiques de la saison sont affich\u00e9es pour les meilleurs buteurs du championnat. Ce joueur n\u2019est pas encore dans cette liste.","Las estad\u00edsticas de la temporada se muestran para los m\u00e1ximos goleadores de la liga. Este jugador a\u00fan no est\u00e1 en esa lista.","As estat\u00edsticas da temporada s\u00e3o exibidas para os artilheiros da liga. Este jogador ainda n\u00e3o est\u00e1 nessa lista."],
["Squad list, from API-Football.","Effectif, via API-Football.","Plantilla, de API-Football.","Elenco, da API-Football."],
["Statistics for this league this season, from API-Football.","Statistiques de ce championnat cette saison, via API-Football.","Estad\u00edsticas de esta liga esta temporada, de API-Football.","Estat\u00edsticas desta liga nesta temporada, da API-Football."],
["Goalkeepers","Gardiens","Porteros","Goleiros"],
["Defenders","D\u00e9fenseurs","Defensas","Defensores"],
["Midfielders","Milieux","Centrocampistas","Meio-campistas"],
["Forwards","Attaquants","Delanteros","Atacantes"],
["Goalkeeper","Gardien","Portero","Goleiro"],
["Defender","D\u00e9fenseur","Defensa","Defensor"],
["Midfielder","Milieu","Centrocampista","Meio-campista"],
["Attacker","Attaquant","Delantero","Atacante"],

/* table and team page */
["League table \u203a","Classement \u203a","Clasificaci\u00f3n \u203a","Classifica\u00e7\u00e3o \u203a"],
["Season predictor","Pr\u00e9dicteur de saison","Predictor de temporada","Previs\u00e3o da temporada"],
["Season predictor \u203a","Pr\u00e9dicteur de saison \u203a","Predictor de temporada \u203a","Previs\u00e3o da temporada \u203a"],
["Season simulation","Simulation de la saison","Simulaci\u00f3n de la temporada","Simula\u00e7\u00e3o da temporada"],
["Title","Titre","T\u00edtulo","T\u00edtulo"],
["Title race","Course au titre","Lucha por el t\u00edtulo","Disputa pelo t\u00edtulo"],
["Relegation","Rel\u00e9gation","Descenso","Rebaixamento"],
["Top 4","Top 4","Top 4","Top 4"],
["Pts","Pts","Pts","Pts"],
["GD","DB","DG","SG"],
["GF\u2013GA","BP\u2013BC","GF\u2013GC","GP\u2013GC"],
["W","V","G","V"],
["D","N","E","E"],
["L","D","P","D"],
["P","J","PJ","J"],
["Position","Position","Posici\u00f3n","Posi\u00e7\u00e3o"],
["Played","Jou\u00e9s","Jugados","Jogados"],
["Model rating","Note du mod\u00e8le","Valoraci\u00f3n del modelo","Avalia\u00e7\u00e3o do modelo"],
["Attack","Attaque","Ataque","Ataque"],
["Defence","D\u00e9fense","Defensa","Defesa"],
["100 is league average. Built from goals in earlier matches plus last season\u2019s points.","100 correspond \u00e0 la moyenne du championnat. Calcul\u00e9 \u00e0 partir des buts des matchs pr\u00e9c\u00e9dents et des points de la saison derni\u00e8re.","100 es la media de la liga. Calculado con los goles de partidos anteriores y los puntos de la temporada pasada.","100 \u00e9 a m\u00e9dia da liga. Calculado com os gols de jogos anteriores e os pontos da temporada passada."],
["100 is league average. Built from goals and shots in earlier matches plus last season\u2019s points.","100 correspond \u00e0 la moyenne du championnat. Calcul\u00e9 \u00e0 partir des buts et des tirs des matchs pr\u00e9c\u00e9dents et des points de la saison derni\u00e8re.","100 es la media de la liga. Calculado con los goles y tiros de partidos anteriores y los puntos de la temporada pasada.","100 \u00e9 a m\u00e9dia da liga. Calculado com os gols e finaliza\u00e7\u00f5es de jogos anteriores e os pontos da temporada passada."],
["Per game","Par match","Por partido","Por jogo"],
["per game","par match","por partido","por jogo"],
["Goals for","Buts marqu\u00e9s","Goles a favor","Gols pr\u00f3"],
["Goals against","Buts encaiss\u00e9s","Goles en contra","Gols contra"],
["On target","Cadr\u00e9s","A puerta","No alvo"],
["Conceded","Encaiss\u00e9s","Encajados","Sofridos"],
["Home and away","Domicile et ext\u00e9rieur","Local y visitante","Casa e fora"],
["Results","R\u00e9sultats","Resultados","Resultados"],
["Result","R\u00e9sultat","Resultado","Resultado"],
["Score","Score","Marcador","Placar"],
["Form","Forme","Forma","Forma"],
["Results in this league this season, before this match.","R\u00e9sultats dans ce championnat cette saison, avant ce match.","Resultados en esta liga esta temporada, antes de este partido.","Resultados nesta liga nesta temporada, antes deste jogo."],
["Form uses each team\u2019s five latest league results before this fixture. Opponent positions are their current table positions, shown only as rough context\u2014not their rank when that match was played. H = home, A = away.","La forme utilise les cinq derniers r\u00e9sultats de championnat de chaque \u00e9quipe avant ce match. Les positions des adversaires sont leurs positions actuelles au classement, donn\u00e9es \u00e0 titre indicatif\u2014pas leur rang au moment du match. H = domicile, A = ext\u00e9rieur.","La forma usa los cinco \u00faltimos resultados de liga de cada equipo antes de este partido. Las posiciones de los rivales son las actuales en la tabla, solo como contexto aproximado, no su puesto cuando se jug\u00f3 ese partido. H = local, A = visitante.","A forma usa os cinco \u00faltimos resultados de liga de cada time antes deste jogo. As posi\u00e7\u00f5es dos advers\u00e1rios s\u00e3o as atuais na tabela, apenas como contexto aproximado, n\u00e3o a coloca\u00e7\u00e3o na \u00e9poca do jogo. H = casa, A = fora."],
["Expected goals","Buts attendus","Goles esperados","Gols esperados"],
["Over 2.5 goals","Plus de 2,5 buts","M\u00e1s de 2,5 goles","Mais de 2,5 gols"],
["Both score","Les deux marquent","Ambos marcan","Ambos marcam"],
["vs","contre","vs","x"],

/* match page */
["Before kick-off","Avant le coup d\u2019envoi","Antes del inicio","Antes do in\u00edcio"],
["Match timeline","Chronologie du match","Cronolog\u00eda del partido","Linha do tempo da partida"],
["Missing players","Joueurs absents","Jugadores ausentes","Jogadores ausentes"],
["Substitutes","rempla\u00e7ants","Suplentes","Reservas"],
["Goal","But","Gol","Gol"],
["Own goal","But contre son camp","Gol en propia","Gol contra"],
["Penalty goal","But sur p\u00e9nalty","Gol de penalti","Gol de p\u00eanalti"],
["Substitution","Remplacement","Cambio","Substitui\u00e7\u00e3o"],
["Yellow Card","Carton jaune","Tarjeta amarilla","Cart\u00e3o amarelo"],
["Red Card","Carton rouge","Tarjeta roja","Cart\u00e3o vermelho"],
["Lineups usually appear about an hour before kick-off.","Les compositions apparaissent g\u00e9n\u00e9ralement environ une heure avant le coup d\u2019envoi.","Las alineaciones suelen aparecer una hora antes del inicio.","As escala\u00e7\u00f5es costumam aparecer cerca de uma hora antes do in\u00edcio."],
["Loading lineups\u2026","Chargement des compositions\u2026","Cargando alineaciones\u2026","Carregando escala\u00e7\u00f5es\u2026"],
["Live score, minute and events refresh about every minute during matches.","Le score, la minute et les \u00e9v\u00e9nements se mettent \u00e0 jour environ chaque minute pendant les matchs.","El marcador, el minuto y los eventos se actualizan cada minuto aproximadamente durante los partidos.","O placar, o minuto e os eventos s\u00e3o atualizados cerca de uma vez por minuto durante os jogos."],
["The two teams are shaded. Tap a team for its page.","Les deux \u00e9quipes sont surlign\u00e9es. Touchez une \u00e9quipe pour sa page.","Los dos equipos est\u00e1n sombreados. Toca un equipo para ver su p\u00e1gina.","Os dois times est\u00e3o destacados. Toque em um time para ver a p\u00e1gina dele."],
["Live win probability","Probabilit\u00e9 de victoire en direct","Probabilidad de victoria en directo","Probabilidade de vit\u00f3ria ao vivo"],
["An estimate from the score, the minute, red cards and our pre-match model. It moves after every goal and is not a betting tip.","Une estimation bas\u00e9e sur le score, la minute, les cartons rouges et notre mod\u00e8le d\u2019avant-match. Elle \u00e9volue \u00e0 chaque but et n\u2019est pas un conseil de pari.","Una estimaci\u00f3n a partir del marcador, el minuto, las tarjetas rojas y nuestro modelo previo al partido. Cambia con cada gol y no es un consejo de apuestas.","Uma estimativa com base no placar, no minuto, nos cart\u00f5es vermelhos e no nosso modelo pr\u00e9-jogo. Muda a cada gol e n\u00e3o \u00e9 uma dica de aposta."],
["How the win chances changed during the match","\u00c9volution des chances de victoire pendant le match","C\u00f3mo cambiaron las opciones de victoria durante el partido","Como as chances de vit\u00f3ria mudaram durante o jogo"],
["Now","Maintenant","Ahora","Agora"],
["half time","mi-temps","descanso","intervalo"],
["The model recap appears after the next data update (twice a day).","Le bilan du mod\u00e8le appara\u00eet apr\u00e8s la prochaine mise \u00e0 jour des donn\u00e9es (deux fois par jour).","El resumen del modelo aparece tras la pr\u00f3xima actualizaci\u00f3n de datos (dos veces al d\u00eda).","O resumo do modelo aparece ap\u00f3s a pr\u00f3xima atualiza\u00e7\u00e3o de dados (duas vezes por dia)."],
["No model for this competition yet. Score and time only.","Pas encore de mod\u00e8le pour cette comp\u00e9tition. Score et heure uniquement.","Todav\u00eda no hay modelo para esta competici\u00f3n. Solo marcador y hora.","Ainda n\u00e3o h\u00e1 modelo para esta competi\u00e7\u00e3o. Apenas placar e hor\u00e1rio."],
["No prediction yet. football-data lists fixtures a day or two before the round.","Pas encore de pronostic. football-data publie les matchs un jour ou deux avant la journ\u00e9e.","Todav\u00eda no hay predicci\u00f3n. football-data publica los partidos uno o dos d\u00edas antes de la jornada.","Ainda n\u00e3o h\u00e1 previs\u00e3o. A football-data publica os jogos um ou dois dias antes da rodada."],
["Football headlines","Actualit\u00e9s football","Titulares de f\u00fatbol","Manchetes do futebol"],
["Headlines come from free football RSS feeds. Tap one to read it on the publisher\u2019s site.","Les titres viennent de flux RSS de football gratuits. Touchez-en un pour le lire sur le site de l\u2019\u00e9diteur.","Los titulares vienen de feeds RSS de f\u00fatbol gratuitos. Toca uno para leerlo en el sitio del editor.","As manchetes v\u00eam de feeds RSS de futebol gratuitos. Toque em uma para ler no site do editor."],

/* model tab */
["How predictions are made: our percentages start from the bookmaker average and are adjusted using what about 30,000 past matches showed. Our stats-only model was behind the market and added nothing on top of it, so it is only used when odds are missing, and for expected goals and What if.","Comment sont faits les pronostics : nos pourcentages partent de la moyenne des bookmakers et sont ajust\u00e9s d\u2019apr\u00e8s ce qu\u2019ont montr\u00e9 environ 30 000 matchs pass\u00e9s. Notre mod\u00e8le statistique \u00e9tait derri\u00e8re le march\u00e9 et n\u2019apportait rien en plus ; il n\u2019est donc utilis\u00e9 que sans cotes, ainsi que pour les buts attendus et Et si.","C\u00f3mo se hacen las predicciones: nuestros porcentajes parten del promedio de las casas de apuestas y se ajustan con lo que mostraron unos 30.000 partidos pasados. Nuestro modelo solo de estad\u00edsticas iba por detr\u00e1s del mercado y no aportaba nada extra, as\u00ed que solo se usa cuando faltan cuotas, y para los goles esperados y \u00bfY si?.","Como as previs\u00f5es s\u00e3o feitas: nossas porcentagens partem da m\u00e9dia das casas de apostas e s\u00e3o ajustadas com o que cerca de 30.000 jogos passados mostraram. Nosso modelo s\u00f3 de estat\u00edsticas ficou atr\u00e1s do mercado e n\u00e3o acrescentou nada, ent\u00e3o s\u00f3 \u00e9 usado quando faltam odds, e para gols esperados e E se."],
["Model performance","Performance du mod\u00e8le","Rendimiento del modelo","Desempenho do modelo"],
["How accurate are our % predictions?","Nos pronostics en % sont-ils fiables ?","\u00bfQu\u00e9 tan precisas son nuestras predicciones en %?","Qu\u00e3o precisas s\u00e3o nossas previs\u00f5es em %?"],
["Prediction error","Erreur de pr\u00e9diction","Error de predicci\u00f3n","Erro de previs\u00e3o"],
["lower = better","plus bas = mieux","m\u00e1s bajo = mejor","menor = melhor"],
["Brier score (error)","Score de Brier (erreur)","Puntuaci\u00f3n de Brier (error)","Pontua\u00e7\u00e3o de Brier (erro)"],
["Model log loss","Log loss du mod\u00e8le","Log loss del modelo","Log loss do modelo"],
["Market log loss","Log loss du march\u00e9","Log loss del mercado","Log loss do mercado"],
["Market","March\u00e9","Mercado","Mercado"],
["\u25cf Model","\u25cf Mod\u00e8le","\u25cf Modelo","\u25cf Modelo"],
["\u25cf Market","\u25cf March\u00e9","\u25cf Mercado","\u25cf Mercado"],
["Model vs market","Mod\u00e8le vs march\u00e9","Modelo vs mercado","Modelo x mercado"],
["Model vs market over time","Mod\u00e8le vs march\u00e9 au fil du temps","Modelo vs mercado a lo largo del tiempo","Modelo x mercado ao longo do tempo"],
["Model versus market over time","Mod\u00e8le contre march\u00e9 au fil du temps","Modelo frente al mercado a lo largo del tiempo","Modelo contra mercado ao longo do tempo"],
["Candles","Bougies","Velas","Velas"],
["Line","Ligne","L\u00ednea","Linha"],
["Touch and drag to inspect","Touchez et faites glisser pour inspecter","Toca y arrastra para inspeccionar","Toque e arraste para inspecionar"],
["tap to open full screen","touchez pour passer en plein \u00e9cran","toca para abrir a pantalla completa","toque para abrir em tela cheia"],
["Season stats","Stats de la saison","Estad\u00edsticas de la temporada","Estat\u00edsticas da temporada"],
["Right picks","Bons pronostics","Aciertos","Acertos"],
["Happened","R\u00e9alis\u00e9","Ocurri\u00f3","Aconteceu"],
["Model said","Le mod\u00e8le disait","El modelo dec\u00eda","O modelo dizia"],
["Biggest model vs market gaps","Plus grands \u00e9carts mod\u00e8le/march\u00e9","Mayores diferencias modelo vs mercado","Maiores diferen\u00e7as modelo x mercado"],
["Gap","\u00c9cart","Diferencia","Diferen\u00e7a"],
["Tested on earlier seasons","Test\u00e9 sur les saisons pr\u00e9c\u00e9dentes","Probado en temporadas anteriores","Testado em temporadas anteriores"],
["How this model was checked \u203a","Comment ce mod\u00e8le a \u00e9t\u00e9 v\u00e9rifi\u00e9 \u203a","C\u00f3mo se comprob\u00f3 este modelo \u203a","Como este modelo foi verificado \u203a"],
["Each version\u2019s settings were fixed before it saw the season shown. The market scored better both times.","Les r\u00e9glages de chaque version ont \u00e9t\u00e9 fix\u00e9s avant qu\u2019elle ne voie la saison affich\u00e9e. Le march\u00e9 a fait mieux les deux fois.","Los ajustes de cada versi\u00f3n se fijaron antes de ver la temporada mostrada. El mercado puntu\u00f3 mejor las dos veces.","As configura\u00e7\u00f5es de cada vers\u00e3o foram definidas antes de ela ver a temporada exibida. O mercado se saiu melhor nas duas vezes."],
["2016/17, first version","2016/17, premi\u00e8re version","2016/17, primera versi\u00f3n","2016/17, primeira vers\u00e3o"],
["2017/18, improved version","2017/18, version am\u00e9lior\u00e9e","2017/18, versi\u00f3n mejorada","2017/18, vers\u00e3o melhorada"],
["Lower is better for both. Prediction error is log loss and Brier score is another probability-error measure. Market means the bookmaker average, without margin.","Plus bas = mieux pour les deux. L\u2019erreur de pr\u00e9diction est le log loss et le score de Brier est une autre mesure de l\u2019erreur de probabilit\u00e9. March\u00e9 = moyenne des bookmakers, sans marge.","M\u00e1s bajo es mejor en ambos. El error de predicci\u00f3n es el log loss y la puntuaci\u00f3n de Brier es otra medida del error de probabilidad. Mercado es el promedio de las casas de apuestas, sin margen.","Menor \u00e9 melhor nos dois. O erro de previs\u00e3o \u00e9 o log loss e a pontua\u00e7\u00e3o de Brier \u00e9 outra medida do erro de probabilidade. Mercado \u00e9 a m\u00e9dia das casas de apostas, sem margem."],
["Market means the bookmaker average with the margin removed. The model uses results and shots only, not injuries or lineups.","March\u00e9 = moyenne des bookmakers, marge retir\u00e9e. Le mod\u00e8le n\u2019utilise que les r\u00e9sultats et les tirs, pas les blessures ni les compositions.","Mercado es el promedio de las casas de apuestas sin margen. El modelo solo usa resultados y tiros, no lesiones ni alineaciones.","Mercado \u00e9 a m\u00e9dia das casas de apostas sem a margem. O modelo usa apenas resultados e finaliza\u00e7\u00f5es, n\u00e3o les\u00f5es nem escala\u00e7\u00f5es."],
["A big gap usually means the market knows something the model cannot see, such as injuries or lineups.","Un grand \u00e9cart signifie souvent que le march\u00e9 sait quelque chose que le mod\u00e8le ne voit pas, comme des blessures ou les compositions.","Una gran diferencia suele significar que el mercado sabe algo que el modelo no ve, como lesiones o alineaciones.","Uma grande diferen\u00e7a costuma indicar que o mercado sabe algo que o modelo n\u00e3o v\u00ea, como les\u00f5es ou escala\u00e7\u00f5es."],
["A gap this small is not a real edge.","Un \u00e9cart aussi faible n\u2019est pas un v\u00e9ritable avantage.","Una diferencia tan peque\u00f1a no es una ventaja real.","Uma diferen\u00e7a t\u00e3o pequena n\u00e3o \u00e9 uma vantagem real."],
["No real change from the model.","Aucun vrai changement par rapport au mod\u00e8le.","Sin cambios reales respecto al modelo.","Nenhuma mudan\u00e7a real em rela\u00e7\u00e3o ao modelo."],
["This model has no proven edge over the bookmakers. Do not stake money on its numbers.","Ce mod\u00e8le n\u2019a aucun avantage prouv\u00e9 sur les bookmakers. Ne pariez pas d\u2019argent sur ses chiffres.","Este modelo no tiene una ventaja demostrada sobre las casas de apuestas. No apuestes dinero con sus n\u00fameros.","Este modelo n\u00e3o tem vantagem comprovada sobre as casas de apostas. N\u00e3o aposte dinheiro com base nos n\u00fameros dele."],

/* tracker */
["Sign in to use the tracker","Connectez-vous pour utiliser le suivi","Inicia sesi\u00f3n para usar el seguimiento","Entre para usar o acompanhamento"],
["Send login link","Envoyer le lien de connexion","Enviar enlace de acceso","Enviar link de acesso"],
["Your bets, private to you","Vos paris, priv\u00e9s","Tus apuestas, privadas","Suas apostas, privadas"],
["Enter your email and you will get a login link. Your bets and bankroll are saved privately to your account, and nobody else can read them.","Saisissez votre e-mail pour recevoir un lien de connexion. Vos paris et votre bankroll sont enregistr\u00e9s en priv\u00e9 sur votre compte et personne d\u2019autre ne peut les lire.","Introduce tu correo y recibir\u00e1s un enlace de acceso. Tus apuestas y tu banca se guardan en privado en tu cuenta y nadie m\u00e1s puede leerlas.","Digite seu e-mail e voc\u00ea receber\u00e1 um link de acesso. Suas apostas e sua banca ficam salvas em privado na sua conta e ningu\u00e9m mais pode l\u00ea-las."],

["\u2605 My teams","\u2605 Mes \u00e9quipes","\u2605 Mis equipos","\u2605 Meus times"],
["My teams","Mes \u00e9quipes","Mis equipos","Meus times"],
["No matches for this league between yesterday and tomorrow.","Aucun match pour ce championnat entre hier et demain.","No hay partidos de esta liga entre ayer y ma\u00f1ana.","Nenhum jogo desta liga entre ontem e amanh\u00e3."],
["Choose exactly which alerts you want. Switch any item off to stop receiving that type.","Choisissez pr\u00e9cis\u00e9ment les alertes souhait\u00e9es. D\u00e9sactivez un \u00e9l\u00e9ment pour ne plus recevoir ce type d\u2019alerte.","Elige exactamente qu\u00e9 alertas quieres. Desactiva un elemento para dejar de recibir ese tipo.","Escolha exatamente quais alertas voc\u00ea quer. Desative um item para parar de receber esse tipo."],
["Phone notification sounds are controlled by your Android notification settings. Turning a type off here stops that type of alert.","Les sons des notifications sur t\u00e9l\u00e9phone sont g\u00e9r\u00e9s par les r\u00e9glages de notification d\u2019Android. D\u00e9sactiver un type ici arr\u00eate ce type d\u2019alerte.","Los sonidos de las notificaciones del tel\u00e9fono dependen de los ajustes de notificaci\u00f3n de Android. Desactivar un tipo aqu\u00ed detiene ese tipo de alerta.","Os sons das notifica\u00e7\u00f5es no celular s\u00e3o controlados pelas configura\u00e7\u00f5es de notifica\u00e7\u00e3o do Android. Desativar um tipo aqui interrompe esse tipo de alerta."],
["Send a test alert","Envoyer une alerte test","Enviar una alerta de prueba","Enviar um alerta de teste"],
["Default","Par d\u00e9faut","Predeterminado","Padr\u00e3o"],
["Each event has a fitting sound.","Chaque \u00e9v\u00e9nement a un son adapt\u00e9.","Cada evento tiene un sonido adecuado.","Cada evento tem um som adequado."],
["Match status","\u00c9tat du match","Estado del partido","Status da partida"],
["Kick-off, half-time and extra time","Coup d\u2019envoi, mi-temps et prolongations","Inicio, descanso y pr\u00f3rroga","In\u00edcio, intervalo e prorroga\u00e7\u00e3o"],
["Match ended","Match termin\u00e9","Partido terminado","Jogo encerrado"],
["Full-time and completed matches","Fin de match et matchs termin\u00e9s","Final de partido y partidos completados","Fim de jogo e partidas conclu\u00eddas"],
["Goal disallowed","But refus\u00e9","Gol anulado","Gol anulado"],
["When a goal is ruled out","Quand un but est annul\u00e9","Cuando se anula un gol","Quando um gol \u00e9 anulado"],
["When a player is sent off","Quand un joueur est exclu","Cuando un jugador es expulsado","Quando um jogador \u00e9 expulso"],
["Team news and BBC Sport headlines","Infos \u00e9quipe et titres de BBC Sport","Noticias del equipo y titulares de BBC Sport","Not\u00edcias do time e manchetes da BBC Sport"],
["Sound behaviour","Comportement des sons","Comportamiento del sonido","Comportamento do som"],
["These controls change sounds played while Pitchara is open. Phone alerts received while Pitchara is closed use Android notification settings.","Ces r\u00e9glages changent les sons jou\u00e9s quand Pitchara est ouvert. Les alertes re\u00e7ues quand Pitchara est ferm\u00e9 utilisent les r\u00e9glages de notification d\u2019Android.","Estos controles cambian los sonidos mientras Pitchara est\u00e1 abierto. Las alertas recibidas con Pitchara cerrado usan los ajustes de notificaci\u00f3n de Android.","Estes controles alteram os sons tocados enquanto o Pitchara est\u00e1 aberto. Os alertas recebidos com o Pitchara fechado usam as configura\u00e7\u00f5es de notifica\u00e7\u00e3o do Android."],
["Pitchara notifications","Notifications Pitchara","Notificaciones de Pitchara","Notifica\u00e7\u00f5es do Pitchara"],
["Close","Fermer","Cerrar","Fechar"],
["Your match alerts and football news","Vos alertes de match et l\u2019actu football","Tus alertas de partidos y noticias de f\u00fatbol","Seus alertas de jogos e not\u00edcias de futebol"],
["Mark all read","Tout marquer comme lu","Marcar todo como le\u00eddo","Marcar tudo como lido"],
["No notifications yet. Match events and new BBC Sport headlines will appear here.","Aucune notification pour l\u2019instant. Les \u00e9v\u00e9nements de match et les nouveaux titres de BBC Sport appara\u00eetront ici.","A\u00fan no hay notificaciones. Los eventos de los partidos y los nuevos titulares de BBC Sport aparecer\u00e1n aqu\u00ed.","Nenhuma notifica\u00e7\u00e3o ainda. Eventos de jogos e novas manchetes da BBC Sport aparecer\u00e3o aqui."],
/* leagues */
["Belgian Pro League","Pro League belge","Liga Pro belga","Liga Pro Belga"],
["Turkish S\u00fcper Lig","S\u00fcper Lig turque","S\u00fcper Lig turca","S\u00fcper Lig Turca"],
["Greek Super League","Super League grecque","Superliga griega","Superliga Grega"],
["Swiss Super League","Super League suisse","Superliga suiza","Superliga Su\u00ed\u00e7a"],
["Austrian Bundesliga","Bundesliga autrichienne","Bundesliga austriaca","Bundesliga Austr\u00edaca"],
["Scottish Premiership","Premiership \u00e9cossaise","Premiership escocesa","Campeonato Escoc\u00eas"],
["Argentina Liga Profesional","Liga Profesional argentine","Liga Profesional argentina","Liga Profesional Argentina"],
["Brazil S\u00e9rie A","S\u00e9rie A br\u00e9silienne","Serie A de Brasil","Brasileir\u00e3o S\u00e9rie A"]
];

/* patterns: {1} = translated capture, $1 = raw capture */
var P=[
[/^updated (.+)$/,"mis \u00e0 jour {1}","actualizado {1}","atualizado {1}"],
[/^(\d+) bookmakers$/,"$1 bookmakers","$1 casas","$1 casas"],
[/^(\d+) min ago$/,"il y a $1 min","hace $1 min","h\u00e1 $1 min"],
[/^(\d+) h ago$/,"il y a $1 h","hace $1 h","h\u00e1 $1 h"],
[/^(\d+) days ago$/,"il y a $1 jours","hace $1 d\u00edas","h\u00e1 $1 dias"],
[/^(\d+) unavailable$/,"$1 indisponible(s)","$1 baja(s)","$1 indispon\u00edvel(is)"],
[/^Teams are usually announced about 1 hour before kick-off\.$/,"Les compositions sont g\u00e9n\u00e9ralement publi\u00e9es environ 1 h avant le coup d\u2019envoi.","Las alineaciones suelen publicarse 1 h antes del inicio.","As escala\u00e7\u00f5es costumam sair cerca de 1 h antes do in\u00edcio."],
[/^Teams are usually announced about 1 hour before kick-off(?: \(in about (.+)\))?\.$/,"Les compositions sont g\u00e9n\u00e9ralement publi\u00e9es environ 1 h avant le coup d\u2019envoi (dans environ $1).","Las alineaciones suelen publicarse 1 h antes del inicio (en unas $1).","As escala\u00e7\u00f5es costumam sair cerca de 1 h antes do in\u00edcio (em cerca de $1)."],
[/^Over (\d\.\d)$/,"Plus de $1","M\u00e1s de $1","Mais de $1"],
[/^Under (\d\.\d)$/,"Moins de $1","Menos de $1","Menos de $1"],
[/^Draw or (.+)$/,"Nul ou $1","Empate o $1","Empate ou $1"],
[/^(.+) or Draw$/,"$1 ou nul","$1 o empate","$1 ou empate"],
[/^([A-Z][\w.'\u2019&-]*(?: [\w.'\u2019&-]+){0,3}) or ([A-Z][\w.'\u2019&-]*(?: [\w.'\u2019&-]+){0,3})$/,"$1 ou $2","$1 o $2","$1 ou $2"],
[/^(.+) \u00b7 Draw no bet$/,"$1 \u00b7 rembours\u00e9 si nul","$1 \u00b7 empate no acci\u00f3n","$1 \u00b7 empate anula aposta"],
[/^(\d)% \u00b7 (GHS .+)$/,"$1 % \u00b7 $2","$1 % \u00b7 $2","$1% \u00b7 $2"],
[/^Open stakes: (GHS [^(]+?)(?: \((\d+)% of bankroll\))?(?:\. Above 10% is a lot to have at risk at once\.)?$/,"Mises ouvertes : $1","Apuestas abiertas: $1","Apostas abertas: $1"],
[/^(.+) to win$/,"$1 gagne","$1 gana","$1 vence"],
[/^(Over|Under) (\d\.\d) goals$/,"$1 $2 buts","$1 $2 goles","$1 $2 gols"],
[/^(.+) \(draw no bet\)$/,"$1 (rembours\u00e9 si nul)","$1 (empate no acci\u00f3n)","$1 (empate anula aposta)"],
[/^Exact score (.+)$/,"Score exact $1","Resultado exacto $1","Resultado exato $1"],
[/^best (\d+\.\d\d)$/,"meilleure $1","mejor $1","melhor $1"],
[/^Started with (.+)$/,"D\u00e9part avec $1","Empezaste con $1","Come\u00e7ou com $1"],
[/^(\d+) open$/,"$1 ouvert(s)","$1 abierta(s)","$1 aberta(s)"],
[/^WON (.+)$/,"GAGN\u00c9 $1","GANADA $1","GANHOU $1"],
[/^LOST (.+)$/,"PERDU $1","PERDIDA $1","PERDEU $1"],
[/^Win chance now: (.+)$/,"Chances de victoire maintenant : $1","Opciones de victoria ahora: $1","Chances de vit\u00f3ria agora: $1"],
[/^(\d+) yrs$/,"$1 ans","$1 a\u00f1os","$1 anos"],
[/^(\d+) teams$/,"$1 \u00e9quipes","$1 equipos","$1 times"],
[/^(\d+) matches$/,"$1 matchs","$1 partidos","$1 jogos"],
[/^(\d+) apps$/,"$1 matchs","$1 partidos","$1 jogos"],
[/^(\d+) ast$/,"$1 pd","$1 asist.","$1 assist."],
[/^(\d+) games played$/,"$1 matchs jou\u00e9s","$1 partidos jugados","$1 jogos disputados"],
[/^(\d+) in play$/,"$1 en cours","$1 en juego","$1 em andamento"],
[/^\u25cf Live now \((\d+)\)$/,"\u25cf En direct ($1)","\u25cf En vivo ($1)","\u25cf Ao vivo ($1)"],
[/^LIVE \u00b7 (.+)$/,"EN DIRECT \u00b7 $1","EN VIVO \u00b7 $1","AO VIVO \u00b7 $1"],
[/^Last (\d+) matches$/,"$1 derniers matchs","\u00daltimos $1 partidos","\u00daltimos $1 jogos"],
[/^Projected (\d+) points$/,"$1 points projet\u00e9s","$1 puntos proyectados","$1 pontos projetados"],
[/^(\d+)(?:st|nd|rd|th)$/,"$1e","$1.\u00ba","$1\u00ba"],
[/^No\. (\d+) in the scoring table$/,"N\u00b0 $1 du classement des buteurs","N.\u00ba $1 en la tabla de goleadores","N\u00ba $1 na tabela de artilheiros"],
[/^No\. (\d+)$/,"N\u00b0 $1","N.\u00ba $1","N\u00ba $1"],
[/^GD ([+\-\u2212]?\d+)$/,"DB $1","DG $1","SG $1"],
[/^(\d+) pts$/,"$1 pts","$1 pts","$1 pts"],
[/^(\d+)\/(\d+) points$/,"$1/$2 points","$1/$2 puntos","$1/$2 pontos"],
[/^(\d+) points$/,"$1 points","$1 puntos","$1 pontos"],
[/^(\d+) scored$/,"$1 marqu\u00e9s","$1 marcados","$1 marcados"],
[/^(\d+) conceded$/,"$1 encaiss\u00e9s","$1 encajados","$1 sofridos"],
[/^([\d.]+) shots$/,"$1 tirs","$1 tiros","$1 finaliza\u00e7\u00f5es"],
[/^([\d.]+) on target per match$/,"$1 cadr\u00e9s par match","$1 a puerta por partido","$1 no alvo por jogo"],
[/^([\d.]+) goals scored and ([\d.]+) conceded per match$/,"$1 buts marqu\u00e9s et $2 encaiss\u00e9s par match","$1 goles a favor y $2 en contra por partido","$1 gols marcados e $2 sofridos por jogo"],
[/^League position (\d+)$/,"Position au classement : $1","Posici\u00f3n en la liga: $1","Posi\u00e7\u00e3o na liga: $1"],
[/^\u00b7 opponent currently (\d+)(?:st|nd|rd|th)$/,"\u00b7 adversaire actuellement $1e","\u00b7 rival actualmente $1.\u00ba","\u00b7 advers\u00e1rio atualmente $1\u00ba"],
[/^(Home|Away) record before this fixture: (\d+)W (\d+)D (\d+)L$/,"Bilan ({l1}) avant ce match : $2V $3N $4D","Balance ({l1}) antes de este partido: $2G $3E $4P","Retrospecto ({l1}) antes deste jogo: $2V $3E $4D"],
[/^(.+) win: model (\d+)%, market (\d+)%$/,"$1 gagne : mod\u00e8le $2%, march\u00e9 $3%","Gana $1: modelo $2%, mercado $3%","$1 vence: modelo $2%, mercado $3%"],
[/^(?!.*['\u2019]s\b)(.{2,28}) attack$/,"Attaque de $1","Ataque de $1","Ataque de $1"],
[/^(?!.*['\u2019]s\b)(.{2,28}) defence$/,"D\u00e9fense de $1","Defensa de $1","Defesa de $1"],
[/^at (?!.*['\u2019]s\b)(.{2,28})$/,"\u00e0 $1","en $1","em $1"],
[/^v (?!.*['\u2019]s\b)(.{2,28})$/,"contre $1","vs $1","x $1"],
[/^A \u00b7 (.+) \u00b7$/,"E \u00b7 $1 \u00b7","V \u00b7 $1 \u00b7","F \u00b7 $1 \u00b7"],
[/^H \u00b7 (.+) \u00b7$/,"D \u00b7 $1 \u00b7","L \u00b7 $1 \u00b7","C \u00b7 $1 \u00b7"],
[/^Result (\d): ([WDL])$/,"R\u00e9sultat $1 : {2}","Resultado $1: {2}","Resultado $1: {2}"],
[/^Result: (home win|draw|away win) \((.+)\)$/,"R\u00e9sultat : {1} ($2)","Resultado: {1} ($2)","Resultado: {1} ($2)"],
[/^home win$/,"victoire \u00e0 domicile","victoria local","vit\u00f3ria da casa"],
[/^away win$/,"victoire \u00e0 l\u2019ext\u00e9rieur","victoria visitante","vit\u00f3ria do visitante"],
[/^draw$/,"match nul","empate","empate"],
[/^Model ahead by ([\d.]+)$/,"Mod\u00e8le devant de $1","Modelo por delante por $1","Modelo \u00e0 frente por $1"],
[/^Market ahead by ([\d.]+)$/,"March\u00e9 devant de $1","Mercado por delante por $1","Mercado \u00e0 frente por $1"],
[/^Expected goals (.+)$/,"Buts attendus $1","Goles esperados $1","Gols esperados $1"],
[/^Phone alerts: (.+)$/,"Alertes sur t\u00e9l\u00e9phone : {1}","Alertas en el tel\u00e9fono: {1}","Alertas no celular: {1}"],
[/^Data updated: (.+)\.$/,"Donn\u00e9es mises \u00e0 jour : $1.","Datos actualizados: $1.","Dados atualizados: $1."],
[/^data updated (.+)$/,"donn\u00e9es mises \u00e0 jour $1","datos actualizados $1","dados atualizados $1"],
[/^season (.+)$/,"saison $1","temporada $1","temporada $1"],
[/^updated (.+)$/,"mis \u00e0 jour {1}","actualizado {1}","atualizado {1}"],
[/^(.+) is newly promoted, so the model has little to go on\. The market knows more\.$/,"$1 vient de monter, le mod\u00e8le a donc peu d\u2019\u00e9l\u00e9ments. Le march\u00e9 en sait plus.","$1 acaba de ascender, as\u00ed que el modelo tiene poco en lo que basarse. El mercado sabe m\u00e1s.","$1 acabou de subir, ent\u00e3o o modelo tem pouco em que se basear. O mercado sabe mais."],
[/^The model gave this result (\d+)%, the market (\d+)%\. One match says little about a model, so see the Model tab for the whole season\.$/,"Le mod\u00e8le donnait ce r\u00e9sultat \u00e0 $1%, le march\u00e9 \u00e0 $2%. Un seul match en dit peu sur un mod\u00e8le : voyez l\u2019onglet Mod\u00e8le pour toute la saison.","El modelo daba este resultado un $1%, el mercado un $2%. Un solo partido dice poco de un modelo, as\u00ed que mira la pesta\u00f1a Modelo para toda la temporada.","O modelo dava este resultado com $1%, o mercado com $2%. Um jogo diz pouco sobre um modelo, ent\u00e3o veja a aba Modelo para a temporada toda."],
[/^4,000 simulated seasons from the model\. Ratings stay fixed after (\d+) games, so treat these as rough, not as forecasts to bet on\.$/,"4 000 saisons simul\u00e9es par le mod\u00e8le. Les notes restent fig\u00e9es apr\u00e8s $1 matchs : consid\u00e9rez ces chiffres comme approximatifs, pas comme des pr\u00e9visions sur lesquelles parier.","4.000 temporadas simuladas por el modelo. Las valoraciones quedan fijas tras $1 partidos, as\u00ed que t\u00f3malas como aproximadas, no como pron\u00f3sticos para apostar.","4.000 temporadas simuladas pelo modelo. As avalia\u00e7\u00f5es ficam fixas ap\u00f3s $1 jogos, ent\u00e3o trate os n\u00fameros como aproximados, n\u00e3o como previs\u00f5es para apostar."],
[/^Green edge: top 4\. Red edge: bottom 3\. After (\d+) games each\.$/,"Bord vert : top 4. Bord rouge : 3 derniers. Apr\u00e8s $1 matchs chacun.","Borde verde: top 4. Borde rojo: tres \u00faltimos. Tras $1 partidos cada uno.","Borda verde: top 4. Borda vermelha: tr\u00eas \u00faltimos. Ap\u00f3s $1 jogos cada um."],
[/^Between (\d+ \w{3}) and (\d+ \w{3}), when the model said X%, how often did it happen\? Faded rows have under 20 cases\.$/,"Entre le {1} et le {2}, quand le mod\u00e8le annon\u00e7ait X %, \u00e0 quelle fr\u00e9quence cela s\u2019est-il produit ? Les lignes p\u00e2les ont moins de 20 cas.","Entre el {1} y el {2}, cuando el modelo dec\u00eda X%, \u00bfcon qu\u00e9 frecuencia ocurri\u00f3? Las filas atenuadas tienen menos de 20 casos.","Entre {1} e {2}, quando o modelo dizia X%, com que frequ\u00eancia aconteceu? As linhas esmaecidas t\u00eam menos de 20 casos."],
[/^Lower log loss is better\. On (\d+) matches the model and the market are level\. A gap this small means nothing\. Simulations and probabilities use results and shots only\.$/,"Un log loss plus bas est meilleur. Sur $1 matchs, le mod\u00e8le et le march\u00e9 sont au m\u00eame niveau. Un \u00e9cart aussi faible ne signifie rien. Les simulations et probabilit\u00e9s n\u2019utilisent que les r\u00e9sultats et les tirs.","Un log loss m\u00e1s bajo es mejor. En $1 partidos, el modelo y el mercado est\u00e1n igualados. Una diferencia tan peque\u00f1a no significa nada. Las simulaciones y probabilidades usan solo resultados y tiros.","Um log loss menor \u00e9 melhor. Em $1 jogos, o modelo e o mercado est\u00e3o empatados. Uma diferen\u00e7a t\u00e3o pequena n\u00e3o significa nada. As simula\u00e7\u00f5es e probabilidades usam apenas resultados e finaliza\u00e7\u00f5es."],
[/^Live feed updated (.+?) ago\. Free feed: scores can run about 5 minutes behind\.$/,"Flux mis \u00e0 jour il y a $1. Flux gratuit : les scores peuvent avoir environ 5 minutes de retard.","Datos actualizados hace $1. Fuente gratuita: los resultados pueden ir unos 5 minutos retrasados.","Feed atualizado h\u00e1 $1. Feed gratuito: os placares podem atrasar cerca de 5 minutos."],
[/^Feed updated (.+?) ago\. Most competitions refresh about every minute; the free feed for the top leagues can run about 5 minutes behind\. Kick-off times are in your local time\.$/,"Flux mis \u00e0 jour il y a $1. La plupart des comp\u00e9titions se rafra\u00eechissent environ chaque minute ; le flux gratuit des grands championnats peut avoir environ 5 minutes de retard. Les heures de coup d\u2019envoi sont en heure locale.","Datos actualizados hace $1. La mayor\u00eda de las competiciones se actualizan cada minuto aproximadamente; la fuente gratuita de las grandes ligas puede ir unos 5 minutos retrasada. Las horas de inicio est\u00e1n en tu hora local.","Feed atualizado h\u00e1 $1. A maioria das competi\u00e7\u00f5es atualiza cerca de uma vez por minuto; o feed gratuito das principais ligas pode atrasar cerca de 5 minutos. Os hor\u00e1rios de in\u00edcio est\u00e3o no seu fuso local."]
];

var WD={en:["Mon","Tue","Wed","Thu","Fri","Sat","Sun"],fr:["lun.","mar.","mer.","jeu.","ven.","sam.","dim."],es:["lun","mar","mi\u00e9","jue","vie","s\u00e1b","dom"],pt:["seg","ter","qua","qui","sex","s\u00e1b","dom"]};
var MO={en:["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],fr:["janv.","f\u00e9vr.","mars","avr.","mai","juin","juil.","ao\u00fbt","sept.","oct.","nov.","d\u00e9c."],es:["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"],pt:["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"]};
var UNIT={day:["jour","d\u00eda","dia"],hour:["heure","hora","hora"],minute:["minute","minuto","minuto"]};

function nz(s){return s.replace(/\u2019/g,"'").replace(/\s+/g," ").trim()}
var MAP={fr:Object.create(null),es:Object.create(null),pt:Object.create(null)},NAV={fr:{"Home":"Accueil"},es:{"Home":"Inicio"},pt:{"Home":"In\u00edcio"}};
R.forEach(function(r){["fr","es","pt"].forEach(function(l){MAP[l][nz(r[0])]=r[IDX[l]]})});

var memo={fr:Object.create(null),es:Object.create(null),pt:Object.create(null)};
function sub(tpl,m,l){return tpl.replace(/\{l(\d)\}/g,function(_,i){var v=m[+i];return v==null?"":((tr(v,l)||v).toLowerCase())}).replace(/\{(\d)\}/g,function(_,i){var v=m[+i];return v==null?"":(tr(v,l)||v)}).replace(/\$(\d)/g,function(_,i){return m[+i]==null?"":m[+i]})}
function dateTok(s,l){
  if(!/^[0-9A-Za-z \u2013:,\-]+$/.test(s))return null;
  var toks=s.split(/(\s+)/),hit=false,ok=true;
  var out=toks.map(function(t){
    if(!/[A-Za-z]/.test(t))return t;
    var up=t===t.toUpperCase()&&t.length>1,i=-1,arr=null,k;
    for(k=0;k<7;k++)if(WD.en[k].toLowerCase()===t.toLowerCase()){i=k;arr=WD;break}
    if(i<0)for(k=0;k<12;k++)if(MO.en[k].toLowerCase()===t.toLowerCase()){i=k;arr=MO;break}
    if(i<0){ok=false;return t}
    hit=true;var r=arr[l][i];return up?r.toUpperCase():r});
  return ok&&hit?out.join(""):null}
function ago(m,l){var n=+m[1],u=m[2].replace(/s$/,"").replace(/^mins?$/,"minute"),w=UNIT[u];if(!w)return null;var i=IDX[l]-1,name=w[i],pl=n===1?"":(l==="fr"?"s":"s");
  if(l==="fr")return"il y a "+n+" "+name+pl;if(l==="es")return"hace "+n+" "+name+pl;return"h\u00e1 "+n+" "+name+pl}
function tr(s,l){
  if(l==="en")return null;var key=nz(s);if(!key)return null;
  var mm=memo[l];if(key in mm)return mm[key];
  var out=null,m;
  if(MAP[l][key]!==undefined)out=MAP[l][key];
  if(out===null&&(m=key.match(/^(\d+) (days?|hours?|minutes?|mins?) ago$/)))out=ago(m,l);
  if(out===null)for(var i=0;i<P.length;i++){m=key.match(P[i][0]);if(m){out=sub(P[i][IDX[l]],m,l);break}}
  if(out===null&&key.indexOf(" \u00b7 ")>0){var ch=false,parts=key.split(" \u00b7 ").map(function(x){var t=tr(x,l);if(t!==null&&t!==x)ch=true;return t===null?x:t});if(ch)out=parts.join(" \u00b7 ")}
  if(out===null)out=dateTok(key,l);
  mm[key]=out;return out}
function trIn(s,l,el){
  if(el&&el.closest&&el.closest("#n")){var nv=NAV[l][nz(s)];if(nv)return nv}
  return tr(s,l)}

var TM=new WeakMap(),AM=new WeakMap(),ATTR=["placeholder","aria-label","title"];
function skip(el){return !el||/^(SCRIPT|STYLE|TEXTAREA|INPUT|NOSCRIPT)$/.test(el.tagName)||(el.closest&&el.closest("[data-notr]"))}
function doText(n){var el=n.parentElement;if(skip(el))return;var v=n.nodeValue,m=TM.get(n),o=(m&&v===m.t)?m.o:v;
  var t=o;if(L!=="en"){var lead=o.match(/^\s*/)[0],trail=o.match(/\s*$/)[0],r=trIn(o,L,el);if(r!==null&&r!==undefined)t=lead+r+trail}
  if(t!==v)n.nodeValue=t;
  if(t!==o||m)TM.set(n,{o:o,t:t})}
function doAttr(el){if(!el||/^(SCRIPT|STYLE|NOSCRIPT)$/.test(el.tagName)||(el.closest&&el.closest("[data-notr]")))return;var rec=AM.get(el)||{};ATTR.forEach(function(a){var v=el.getAttribute(a);if(v==null)return;var m=rec[a],o=(m&&v===m.t)?m.o:v,t=o;
  if(L!=="en"){var r=trIn(o,L,el);if(r!=null)t=r}
  if(t!==v)el.setAttribute(a,t);if(t!==o||m)rec[a]={o:o,t:t}});AM.set(el,rec)}
function walk(root){
  if(root.nodeType===3){doText(root);return}
  if(root.nodeType!==1)return;
  if(skip(root))return;
  if(root.hasAttribute&&ATTR.some(function(a){return root.hasAttribute(a)}))doAttr(root);
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT,null),n;
  while(n=w.nextNode()){if(n.nodeType===3)doText(n);else if(!skip(n)&&ATTR.some(function(a){return n.hasAttribute(a)}))doAttr(n)}}

function chips(id){return '<div id="'+id+'" data-keep="1" style="display:flex;flex-wrap:wrap;gap:8px">'+Object.keys(LANGS).map(function(k){var on=k===L;return '<button data-lang="'+k+'" data-notr="1" style="flex:1;min-width:76px;padding:10px 4px;border-radius:12px;border:1px solid '+(on?"var(--ac)":"var(--line)")+';background:'+(on?"var(--ac)":"none")+';color:'+(on?"#fff":"var(--tx)")+';font:700 13px system-ui;min-height:44px">'+LANGS[k]+"</button>"}).join("")+"</div>"}
function inject(){
  var panel=document.getElementById("setsheet");
  if(panel&&!panel.querySelector("#langrow")){
    var root=panel.firstElementChild,hdr=root&&root.firstElementChild;
    if(hdr){var d=document.createElement("div");d.id="langrow";d.innerHTML='<div class="s" style="margin:19px 4px 7px;font-weight:800;letter-spacing:.06em;text-transform:uppercase;font-size:10px">Language</div><button type="button" data-lang-open="1" style="display:flex;align-items:center;gap:12px;width:100%;min-height:54px;padding:10px 4px;border:0;border-top:1px solid var(--line);background:none;color:var(--tx);text-align:left;font:600 14px system-ui"><span style="width:24px;text-align:center;color:var(--mu)">文</span><span style="flex:1">Language</span><span class="s">'+LANGS[L]+'</span><span style="font-size:22px;color:var(--mu)">›</span></button>';hdr.insertAdjacentElement("afterend",d);if(L!=="en")walk(d)}
  }
  var modal=document.getElementById("langsheet");
  if(modal){var list=modal.querySelector("#langchoices");if(list&&!list.children.length)list.innerHTML=Object.keys(LANGS).map(function(k){return '<button type="button" data-lang="'+k+'" data-notr="1" style="display:flex;align-items:center;gap:12px;width:100%;padding:14px 4px;border:0;border-top:1px solid var(--line);background:none;color:var(--tx);text-align:left;font:600 14px system-ui"><span style="width:22px;color:'+(k===L?'var(--ac)':'var(--mu)')+'">'+(k===L?'◉':'○')+'</span><span style="flex:1">'+LANGS[k]+'</span></button>'}).join("")}
  var w=document.getElementById("welsheet");
  if(w&&!w.querySelector("#welang")){var p2=w.firstElementChild,last=p2&&p2.lastElementChild;if(last){var e=document.createElement("div");e.id="welang";e.style.cssText="margin-top:16px";e.innerHTML=chips("welchips");p2.insertBefore(e,last)}}
}
function refreshChips(){["langchips","welchips"].forEach(function(id){var c=document.getElementById(id);if(c)c.outerHTML=chips(id)})}
function setLang(k){if(!LANGS[k])return;L=k;try{localStorage.setItem("fiq_lang",k)}catch(e){}
  document.documentElement.lang=k;walk(document.body);var lr=document.getElementById("langrow");if(lr)walk(lr);var sh=document.getElementById("langsheet");if(sh)sh.remove();inject();if(L!=="en")walk(document.getElementById("langrow")||document.body)}


var pend=[],sched=false;
function flush(){sched=false;var q=pend;pend=[];inject();if(L==="en")return;
  try{q.forEach(function(x){if(document.contains(x))walk(x)})}catch(e){}}
var cfg={childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:ATTR};
var obs=new MutationObserver(function(ms){
  ms.forEach(function(m){if(m.type==="childList"){m.addedNodes.forEach(function(n){pend.push(n)})}else if(m.type==="characterData"){pend.push(m.target)}else if(m.type==="attributes"){pend.push(m.target)}});
  if(!sched){sched=true;(window.requestAnimationFrame||setTimeout)(flush)}});
document.addEventListener("click",function(e){
 var open=e.target.closest&&e.target.closest("[data-lang-open]");
 if(open){e.preventDefault();e.stopPropagation();var old=document.getElementById("langsheet");if(old)old.remove();var d=document.createElement("div");d.id="langsheet";d.style.cssText="position:fixed;inset:0;z-index:180;background:rgba(0,0,0,.58);display:flex;align-items:flex-end;justify-content:center";d.innerHTML='<div role="dialog" aria-modal="true" style="width:100%;max-width:520px;background:var(--card);color:var(--tx);border-radius:20px 20px 0 0;padding:18px 16px calc(20px + env(safe-area-inset-bottom))"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px"><b style="font-size:18px">Language</b><button data-lang-close="1" style="border:0;background:none;color:var(--mu);font-size:23px">×</button></div><div id="langchoices"></div></div>';document.body.appendChild(d);inject();return}
 var close=e.target.closest&&e.target.closest("[data-lang-close]");if(close||e.target.id==="langsheet"){e.preventDefault();e.stopPropagation();document.getElementById("langsheet")?.remove();return}
 var b=e.target.closest&&e.target.closest("[data-lang]");if(!b)return;e.preventDefault();e.stopPropagation();setLang(b.dataset.lang)
},true);
function start(){document.documentElement.lang=L;inject();if(L!=="en")walk(document.body);obs.observe(document.body,cfg)}
if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
window.__i18n={set:setLang,get:function(){return L},tr:function(s,l){return tr(s,l||L)}};
})();
