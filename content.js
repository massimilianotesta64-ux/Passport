// Trilingual course content. Every item exists in en / it / es, so all six directions work.
const UNITS = [
 { id:'u1', theme:{en:'Greetings & café',it:'Saluti e caffè',es:'Saludos y café'},
   city:{it:'Roma',es:'Madrid',en:'London'},
   words:[
    {en:'hello',it:'ciao',es:'hola'},
    {en:'good morning',it:'buongiorno',es:'buenos días'},
    {en:'thank you',it:'grazie',es:'gracias'},
    {en:'please',it:'per favore',es:'por favor'},
    {en:'coffee',it:'caffè',es:'café'},
    {en:'water',it:'acqua',es:'agua'},
    {en:'yes',it:'sì',es:'sí'},
    {en:'goodbye',it:'arrivederci',es:'adiós'}],
   sents:[
    {en:'Good morning, how are you?',it:'Buongiorno, come stai?',es:'Buenos días, ¿cómo estás?'},
    {en:'I am fine, thank you.',it:'Sto bene, grazie.',es:'Estoy bien, gracias.'},
    {en:'A coffee, please.',it:'Un caffè, per favore.',es:'Un café, por favor.'},
    {en:'My name is Marco.',it:'Mi chiamo Marco.',es:'Me llamo Marco.'},
    {en:'Nice to meet you.',it:'Piacere di conoscerti.',es:'Encantado de conocerte.'},
    {en:'A glass of water, please.',it:'Un bicchiere d\'acqua, per favore.',es:'Un vaso de agua, por favor.'}],
   talk:[ // checkpoint role-play: npc line, then correct reply + two wrong
    {npc:{en:'Hi! What would you like?',it:'Ciao! Cosa prendi?',es:'¡Hola! ¿Qué te pongo?'},
     ok:{en:'A coffee, please.',it:'Un caffè, per favore.',es:'Un café, por favor.'},
     no:[{en:'Goodbye, thank you.',it:'Arrivederci, grazie.',es:'Adiós, gracias.'},{en:'My name is Marco.',it:'Mi chiamo Marco.',es:'Me llamo Marco.'}]},
    {npc:{en:'Anything else?',it:'Altro?',es:'¿Algo más?'},
     ok:{en:'A glass of water, please.',it:'Un bicchiere d\'acqua, per favore.',es:'Un vaso de agua, por favor.'},
     no:[{en:'Good morning.',it:'Buongiorno.',es:'Buenos días.'},{en:'Nice to meet you.',it:'Piacere di conoscerti.',es:'Encantado de conocerte.'}]}],
   tip:{
    it:{say:'Un caffè, per favore.',note:{en:'In Italy "un caffè" is an espresso. Ask for "un caffè americano" for a long one, and never order a cappuccino after lunch if you want to blend in.',es:'En Italia "un caffè" es un espresso. Pide "un caffè americano" si lo quieres largo, y no pidas capuchino después de comer si quieres pasar por local.'}},
    es:{say:'¿Me pones un café?',note:{en:'Spaniards rarely say "can I have". At the bar they say "¿Me pones...?" (will you put me...?). A "cortado" is an espresso with a splash of milk.',it:'In Spagna al bar si dice "¿Me pones...?" (mi metti...?) invece di "posso avere". Un "cortado" è un caffè macchiato.'}},
    en:{say:'Cheers!',note:{it:'In Gran Bretagna "cheers" non serve solo per brindare: vuol dire anche "grazie" e perfino "ciao".',es:'En Gran Bretaña "cheers" no es solo para brindar: también significa "gracias" e incluso "adiós".'}}}
 },
 { id:'u2', theme:{en:'Eating out',it:'Al ristorante',es:'En el restaurante'},
   city:{it:'Napoli',es:'Sevilla',en:'Manchester'},
   words:[
    {en:'bread',it:'pane',es:'pan'},
    {en:'wine',it:'vino',es:'vino'},
    {en:'table',it:'tavolo',es:'mesa'},
    {en:'menu',it:'menù',es:'carta'},
    {en:'fish',it:'pesce',es:'pescado'},
    {en:'meat',it:'carne',es:'carne'},
    {en:'the bill',it:'il conto',es:'la cuenta'},
    {en:'delicious',it:'buonissimo',es:'riquísimo'}],
   sents:[
    {en:'A table for two, please.',it:'Un tavolo per due, per favore.',es:'Una mesa para dos, por favor.'},
    {en:'Can I see the menu?',it:'Posso vedere il menù?',es:'¿Puedo ver la carta?'},
    {en:'I would like the fish.',it:'Vorrei il pesce.',es:'Quisiera el pescado.'},
    {en:'I do not eat meat.',it:'Non mangio carne.',es:'No como carne.'},
    {en:'It is delicious!',it:'È buonissimo!',es:'¡Está riquísimo!'},
    {en:'The bill, please.',it:'Il conto, per favore.',es:'La cuenta, por favor.'}],
   talk:[
    {npc:{en:'Good evening! How many are you?',it:'Buonasera! Quanti siete?',es:'¡Buenas noches! ¿Cuántos sois?'},
     ok:{en:'A table for two, please.',it:'Un tavolo per due, per favore.',es:'Una mesa para dos, por favor.'},
     no:[{en:'The bill, please.',it:'Il conto, per favore.',es:'La cuenta, por favor.'},{en:'It is delicious!',it:'È buonissimo!',es:'¡Está riquísimo!'}]},
    {npc:{en:'What would you like to eat?',it:'Cosa desidera mangiare?',es:'¿Qué desea comer?'},
     ok:{en:'I would like the fish.',it:'Vorrei il pesce.',es:'Quisiera el pescado.'},
     no:[{en:'A table for two, please.',it:'Un tavolo per due, per favore.',es:'Una mesa para dos, por favor.'},{en:'Good morning.',it:'Buongiorno.',es:'Buenos días.'}]},
    {npc:{en:'Did you enjoy it?',it:'Tutto bene?',es:'¿Todo bien?'},
     ok:{en:'It is delicious! The bill, please.',it:'È buonissimo! Il conto, per favore.',es:'¡Está riquísimo! La cuenta, por favor.'},
     no:[{en:'I would like the fish.',it:'Vorrei il pesce.',es:'Quisiera el pescado.'},{en:'Can I see the menu?',it:'Posso vedere il menù?',es:'¿Puedo ver la carta?'}]}],
   tip:{
    it:{say:'Che bontà!',note:{en:'Neapolitans praise food constantly. "Che bontà!" (how good!) will win you a smile, and pizza is eaten with knife and fork, folded "a portafoglio" on the street.',es:'Los napolitanos elogian la comida sin parar. "Che bontà!" (¡qué rico!) te gana una sonrisa, y la pizza en la calle se dobla "a portafoglio".'}},
    es:{say:'¿Me traes la cuenta?',note:{en:'In Spain the waiter will not bring the bill until you ask. Lunch is around 2 pm and dinner after 9 pm. In Seville, order tapas one round at a time.',it:'In Spagna il cameriere non porta il conto finché non lo chiedi. Si pranza verso le 14 e si cena dopo le 21. A Siviglia le tapas si ordinano un giro alla volta.'}},
    en:{say:'Can I get the bill, please?',note:{it:'Nei pub non c\'è servizio al tavolo: si ordina e si paga al bancone. "Can I get..." è molto più comune di "I would like".',es:'En los pubs no hay servicio de mesa: se pide y se paga en la barra. "Can I get..." es mucho más común que "I would like".'}}}
 },
 { id:'u3', theme:{en:'Getting around',it:'In giro per la città',es:'Moverse por la ciudad'},
   city:{it:'Firenze',es:'Barcelona',en:'Edinburgh'},
   words:[
    {en:'station',it:'stazione',es:'estación'},
    {en:'ticket',it:'biglietto',es:'billete'},
    {en:'train',it:'treno',es:'tren'},
    {en:'street',it:'strada',es:'calle'},
    {en:'left',it:'sinistra',es:'izquierda'},
    {en:'right',it:'destra',es:'derecha'},
    {en:'straight on',it:'dritto',es:'todo recto'},
    {en:'far',it:'lontano',es:'lejos'}],
   sents:[
    {en:'Where is the station?',it:'Dov\'è la stazione?',es:'¿Dónde está la estación?'},
    {en:'A ticket to Rome, please.',it:'Un biglietto per Roma, per favore.',es:'Un billete para Roma, por favor.'},
    {en:'Turn left.',it:'Gira a sinistra.',es:'Gira a la izquierda.'},
    {en:'Go straight on.',it:'Vai sempre dritto.',es:'Sigue todo recto.'},
    {en:'Is it far?',it:'È lontano?',es:'¿Está lejos?'},
    {en:'What time does the train leave?',it:'A che ora parte il treno?',es:'¿A qué hora sale el tren?'}],
   talk:[
    {npc:{en:'Can I help you?',it:'Posso aiutarti?',es:'¿Te puedo ayudar?'},
     ok:{en:'Where is the station?',it:'Dov\'è la stazione?',es:'¿Dónde está la estación?'},
     no:[{en:'It is delicious!',it:'È buonissimo!',es:'¡Está riquísimo!'},{en:'A coffee, please.',it:'Un caffè, per favore.',es:'Un café, por favor.'}]},
    {npc:{en:'Go straight on, then turn left.',it:'Vai sempre dritto, poi gira a sinistra.',es:'Sigue todo recto y luego gira a la izquierda.'},
     ok:{en:'Is it far?',it:'È lontano?',es:'¿Está lejos?'},
     no:[{en:'I do not eat meat.',it:'Non mangio carne.',es:'No como carne.'},{en:'The bill, please.',it:'Il conto, per favore.',es:'La cuenta, por favor.'}]}],
   tip:{
    it:{say:'Va convalidato!',note:{en:'On Italian regional trains you must stamp ("convalidare") your paper ticket in the machine before boarding, or you can be fined.',es:'En los trenes regionales italianos hay que validar ("convalidare") el billete de papel antes de subir, o te pueden multar.'}},
    es:{say:'Bon dia!',note:{en:'Barcelona speaks Catalan as well as Spanish. Signs say "sortida" for exit, and a "bon dia" will be warmly received.',it:'A Barcellona si parla catalano oltre allo spagnolo. I cartelli dicono "sortida" per uscita, e un "bon dia" è sempre apprezzato.'}},
    en:{say:'Is this the right stop?',note:{it:'Sugli autobus britannici si fa segno con la mano per farli fermare, e si ringrazia l\'autista scendendo: "Thank you!" o "Cheers, driver!".',es:'En los autobuses británicos hay que hacer una señal con la mano para que paren, y se da las gracias al conductor al bajar: "Thank you!" o "Cheers, driver!".'}}}
 },
 { id:'u4', theme:{en:'Shopping',it:'Fare spese',es:'De compras'},
   city:{it:'Milano',es:'Valencia',en:'Liverpool'},
   words:[
    {en:'how much',it:'quanto',es:'cuánto'},
    {en:'cheap',it:'economico',es:'barato'},
    {en:'expensive',it:'caro',es:'caro'},
    {en:'shop',it:'negozio',es:'tienda'},
    {en:'card',it:'carta',es:'tarjeta'},
    {en:'cash',it:'contanti',es:'efectivo'},
    {en:'size',it:'taglia',es:'talla'},
    {en:'big',it:'grande',es:'grande'}],
   sents:[
    {en:'How much is it?',it:'Quanto costa?',es:'¿Cuánto cuesta?'},
    {en:'It is too expensive.',it:'È troppo caro.',es:'Es demasiado caro.'},
    {en:'Can I pay by card?',it:'Posso pagare con la carta?',es:'¿Puedo pagar con tarjeta?'},
    {en:'Do you have a bigger size?',it:'Avete una taglia più grande?',es:'¿Tienen una talla más grande?'},
    {en:'I am just looking.',it:'Sto solo guardando.',es:'Solo estoy mirando.'},
    {en:'I will take it.',it:'Lo prendo.',es:'Me lo llevo.'}],
   talk:[
    {npc:{en:'Hello, are you looking for something?',it:'Buongiorno, cerca qualcosa?',es:'Hola, ¿buscas algo?'},
     ok:{en:'I am just looking.',it:'Sto solo guardando.',es:'Solo estoy mirando.'},
     no:[{en:'Where is the station?',it:'Dov\'è la stazione?',es:'¿Dónde está la estación?'},{en:'The bill, please.',it:'Il conto, per favore.',es:'La cuenta, por favor.'}]},
    {npc:{en:'This one is thirty euros.',it:'Questa costa trenta euro.',es:'Esta cuesta treinta euros.'},
     ok:{en:'I will take it. Can I pay by card?',it:'Lo prendo. Posso pagare con la carta?',es:'Me lo llevo. ¿Puedo pagar con tarjeta?'},
     no:[{en:'Turn left.',it:'Gira a sinistra.',es:'Gira a la izquierda.'},{en:'I do not eat meat.',it:'Non mangio carne.',es:'No como carne.'}]}],
   tip:{
    it:{say:'Mi fa uno sconto?',note:{en:'In Milan\'s shops prices are fixed, but at markets you can try "Mi fa uno sconto?" (will you give me a discount?). Always greet when you walk in.',es:'En las tiendas de Milán los precios son fijos, pero en los mercados puedes probar "Mi fa uno sconto?" (¿me hace un descuento?). Saluda siempre al entrar.'}},
    es:{say:'¿Me lo dejas más barato?',note:{en:'At Valencia\'s Mercado Central, stallholders use "tú" with everyone. "¿Me lo dejas más barato?" is the friendly way to ask for a better price.',it:'Al Mercado Central di Valencia i venditori danno del tu a tutti. "¿Me lo dejas más barato?" è il modo simpatico di chiedere uno sconto.'}},
    en:{say:'Ta, love.',note:{it:'A Liverpool e nel nord dell\'Inghilterra la gente ti chiama "love" o "mate" anche senza conoscerti. "Ta" vuol dire grazie.',es:'En Liverpool y el norte de Inglaterra te llaman "love" o "mate" aunque no te conozcan. "Ta" significa gracias.'}}}
 },
 { id:'u5', theme:{en:'Making friends',it:'Fare amicizia',es:'Hacer amigos'},
   city:{it:'Bologna',es:'Granada',en:'Dublin'},
   words:[
    {en:'friend',it:'amico',es:'amigo'},
    {en:'work',it:'lavoro',es:'trabajo'},
    {en:'tonight',it:'stasera',es:'esta noche'},
    {en:'music',it:'musica',es:'música'},
    {en:'phone number',it:'numero di telefono',es:'número de teléfono'},
    {en:'weekend',it:'fine settimana',es:'fin de semana'},
    {en:'fun',it:'divertente',es:'divertido'},
    {en:'tomorrow',it:'domani',es:'mañana'}],
   sents:[
    {en:'Where are you from?',it:'Di dove sei?',es:'¿De dónde eres?'},
    {en:'I am from England.',it:'Sono inglese.',es:'Soy inglés.'},
    {en:'What do you do for work?',it:'Che lavoro fai?',es:'¿A qué te dedicas?'},
    {en:'Do you want to come tonight?',it:'Vuoi venire stasera?',es:'¿Quieres venir esta noche?'},
    {en:'I like this music.',it:'Mi piace questa musica.',es:'Me gusta esta música.'},
    {en:'See you tomorrow!',it:'Ci vediamo domani!',es:'¡Nos vemos mañana!'}],
   talk:[
    {npc:{en:'Hi! Where are you from?',it:'Ciao! Di dove sei?',es:'¡Hola! ¿De dónde eres?'},
     ok:{en:'I am from England.',it:'Sono inglese.',es:'Soy inglés.'},
     no:[{en:'How much is it?',it:'Quanto costa?',es:'¿Cuánto cuesta?'},{en:'Turn left.',it:'Gira a sinistra.',es:'Gira a la izquierda.'}]},
    {npc:{en:'We are going to a concert tonight. Do you want to come?',it:'Stasera andiamo a un concerto. Vuoi venire?',es:'Esta noche vamos a un concierto. ¿Quieres venir?'},
     ok:{en:'Yes! I like this music.',it:'Sì! Mi piace questa musica.',es:'¡Sí! Me gusta esta música.'},
     no:[{en:'I will take it.',it:'Lo prendo.',es:'Me lo llevo.'},{en:'A table for two, please.',it:'Un tavolo per due, per favore.',es:'Una mesa para dos, por favor.'}]},
    {npc:{en:'Great! See you tomorrow?',it:'Perfetto! Ci vediamo domani?',es:'¡Genial! ¿Nos vemos mañana?'},
     ok:{en:'See you tomorrow!',it:'Ci vediamo domani!',es:'¡Nos vemos mañana!'},
     no:[{en:'Is it far?',it:'È lontano?',es:'¿Está lejos?'},{en:'Can I pay by card?',it:'Posso pagare con la carta?',es:'¿Puedo pagar con tarjeta?'}]}],
   tip:{
    it:{say:'Ci prendiamo uno spritz?',note:{en:'In Bologna, friends meet for "aperitivo" around 7 pm: a drink comes with free snacks. "Ci prendiamo uno spritz?" is the classic invitation.',es:'En Bolonia los amigos quedan para el "aperitivo" sobre las 19: la bebida viene con picoteo gratis. "Ci prendiamo uno spritz?" es la invitación clásica.'}},
    es:{say:'¿Quedamos?',note:{en:'"Quedar" means to meet up: "¿Quedamos mañana?". In Granada many bars still give a free tapa with every drink.',it:'"Quedar" vuol dire vedersi: "¿Quedamos mañana?". A Granada molti bar offrono ancora una tapa gratis con ogni bevanda.'}},
    en:{say:'What\'s the craic?',note:{it:'A Dublino "craic" (si pronuncia "crak") significa divertimento o novità. "What\'s the craic?" vuol dire "come va?".',es:'En Dublín "craic" (se pronuncia "crak") significa diversión o noticias. "What\'s the craic?" quiere decir "¿qué tal?".'}}}
 }
];

