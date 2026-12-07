// Tutti i contenuti del cruciverba di Filippo.
// r/c = riga/colonna della prima lettera, d = A (orizzontale) | D (verticale)
export const GRID = { rows: 15, cols: 18 };

export const WORDS = [
  {
    n: 1, d: "A", w: "MOTTA", r: 0, c: 6, icon: "wine", place: "Bardolino",
    clue: "Festa a Bardolino dopo la quale Filippo è uscito ubriaco urlando.",
    title: "Va weee, Pippi Calzelunghe!",
    story: "Festa alla Motta, Bardolino. La serata va come deve andare e Filippo esce dal locale ubriaco, con il lago come unico pubblico. E sul lungolago parte l'urlo che è entrato nella storia: «Va weee, Pippi Calzelunghe!». Nessuno ha mai capito a chi fosse rivolto."
  },
  {
    n: 1, d: "D", w: "MAESTRA", r: 0, c: 6, icon: "mountain", place: "Pampeago",
    clue: "Sembrava una ___ di sci: la ragazza di Pampeago salvata in rubrica con 'FQ' e il camion dei pompieri.",
    title: "Salvata come «FQ»",
    story: "Pampeago, settimana sulla neve. Filippo conosce una ragazza che sembrava proprio una maestra di sci. Il numero finisce in rubrica, ma non con il nome: salvata come «FQ», con l'emoji del camion dei pompieri e la faccina triste. Il significato della sigla lo conosce solo lui."
  },
  {
    n: 2, d: "A", w: "NURSE", r: 2, c: 0, icon: "cross", place: "Pag",
    clue: "\"I'm a ___, Pag!\": urlato dopo aver cercato di salvare Cesta dalla rissa coi buttafuori.",
    title: "I'm a nurse, Pag!",
    story: "Pag, Croazia. Cesta finisce in mezzo a una rissa con i buttafuori e Filippo si butta dentro per tirarlo fuori. Risultato: le prende anche lui. Ma prima, con la dignità del vero professionista sanitario, urla la frase leggendaria: «I'm a nurse, Pag!». Il giuramento l'ha fatto lì, prima ancora della laurea."
  },
  {
    n: 3, d: "D", w: "SNUS", r: 2, c: 3, icon: "zap", place: "La Voliera",
    clue: "Bustina sotto il labbro: quello troppo potente ha steso il buttafuori della Voliera.",
    title: "KO tecnico alla Voliera",
    story: "Una bustina sotto il labbro, niente di che. Solo che quello snus era troppo potente, e a farne le spese è stato il buttafuori della Voliera: steso. Non da un pugno, da una bustina."
  },
  {
    n: 4, d: "D", w: "INFERMIERE", r: 3, c: 8, icon: "stethoscope", place: "Laurea",
    clue: "Cosa è diventato il festeggiato: ora può salvare vite (e dire \"I'm a nurse\" in ogni rissa).",
    title: "Dottore in Infermieristica",
    story: "Dopo anni di studio, tirocini, turni ed esami, Filippo è ufficialmente infermiere. Adesso può salvare vite per davvero e dire «I'm a nurse» in qualsiasi rissa, questa volta con tanto di pergamena. Congratulazioni, Dottore!"
  },
  {
    n: 5, d: "A", w: "CULOTANGHER", r: 4, c: 2, icon: "beer", place: "Tangherfest",
    clue: "Soprannome nato alla Tangherfest, quando Rava lo ha scaraventato a terra dalle sue spalle: ha pagato il lato B.",
    title: "La nascita di «Culo Tangher»",
    story: "Tangherfest. Filippo è sulle spalle di Rava, in cima al mondo. Un attimo dopo Rava lo scaraventa a terra e ad atterrare per primo è il lato B. Da quel giorno ha un soprannome che non si toglierà più: «Culo Tangher»."
  },
  {
    n: 6, d: "D", w: "HOTATLETICA", r: 4, c: 10, icon: "shower", place: "Pag",
    clue: "Film per adulti il cui titolo è apparso in notifica sull'iPhone durante la doccia, a vacanza a Pag.",
    title: "La notifica nella doccia",
    story: "Vacanza a Pag. Filippo è sotto la doccia e il suo iPhone resta sul tavolo, davanti a tutti. Arriva una notifica con il titolo di un film per adulti: «Hot Atletica». L'hanno letta tutti, e nessuno se l'è più dimenticata."
  },
  {
    n: 7, d: "D", w: "POLSO", r: 5, c: 15, icon: "bandage", place: "Prima di Tenerife",
    clue: "Cosa si è rotto Filippo prima di partire per Tenerife.",
    title: "Partenza col gesso",
    story: "Il viaggio a Tenerife è prenotato e il conto alla rovescia è partito. Poco prima di partire Filippo si rompe il polso. Rinunciare? Neanche per sogno: parte lo stesso. Quello che è successo dopo lo raccontano le altre parole."
  },
  {
    n: 8, d: "D", w: "COBRA", r: 5, c: 17, icon: "snake", place: "Pampeago",
    clue: "Il marchio di snus di Pampeago: morde più di un serpente.",
    title: "Il morso del Cobra",
    story: "A Pampeago lo snus del gruppo era il Cobra, e il nome non era un caso: morde più di un serpente. Chi l'ha provato ricorda bene la botta."
  },
  {
    n: 9, d: "A", w: "TELEFONO", r: 6, c: 10, icon: "phone", place: "Zante & Tenerife",
    clue: "A Zante e Tenerife, distratto in mare di notte da alcune ragazze, gli hanno rubato anche questo.",
    title: "Il telefono (e non solo)",
    story: "Zante, poi Tenerife: stessa storia, due volte. Bagno in mare di notte, alcune ragazze che lo distraggono e, mentre lui è distratto, spariscono le sue cose, telefono compreso. Fregato una volta può capitare. Due volte è già una tradizione."
  },
  {
    n: 10, d: "D", w: "STEMPIA", r: 8, c: 4, icon: "wind", place: "Ovunque",
    clue: "Zona della fronte di Filippo che col vento diventa protagonista.",
    title: "Quando tira vento",
    story: "Con il vento a favore, Filippo sta benissimo. Quando il vento gira, le stempiature diventano le protagoniste della foto. Si dice che porti una fronte spaziosa, adatta a contenere tutto quello che ha studiato per la laurea."
  },
  {
    n: 11, d: "A", w: "VOMITINO", r: 8, c: 6, icon: "car", place: "Festa dell'uva 2024",
    clue: "Regalo lasciato da Filippo nella Mercedes del Cesta, alla festa dell'uva 2024.",
    title: "Un regalo per la Mercedes",
    story: "Festa dell'uva 2024. L'uva c'era, e a quanto pare anche tutto il resto. Al ritorno in macchina Filippo ha lasciato un ricordino nella Mercedes del Cesta. La macchina e Cesta lo ricordano ancora."
  },
  {
    n: 12, d: "A", w: "TENERIFE", r: 10, c: 7, icon: "palm", place: "Tenerife",
    clue: "Isola del night club, del privé e delle mutandine al volo.",
    title: "Quello che succede a Tenerife…",
    story: "Polso rotto, sì, ma Tenerife non si salta. L'isola gli ha regalato una notte da leggenda: un night club, un privé e delle mutandine al volo. Quello che succede a Tenerife di solito resta a Tenerife, ma stavolta no."
  },
  {
    n: 13, d: "A", w: "PERIZOMA", r: 12, c: 7, icon: "heart", place: "Tenerife",
    clue: "Capo ricevuto in un privé a Tenerife, da un Filippo ubriaco e molto accogliente.",
    title: "Il souvenir del privé",
    story: "Altri portano a casa una calamita. Filippo, nel privé del night di Tenerife, ubriaco e molto accogliente, si è fatto lanciare un perizoma. Tra i souvenir dei suoi viaggi è il più chiacchierato."
  },
  {
    n: 14, d: "A", w: "BARBAGIANNI", r: 14, c: 3, icon: "owl", place: "Al bancone",
    clue: "Rapace notturno con cui Filippo ha apostrofato un barista, chiedendo una birra.",
    title: "Dai barbagianni, dammi na birra!",
    story: "Il bancone è pieno e Filippo ha sete. Per farsi notare dal barista usa un approccio tutto suo: «Dai barbagianni, dammi na birra!». Non si sa se la birra sia arrivata. Si sa che il barista non l'ha dimenticato."
  }
];