// ---------- Brazilian Portuguese layer: merged into the units above, item by item ----------
(function(){
const PT=[
 {theme:'Saudações e café',city:'Rio de Janeiro',
  words:['olá','bom dia','obrigado','por favor','café','água','sim','tchau'],
  sents:['Bom dia, como você está?','Estou bem, obrigado.','Um café, por favor.','Meu nome é Marco.','Prazer em te conhecer.','Um copo de água, por favor.'],
  talk:[['Oi! O que você vai querer?','Um café, por favor.',['Tchau, obrigado.','Meu nome é Marco.']],
        ['Mais alguma coisa?','Um copo de água, por favor.',['Bom dia.','Prazer em te conhecer.']]],
  tip:{say:'Um cafezinho, por favor.',note:{en:'In Brazil a "cafezinho" is a small, strong, sweet coffee, often offered for free. Accepting one is a friendly gesture.',it:'In Brasile il "cafezinho" è un caffè piccolo, forte e zuccherato, spesso offerto gratis. Accettarlo è un gesto di cortesia.',es:'En Brasil el "cafezinho" es un café pequeño, fuerte y dulce, a menudo gratis. Aceptarlo es un gesto amable.'}},
  ptNotes:{it:'Na Itália "un caffè" é um espresso. Peça "un caffè americano" se quiser um longo, e não peça cappuccino depois do almoço se quiser parecer local.',es:'Na Espanha, no bar, se diz "¿Me pones...?" (você me põe...?) em vez de "posso ter". Um "cortado" é um espresso com um pouco de leite.',en:'Na Grã-Bretanha "cheers" não serve só para brindar: também quer dizer "obrigado" e até "tchau".'}},
 {theme:'No restaurante',city:'São Paulo',
  words:['pão','vinho','mesa','cardápio','peixe','carne','a conta','delicioso'],
  sents:['Uma mesa para dois, por favor.','Posso ver o cardápio?','Eu queria o peixe.','Eu não como carne.','Está delicioso!','A conta, por favor.'],
  talk:[['Boa noite! Quantas pessoas?','Uma mesa para dois, por favor.',['A conta, por favor.','Está delicioso!']],
        ['O que você vai comer?','Eu queria o peixe.',['Uma mesa para dois, por favor.','Bom dia.']],
        ['Tudo certo?','Está delicioso! A conta, por favor.',['Eu queria o peixe.','Posso ver o cardápio?']]],
  tip:{say:'Pode trazer a conta?',note:{en:'Brazilian restaurants usually add a 10% service charge to the bill. In São Paulo, "comida por quilo" places, where you pay by weight, are the classic cheap lunch.',it:'Nei ristoranti brasiliani di solito si aggiunge al conto il 10% di servizio. A San Paolo i locali "por quilo", dove paghi a peso, sono il pranzo economico per eccellenza.',es:'En los restaurantes brasileños suelen añadir un 10% de servicio a la cuenta. En São Paulo, los locales "por quilo", donde pagas al peso, son el almuerzo barato clásico.'}},
  ptNotes:{it:'Os napolitanos elogiam a comida o tempo todo. "Che bontà!" (que delícia!) vale um sorriso, e na rua a pizza se dobra "a portafoglio".',es:'Na Espanha o garçom não traz a conta até você pedir. Almoça-se por volta das 14h e janta-se depois das 21h. Em Sevilha, as tapas se pedem uma rodada de cada vez.',en:'Nos pubs não há serviço de mesa: você pede e paga no balcão. "Can I get..." é muito mais comum que "I would like".'}},
 {theme:'Pela cidade',city:'Salvador',
  words:['estação','passagem','trem','rua','esquerda','direita','em frente','longe'],
  sents:['Onde fica a estação?','Uma passagem para Roma, por favor.','Vire à esquerda.','Siga em frente.','É longe?','A que horas sai o trem?'],
  talk:[['Posso ajudar?','Onde fica a estação?',['Está delicioso!','Um café, por favor.']],
        ['Siga em frente e depois vire à esquerda.','É longe?',['Eu não como carne.','A conta, por favor.']]],
  tip:{say:'Pode me deixar aqui?',note:{en:'In Salvador you wave to stop a bus and pay the conductor at the turnstile. "Pode me deixar aqui?" asks the driver to let you off here.',it:'A Salvador si fa segno con la mano per fermare l\'autobus e si paga il bigliettaio al tornello. "Pode me deixar aqui?" chiede all\'autista di farti scendere qui.',es:'En Salvador se hace una señal con la mano para parar el autobús y se paga al cobrador en el torniquete. "Pode me deixar aqui?" pide al conductor que te deje aquí.'}},
  ptNotes:{it:'Nos trens regionais italianos é preciso validar ("convalidare") o bilhete de papel antes de embarcar, senão você pode levar multa.',es:'Em Barcelona se fala catalão além do espanhol. As placas dizem "sortida" para saída, e um "bon dia" é sempre bem recebido.',en:'Nos ônibus britânicos você faz sinal com a mão para ele parar, e agradece ao motorista ao descer: "Thank you!" ou "Cheers, driver!".'}},
 {theme:'Fazendo compras',city:'Belo Horizonte',
  words:['quanto','barato','caro','loja','cartão','dinheiro','tamanho','grande'],
  sents:['Quanto custa?','Está muito caro.','Posso pagar com cartão?','Vocês têm um tamanho maior?','Só estou olhando.','Vou levar.'],
  talk:[['Olá, está procurando alguma coisa?','Só estou olhando.',['Onde fica a estação?','A conta, por favor.']],
        ['Esta custa trinta reais.','Vou levar. Posso pagar com cartão?',['Vire à esquerda.','Eu não como carne.']]],
  tip:{say:'Faz um desconto?',note:{en:'At markets like Belo Horizonte\'s Mercado Central, "Faz um desconto?" is a normal question. Shops also let you pay "parcelado", in instalments, even for small things.',it:'Nei mercati come il Mercado Central di Belo Horizonte chiedere "Faz um desconto?" è normale. I negozi ti fanno pagare anche "parcelado", a rate, pure per piccole spese.',es:'En mercados como el Mercado Central de Belo Horizonte, "Faz um desconto?" es una pregunta normal. Las tiendas también te dejan pagar "parcelado", a plazos, incluso compras pequeñas.'}},
  ptNotes:{it:'Nas lojas de Milão os preços são fixos, mas nos mercados você pode tentar "Mi fa uno sconto?" (me faz um desconto?). Cumprimente sempre ao entrar.',es:'No Mercado Central de Valência os vendedores tratam todo mundo por "tú". "¿Me lo dejas más barato?" é o jeito simpático de pedir desconto.',en:'Em Liverpool e no norte da Inglaterra as pessoas te chamam de "love" ou "mate" mesmo sem te conhecer. "Ta" quer dizer obrigado.'}},
 {theme:'Fazendo amigos',city:'Florianópolis',
  words:['amigo','trabalho','hoje à noite','música','número de telefone','fim de semana','divertido','amanhã'],
  sents:['De onde você é?','Sou inglês.','Você trabalha com o quê?','Quer vir hoje à noite?','Eu gosto desta música.','Até amanhã!'],
  talk:[['Oi! De onde você é?','Sou inglês.',['Quanto custa?','Vire à esquerda.']],
        ['Hoje à noite vamos a um show. Quer vir?','Sim! Eu gosto desta música.',['Vou levar.','Uma mesa para dois, por favor.']],
        ['Ótimo! Até amanhã?','Até amanhã!',['É longe?','Posso pagar com cartão?']]],
  tip:{say:'Bora?',note:{en:'"Bora" (from "vamos embora") is how Brazilians say "shall we go?". In Florianópolis many plans start with "Bora pra praia?".',it:'"Bora" (da "vamos embora") è il modo brasiliano di dire "andiamo?". A Florianópolis molti programmi iniziano con "Bora pra praia?" (spiaggia?).',es:'"Bora" (de "vamos embora") es la forma brasileña de decir "¿vamos?". En Florianópolis muchos planes empiezan con "Bora pra praia?" (¿a la playa?).'}},
  ptNotes:{it:'Em Bolonha os amigos se encontram para o "aperitivo" por volta das 19h: a bebida vem com petiscos grátis. "Ci prendiamo uno spritz?" é o convite clássico.',es:'"Quedar" quer dizer se encontrar: "¿Quedamos mañana?". Em Granada muitos bares ainda dão uma tapa grátis com cada bebida.',en:'Em Dublin "craic" (pronuncia-se "crak") significa diversão ou novidades. "What\'s the craic?" quer dizer "e aí, tudo bem?".'}}
];
PT.forEach((p,i)=>{const u=UNITS[i];u.theme.pt=p.theme;u.city.pt=p.city;
 p.words.forEach((w,j)=>u.words[j].pt=w);p.sents.forEach((s,j)=>u.sents[j].pt=s);
 p.talk.forEach(([npc,ok,no],j)=>{const t=u.talk[j];t.npc.pt=npc;t.ok.pt=ok;no.forEach((x,k)=>t.no[k].pt=x)});
 u.tip.pt=p.tip;Object.entries(p.ptNotes).forEach(([lang,n])=>u.tip[lang].note.pt=n)});
})();

// ---------- Romanian layer: merged into the units above, item by item ----------
(function(){
const RO=[
 {theme:'Salutări și cafea',city:'București',
  words:['salut','bună dimineața','mulțumesc','vă rog','cafea','apă','da','la revedere'],
  sents:['Bună dimineața, ce faci?','Sunt bine, mulțumesc.','O cafea, vă rog.','Mă numesc Marco.','Încântat de cunoștință.','Un pahar cu apă, vă rog.'],
  talk:[['Salut! Ce dorești?','O cafea, vă rog.',['La revedere, mulțumesc.','Mă numesc Marco.']],
        ['Încă ceva?','Un pahar cu apă, vă rog.',['Bună dimineața.','Încântat de cunoștință.']]],
  tip:{say:'O cafea la ibric, vă rog.',note:{en:'In Romania "cafea la ibric" is strong coffee boiled in a small pot, Turkish style. Greet friends with "Salut!" and strangers with "Bună ziua!".',it:'In Romania la "cafea la ibric" è un caffè forte bollito in un pentolino, alla turca. Agli amici si dice "Salut!", agli sconosciuti "Bună ziua!".',es:'En Rumanía la "cafea la ibric" es un café fuerte hervido en un cazo pequeño, a la turca. A los amigos se les dice "Salut!" y a los desconocidos "Bună ziua!".',pt:'Na Romênia, a "cafea la ibric" é um café forte fervido num bulezinho, à moda turca. Para amigos se diz "Salut!", para desconhecidos "Bună ziua!".'}},
  roNotes:{it:'În Italia "un caffè" înseamnă un espresso. Cere "un caffè americano" dacă vrei unul lung și nu comanda cappuccino după prânz dacă vrei să pari localnic.',es:'În Spania, la bar se spune "¿Me pones...?" (îmi pui...?) în loc de "pot să am". Un "cortado" este un espresso cu puțin lapte.',en:'În Marea Britanie "cheers" nu e doar pentru toasturi: înseamnă și "mulțumesc" și chiar "pa".',pt:'În Brazilia, "cafezinho" este o cafea mică, tare și dulce, oferită adesea gratis. Să accepți una e un gest prietenos.'}},
 {theme:'La restaurant',city:'Cluj-Napoca',
  words:['pâine','vin','masă','meniu','pește','carne','nota de plată','delicios'],
  sents:['O masă pentru doi, vă rog.','Pot să văd meniul?','Aș vrea peștele.','Nu mănânc carne.','Este delicios!','Nota de plată, vă rog.'],
  talk:[['Bună seara! Câte persoane sunteți?','O masă pentru doi, vă rog.',['Nota de plată, vă rog.','Este delicios!']],
        ['Ce doriți să mâncați?','Aș vrea peștele.',['O masă pentru doi, vă rog.','Bună dimineața.']],
        ['Totul în regulă?','Este delicios! Nota de plată, vă rog.',['Aș vrea peștele.','Pot să văd meniul?']]],
  tip:{say:'Poftă bună!',note:{en:'Romanians wish each other "Poftă bună!" (enjoy your meal) before eating. In Cluj, try "varză à la Cluj", baked layers of cabbage and meat.',it:'I rumeni si augurano "Poftă bună!" (buon appetito) prima di mangiare. A Cluj prova la "varză à la Cluj", strati di cavolo e carne al forno.',es:'Los rumanos se desean "Poftă bună!" (buen provecho) antes de comer. En Cluj prueba la "varză à la Cluj", capas de col y carne al horno.',pt:'Os romenos dizem "Poftă bună!" (bom apetite) antes de comer. Em Cluj, prove a "varză à la Cluj", camadas de repolho e carne no forno.'}},
  roNotes:{it:'Napolitanii laudă mâncarea tot timpul. "Che bontà!" (ce bunătate!) îți aduce un zâmbet, iar pe stradă pizza se împăturește "a portafoglio".',es:'În Spania chelnerul nu aduce nota până nu o ceri. Se mănâncă la prânz pe la 14 și seara după 21. În Sevilla, tapas se comandă câte o tură pe rând.',en:'În puburi nu există servire la masă: comanzi și plătești la bar. "Can I get..." e mult mai folosit decât "I would like".',pt:'Restaurantele braziliene adaugă de obicei 10% pentru serviciu la notă. În São Paulo, localurile "por quilo", unde plătești la greutate, sunt prânzul ieftin clasic.'}},
 {theme:'Prin oraș',city:'Brașov',
  words:['gară','bilet','tren','stradă','stânga','dreapta','drept înainte','departe'],
  sents:['Unde este gara?','Un bilet pentru Roma, vă rog.','Faceți la stânga.','Mergeți drept înainte.','Este departe?','La ce oră pleacă trenul?'],
  talk:[['Te pot ajuta?','Unde este gara?',['Este delicios!','O cafea, vă rog.']],
        ['Mergi drept înainte, apoi fă la stânga.','Este departe?',['Nu mănânc carne.','Nota de plată, vă rog.']]],
  tip:{say:'Unde e stația de autobuz?',note:{en:'Brașov\'s old town is best explored on foot. On buses, validate your ticket or card as soon as you get on, or you risk a fine.',it:'Il centro storico di Brașov si gira meglio a piedi. Sugli autobus convalida il biglietto o la carta appena sali, o rischi la multa.',es:'El casco antiguo de Brașov se recorre mejor a pie. En el autobús valida el billete o la tarjeta nada más subir, o te arriesgas a una multa.',pt:'O centro histórico de Brașov se explora melhor a pé. No ônibus, valide o bilhete ou o cartão assim que subir, senão pode levar multa.'}},
  roNotes:{it:'Pe trenurile regionale italiene trebuie să validezi ("convalidare") biletul de hârtie înainte să urci, altfel poți primi amendă.',es:'În Barcelona se vorbește catalana pe lângă spaniolă. Indicatoarele spun "sortida" pentru ieșire, iar un "bon dia" e mereu apreciat.',en:'În autobuzele britanice faci semn cu mâna ca să oprească și îi mulțumești șoferului când cobori: "Thank you!" sau "Cheers, driver!".',pt:'În Salvador faci semn cu mâna ca să oprească autobuzul și plătești taxatorul la turnichet. "Pode me deixar aqui?" îi cere șoferului să te lase aici.'}},
 {theme:'La cumpărături',city:'Sibiu',
  words:['cât','ieftin','scump','magazin','card','numerar','mărime','mare'],
  sents:['Cât costă?','Este prea scump.','Pot să plătesc cu cardul?','Aveți o mărime mai mare?','Doar mă uit.','Îl iau.'],
  talk:[['Bună ziua, căutați ceva?','Doar mă uit.',['Unde este gara?','Nota de plată, vă rog.']],
        ['Aceasta costă treizeci de lei.','Îl iau. Pot să plătesc cu cardul?',['Faceți la stânga.','Nu mănânc carne.']]],
  tip:{say:'Îmi faceți o reducere?',note:{en:'In shops prices are fixed, but at the farmers\' market ("piața") a polite "Îmi faceți o reducere?" often works. Small shops may still prefer cash.',it:'Nei negozi i prezzi sono fissi, ma al mercato ("piața") un gentile "Îmi faceți o reducere?" spesso funziona. I piccoli negozi a volte preferiscono i contanti.',es:'En las tiendas los precios son fijos, pero en el mercado ("piața") un educado "Îmi faceți o reducere?" suele funcionar. Las tiendas pequeñas a veces prefieren efectivo.',pt:'Nas lojas os preços são fixos, mas na feira ("piața") um educado "Îmi faceți o reducere?" muitas vezes funciona. Lojas pequenas às vezes preferem dinheiro.'}},
  roNotes:{it:'În magazinele din Milano prețurile sunt fixe, dar la piețe poți încerca "Mi fa uno sconto?" (îmi faceți o reducere?). Salută mereu când intri.',es:'La Mercado Central din Valencia vânzătorii vorbesc cu toată lumea la "tu". "¿Me lo dejas más barato?" e felul simpatic de a cere o reducere.',en:'În Liverpool și în nordul Angliei oamenii îți spun "love" sau "mate" chiar dacă nu te cunosc. "Ta" înseamnă mulțumesc.',pt:'La piețe precum Mercado Central din Belo Horizonte, "Faz um desconto?" e o întrebare normală. Magazinele te lasă să plătești și "parcelado", în rate, chiar și pentru lucruri mici.'}},
 {theme:'Prieteni noi',city:'Iași',
  words:['prieten','muncă','diseară','muzică','număr de telefon','weekend','distractiv','mâine'],
  sents:['De unde ești?','Sunt englez.','Cu ce te ocupi?','Vrei să vii diseară?','Îmi place muzica asta.','Ne vedem mâine!'],
  talk:[['Salut! De unde ești?','Sunt englez.',['Cât costă?','Faceți la stânga.']],
        ['Diseară mergem la un concert. Vrei să vii?','Da! Îmi place muzica asta.',['Îl iau.','O masă pentru doi, vă rog.']],
        ['Super! Ne vedem mâine?','Ne vedem mâine!',['Este departe?','Pot să plătesc cu cardul?']]],
  tip:{say:'Noroc!',note:{en:'"Noroc!" means "good luck", and it is how Romanians say "cheers" when they raise a glass. Iași is a big student city, so evenings out are lively and informal.',it:'"Noroc!" significa "buona fortuna" ed è il "cin cin" dei rumeni quando alzano il bicchiere. Iași è una grande città universitaria, quindi le serate sono vivaci e informali.',es:'"Noroc!" significa "buena suerte" y es el "salud" de los rumanos al brindar. Iași es una gran ciudad universitaria, así que las noches son animadas e informales.',pt:'"Noroc!" quer dizer "boa sorte" e é o "saúde" dos romenos na hora do brinde. Iași é uma grande cidade universitária, então as noites são animadas e informais.'}},
  roNotes:{it:'La Bologna prietenii se întâlnesc la "aperitivo" pe la 19: băutura vine cu gustări gratuite. "Ci prendiamo uno spritz?" e invitația clasică.',es:'"Quedar" înseamnă a te întâlni cu cineva: "¿Quedamos mañana?". În Granada multe baruri încă oferă un tapa gratis la fiecare băutură.',en:'În Dublin "craic" (se pronunță "crac") înseamnă distracție sau noutăți. "What\'s the craic?" înseamnă "ce mai faci?".',pt:'"Bora" (de la "vamos embora") e felul brazilian de a spune "mergem?". În Florianópolis multe planuri încep cu "Bora pra praia?" (la plajă?).'}}
];
RO.forEach((p,i)=>{const u=UNITS[i];u.theme.ro=p.theme;u.city.ro=p.city;
 p.words.forEach((w,j)=>u.words[j].ro=w);p.sents.forEach((s,j)=>u.sents[j].ro=s);
 p.talk.forEach(([npc,ok,no],j)=>{const t=u.talk[j];t.npc.ro=npc;t.ok.ro=ok;no.forEach((x,k)=>t.no[k].ro=x)});
 u.tip.ro=p.tip;Object.entries(p.roNotes).forEach(([lang,n])=>u.tip[lang].note.ro=n)});
})();