// "Trova la falsa": [contesto, frase vera, frase falsa]
export const QUIZ = [
  ["La rissa coi buttafuori: Filippo cerca di salvare Cesta e urla qualcosa prima di prenderle anche lui.", "Ha urlato \"I'm a nurse, Pag!\"", "Ha urlato \"Sono un medico, lasciatelo stare!\""],
  ["Dopo la festa alla Motta a Bardolino, Filippo esce ubriaco e grida qualcosa sul lungolago.", "\"Va weee, Pippi Calzelunghe!\"", "\"Va weee, Heidi Calzelunghe!\""],
  ["Al bar Filippo si rivolge al barista per ordinare da bere.", "\"Dai barbagianni, dammi na birra!\"", "\"Dai gufo reale, dammi un chupito!\""],
  ["A Pampeago, la ragazza che sembrava una maestra di sci.", "L'ha salvata in rubrica come \"FQ\" con il camion dei pompieri e la faccina triste", "L'ha salvata in rubrica come \"Maestra Sci\" con la faccina innamorata"],
  ["Alla Tangherfest, Filippo è sulle spalle di Rava.", "Rava lo ha scaraventato a terra e da lì è nato \"culo tangher\"", "Rava lo ha posato con delicatezza e lui ha vinto il torneo"],
  ["La doccia durante la vacanza a Pag.", "Sul suo iPhone è comparsa una notifica con un titolo da film per adulti e l'hanno visto tutti", "Sul suo iPhone è comparsa la notifica di un'e-mail dell'università e nessuno ha visto niente"],
  ["Il privé nel night club a Tenerife.", "Filippo, ubriaco, si è fatto lanciare le mutandine", "Filippo, sobrio come un monaco, ha lasciato una mancia da 200 euro"],
  ["La festa dell'uva 2024, in macchina.", "Filippo ha vomitato nella Mercedes del Cesta", "Filippo ha vomitato nella Panda di Bortol"],
  ["Alla Voliera, una bustina di snus troppo potente.", "Ha steso il buttafuori della Voliera", "Ha steso Filippo, che si è addormentato sul divanetto"],
  ["A Pampeago, il marchio di snus del gruppo.", "Era il Cobra, che morde più di un serpente", "Era il Pitone, delicato come una caramella alla menta"],
  ["Poco prima di partire per Tenerife.", "Filippo si è rotto il polso, ma è partito lo stesso", "Filippo ha perso il passaporto e ha rischiato di restare a casa"],
  ["Bagno in mare di notte, a Zante e a Tenerife.", "Distratto da alcune ragazze, gli hanno rubato il telefono", "Distratto da alcune ragazze, ha perso le chiavi della macchina"]
];