// ---------- French layer: merged into the units above, item by item ----------
(function(){
const FR=[{"theme": "Salutations et café", "city": "Paris", "words": ["salut", "bonjour", "merci", "s'il vous plaît", "café", "eau", "oui", "au revoir"], "sents": ["Bonjour, comment ça va ?", "Ça va bien, merci.", "Un café, s'il vous plaît.", "Je m'appelle Marco.", "Ravi de vous rencontrer.", "Un verre d'eau, s'il vous plaît."], "talk": [["Bonjour ! Qu'est-ce que je vous sers ?", "Un café, s'il vous plaît.", ["Au revoir, merci.", "Je m'appelle Marco."]], ["Et avec ceci ?", "Un verre d'eau, s'il vous plaît.", ["Bonjour.", "Ravi de vous rencontrer."]]], "tip": {"say": "Bonjour, un café, s'il vous plaît.", "note": {"en": "In France, always say \"Bonjour\" before anything else, even in a shop or café: skipping it sounds rude. \"Un café\" is a small espresso.", "it": "In Francia si dice sempre \"Bonjour\" prima di tutto, anche in un negozio o al bar: saltarlo sembra maleducato. \"Un café\" è un espresso.", "es": "En Francia siempre se dice \"Bonjour\" antes que nada, incluso en una tienda o un café: saltárselo parece de mala educación. \"Un café\" es un espresso.", "pt": "Na França, sempre se diz \"Bonjour\" antes de tudo, até numa loja ou num café: pular isso parece falta de educação. \"Un café\" é um espresso.", "ro": "În Franța spui mereu \"Bonjour\" înainte de orice, chiar și într-un magazin sau la cafenea: dacă îl sari, pare nepoliticos. \"Un café\" este un espresso."}}, "frNotes": {"it": "En Italie, « un caffè » est un espresso. Demandez « un caffè americano » pour un café allongé, et ne commandez pas de cappuccino après le déjeuner si vous voulez passer pour un local.", "es": "En Espagne, au bar, on dit « ¿Me pones...? » (tu me mets... ?) plutôt que « je peux avoir ». Un « cortado » est un espresso avec un peu de lait.", "en": "En Grande-Bretagne, « cheers » ne sert pas qu'à trinquer : ça veut aussi dire « merci » et même « salut ».", "pt": "Au Brésil, le « cafezinho » est un petit café fort et sucré, souvent offert. L'accepter est un geste amical.", "ro": "En Roumanie, la « cafea la ibric » est un café fort bouilli dans une petite casserole, à la turque. On dit « Salut! » aux amis et « Bună ziua! » aux inconnus."}}, {"theme": "Au restaurant", "city": "Lyon", "words": ["pain", "vin", "table", "carte", "poisson", "viande", "l'addition", "délicieux"], "sents": ["Une table pour deux, s'il vous plaît.", "Je peux voir la carte ?", "Je voudrais le poisson.", "Je ne mange pas de viande.", "C'est délicieux !", "L'addition, s'il vous plaît."], "talk": [["Bonsoir ! Vous êtes combien ?", "Une table pour deux, s'il vous plaît.", ["L'addition, s'il vous plaît.", "C'est délicieux !"]], ["Qu'est-ce que vous prenez ?", "Je voudrais le poisson.", ["Une table pour deux, s'il vous plaît.", "Bonjour."]], ["Tout se passe bien ?", "C'est délicieux ! L'addition, s'il vous plaît.", ["Je voudrais le poisson.", "Je peux voir la carte ?"]]], "tip": {"say": "L'addition, s'il vous plaît.", "note": {"en": "In France the waiter will not bring the bill until you ask. Lyon is famous for its \"bouchons\", small traditional restaurants serving hearty local dishes.", "it": "In Francia il cameriere non porta il conto finché non lo chiedi. Lione è famosa per i suoi \"bouchons\", piccoli ristoranti tradizionali con piatti locali sostanziosi.", "es": "En Francia el camarero no trae la cuenta hasta que la pides. Lyon es famosa por sus \"bouchons\", pequeños restaurantes tradicionales con platos locales contundentes.", "pt": "Na França o garçom não traz a conta até você pedir. Lyon é famosa pelos \"bouchons\", pequenos restaurantes tradicionais com pratos locais bem servidos.", "ro": "În Franța chelnerul nu aduce nota până nu o ceri. Lyon e celebru pentru \"bouchons\", restaurante mici și tradiționale cu mâncăruri locale consistente."}}, "frNotes": {"it": "Les Napolitains font sans cesse l'éloge de la nourriture. « Che bontà! » (que c'est bon !) vous vaudra un sourire, et dans la rue la pizza se plie « a portafoglio ».", "es": "En Espagne, le serveur n'apporte pas l'addition tant qu'on ne la demande pas. On déjeune vers 14 h et on dîne après 21 h. À Séville, on commande les tapas une tournée à la fois.", "en": "Dans les pubs, il n'y a pas de service à table : on commande et on paie au bar. « Can I get... » est bien plus courant que « I would like ».", "pt": "Les restaurants brésiliens ajoutent souvent 10 % de service à l'addition. À São Paulo, les restaurants « por quilo », où l'on paie au poids, sont le déjeuner bon marché classique.", "ro": "Les Roumains se souhaitent « Poftă bună! » (bon appétit) avant de manger. À Cluj, goûtez la « varză à la Cluj », des couches de chou et de viande au four."}}, {"theme": "En ville", "city": "Marseille", "words": ["gare", "billet", "train", "rue", "gauche", "droite", "tout droit", "loin"], "sents": ["Où est la gare ?", "Un billet pour Rome, s'il vous plaît.", "Tournez à gauche.", "Allez tout droit.", "C'est loin ?", "À quelle heure part le train ?"], "talk": [["Je peux vous aider ?", "Où est la gare ?", ["C'est délicieux !", "Un café, s'il vous plaît."]], ["Allez tout droit, puis tournez à gauche.", "C'est loin ?", ["Je ne mange pas de viande.", "L'addition, s'il vous plaît."]]], "tip": {"say": "Pardon, où est le métro ?", "note": {"en": "Start any question to a stranger with \"Pardon\" or \"Excusez-moi\". Marseille's Vieux-Port is the heart of the city, and locals speak with a sunny southern accent.", "it": "Inizia ogni domanda a uno sconosciuto con \"Pardon\" o \"Excusez-moi\". Il Vieux-Port è il cuore di Marsiglia, e la gente parla con un solare accento del sud.", "es": "Empieza cualquier pregunta a un desconocido con \"Pardon\" o \"Excusez-moi\". El Vieux-Port es el corazón de Marsella, y la gente habla con un alegre acento del sur.", "pt": "Comece qualquer pergunta a um desconhecido com \"Pardon\" ou \"Excusez-moi\". O Vieux-Port é o coração de Marselha, e o povo fala com um sotaque alegre do sul.", "ro": "Începe orice întrebare către un necunoscut cu \"Pardon\" sau \"Excusez-moi\". Vieux-Port e inima Marsiliei, iar localnicii vorbesc cu un accent însorit, din sud."}}, "frNotes": {"it": "Dans les trains régionaux italiens, il faut composter (« convalidare ») son billet papier avant de monter, sinon on risque une amende.", "es": "À Barcelone, on parle catalan en plus de l'espagnol. Les panneaux indiquent « sortida » pour la sortie, et un « bon dia » fait toujours plaisir.", "en": "Dans les bus britanniques, on fait signe de la main pour que le bus s'arrête, et on remercie le chauffeur en descendant : « Thank you! » ou « Cheers, driver! ».", "pt": "À Salvador, on fait signe de la main pour arrêter le bus et on paie le receveur au tourniquet. « Pode me deixar aqui? » demande au chauffeur de vous laisser ici.", "ro": "La vieille ville de Brașov se découvre mieux à pied. Dans le bus, validez votre billet ou votre carte dès que vous montez, sinon gare à l'amende."}}, {"theme": "Faire les courses", "city": "Bordeaux", "words": ["combien", "pas cher", "cher", "magasin", "carte", "espèces", "taille", "grand"], "sents": ["C'est combien ?", "C'est trop cher.", "Je peux payer par carte ?", "Vous avez une taille plus grande ?", "Je regarde seulement.", "Je le prends."], "talk": [["Bonjour, vous cherchez quelque chose ?", "Je regarde seulement.", ["Où est la gare ?", "L'addition, s'il vous plaît."]], ["Celle-ci coûte trente euros.", "Je le prends. Je peux payer par carte ?", ["Tournez à gauche.", "Je ne mange pas de viande."]]], "tip": {"say": "Je peux goûter ?", "note": {"en": "At French markets you can often ask \"Je peux goûter ?\" (can I taste?) before buying cheese or fruit. In Bordeaux, wine shops are happy to advise if you ask.", "it": "Nei mercati francesi spesso puoi chiedere \"Je peux goûter ?\" (posso assaggiare?) prima di comprare formaggio o frutta. A Bordeaux le enoteche consigliano volentieri.", "es": "En los mercados franceses a menudo puedes preguntar \"Je peux goûter ?\" (¿puedo probar?) antes de comprar queso o fruta. En Burdeos las vinotecas aconsejan con gusto.", "pt": "Nas feiras francesas muitas vezes dá para perguntar \"Je peux goûter ?\" (posso provar?) antes de comprar queijo ou fruta. Em Bordeaux as lojas de vinho adoram dar conselhos.", "ro": "În piețele franceze poți întreba adesea \"Je peux goûter ?\" (pot să gust?) înainte să cumperi brânză sau fructe. La Bordeaux, magazinele de vinuri te sfătuiesc cu plăcere."}}, "frNotes": {"it": "Dans les boutiques de Milan, les prix sont fixes, mais au marché vous pouvez tenter « Mi fa uno sconto? » (vous me faites une réduction ?). Saluez toujours en entrant.", "es": "Au Mercado Central de Valence, les vendeurs tutoient tout le monde. « ¿Me lo dejas más barato? » est la façon sympa de demander une remise.", "en": "À Liverpool et dans le nord de l'Angleterre, on vous appelle « love » ou « mate » même sans vous connaître. « Ta » veut dire merci.", "pt": "Dans des marchés comme le Mercado Central de Belo Horizonte, « Faz um desconto? » est une question normale. Les magasins permettent aussi de payer « parcelado », en plusieurs fois, même pour de petits achats.", "ro": "Dans les magasins, les prix sont fixes, mais au marché (« piața ») un poli « Îmi faceți o reducere? » marche souvent. Les petites boutiques préfèrent parfois les espèces."}}, {"theme": "Se faire des amis", "city": "Montréal", "words": ["ami", "travail", "ce soir", "musique", "numéro de téléphone", "week-end", "amusant", "demain"], "sents": ["Tu viens d'où ?", "Je suis anglais.", "Tu fais quoi dans la vie ?", "Tu veux venir ce soir ?", "J'aime cette musique.", "À demain !"], "talk": [["Salut ! Tu viens d'où ?", "Je suis anglais.", ["C'est combien ?", "Tournez à gauche."]], ["Ce soir, on va à un concert. Tu veux venir ?", "Oui ! J'aime cette musique.", ["Je le prends.", "Une table pour deux, s'il vous plaît."]], ["Super ! À demain ?", "À demain !", ["C'est loin ?", "Je peux payer par carte ?"]]], "tip": {"say": "C'est le fun !", "note": {"en": "Montréal French has its own flavour: \"C'est le fun !\" means \"it's fun\", and the weekend is \"la fin de semaine\".", "it": "Il francese di Montréal ha un sapore tutto suo: \"C'est le fun !\" vuol dire \"è divertente\", e il weekend si chiama \"la fin de semaine\".", "es": "El francés de Montreal tiene su propio sabor: \"C'est le fun !\" significa \"es divertido\", y el fin de semana es \"la fin de semaine\".", "pt": "O francês de Montreal tem um sabor próprio: \"C'est le fun !\" quer dizer \"é divertido\", e o fim de semana é \"la fin de semaine\".", "ro": "Franceza din Montréal are un gust aparte: \"C'est le fun !\" înseamnă \"e distractiv\", iar weekendul e \"la fin de semaine\"."}}, "frNotes": {"it": "À Bologne, les amis se retrouvent pour l'« aperitivo » vers 19 h : la boisson est servie avec des amuse-bouches gratuits. « Ci prendiamo uno spritz? » est l'invitation classique.", "es": "« Quedar » veut dire se retrouver : « ¿Quedamos mañana? ». À Grenade, beaucoup de bars offrent encore une tapa gratuite avec chaque boisson.", "en": "À Dublin, « craic » (prononcé « crac ») veut dire ambiance ou nouvelles. « What's the craic? » signifie « quoi de neuf ? ».", "pt": "« Bora » (de « vamos embora ») est la façon brésilienne de dire « on y va ? ». À Florianópolis, beaucoup de projets commencent par « Bora pra praia? » (à la plage ?).", "ro": "« Noroc! » veut dire « bonne chance » et c'est le « santé ! » des Roumains quand ils trinquent. Iași est une grande ville étudiante, alors les soirées sont animées et décontractées."}}];
FR.forEach((p,i)=>{const u=UNITS[i];u.theme.fr=p.theme;u.city.fr=p.city;
 p.words.forEach((w,j)=>u.words[j].fr=w);p.sents.forEach((s,j)=>u.sents[j].fr=s);
 p.talk.forEach(([npc,ok,no],j)=>{const t=u.talk[j];t.npc.fr=npc;t.ok.fr=ok;no.forEach((x,k)=>t.no[k].fr=x)});
 u.tip.fr=p.tip;Object.entries(p.frNotes).forEach(([lang,n])=>u.tip[lang].note.fr=n)});
})();
