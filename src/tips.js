/* ======================= GUÍA PRÁCTICA ======================= */
const TIPS = [
{ic:"🚇", t:"Moverse por la ciudad", h:`
<p>El centro se camina entero: del hotel a la catedral son unos 20 minutos. Para Schönbrunn, el Prater o la estación, usen metro o tranvía.</p>
<ul>
<li><b>Bajen la app WienMobil</b> (la oficial de Wiener Linien): planifica viajes y vende boletos en el teléfono.</li>
<li><b>Pase de 24 horas: 9,70 € digital</b> (10,20 € en papel). Desde 2026 ya no hay pases de 48 ni 72 horas. <b>Boleto suelto: 3,00 €</b> digital (3,20 € en papel).</li>
<li>Para este fin de semana: un pase de 24 horas activado el sábado a la mañana les dura hasta la misma hora del domingo. Para hoy y para el tramo final alcanzan los boletos sueltos.</li>
<li><b>No hay molinetes</b>: nadie controla al entrar, pero hay controles sorpresa y la multa es alta. El boleto de papel se valida en la maquinita antes de subir.</li>
<li>Viajes que les sirven: <b>U1 roja</b> Hauptbahnhof – Taubstummengasse (al lado del hotel) – Karlsplatz – Stephansplatz; <b>U4 verde</b> Karlsplatz – Kettenbrückengasse (Naschmarkt) – Schönbrunn; <b>tranvías 1 y 2</b> por el Ring.</li>
<li><b>Taxis:</b> Uber y Bolt funcionan bien. En la parada, los taxis oficiales son confiables y usan taxímetro.</li>
<li><b>Tren a Praga, domingo 17:10:</b> sale de Wien Hauptbahnhof. Desde el hotel, U1 dos paradas o 20 minutos a pie. Lleguen 16:40 y miren el andén en las pantallas (dicen Praha).</li>
</ul>`},
{ic:"🎟️", t:"Entradas que conviene reservar", h:`
<ul>
<li><b>Schönbrunn:</b> entrada con horario fijo, se agotan los turnos de la mañana. <a href="https://www.schoenbrunn.at" target="_blank" rel="noopener">schoenbrunn.at</a></li>
<li><b>Hofburg y Museo de Sisí:</b> online evitan fila. <a href="https://www.imperialtickets.com" target="_blank" rel="noopener">imperialtickets.com</a></li>
<li><b>Belvedere:</b> online con horario. <a href="https://www.belvedere.at" target="_blank" rel="noopener">belvedere.at</a></li>
<li><b>Misa con los Niños Cantores</b> (domingo 9:15): para sentarse hace falta reserva. <a href="https://www.hofmusikkapelle.gv.at" target="_blank" rel="noopener">hofmusikkapelle.gv.at</a></li>
<li><b>Figlmüller</b> y <b>Plachutta</b>: reserven la cena.</li>
<li><b>Escuela Española de Equitación:</b> entrenamientos y funciones en días puntuales. <a href="https://www.srs.at" target="_blank" rel="noopener">srs.at</a></li>
</ul>`},
{ic:"🍽️", t:"Qué comer", h:`
<ul>
<li><b>Wiener Schnitzel</b>: milanesa finísima de ternera (si es de cerdo dice <i>Wiener Art</i>), con ensalada de papas tibia.</li>
<li><b>Tafelspitz</b>: carne hervida con su caldo, salsa de manzana con rábano y salsa de ciboulette.</li>
<li><b>Gulasch</b> a la vienesa, más espeso y con pan o knödel.</li>
<li><b>Käsekrainer</b>: salchicha rellena de queso, en los puestos de la calle.</li>
<li><b>Knödel</b>: albóndigas de pan o de papa, que acompañan casi todo.</li>
<li>En los mercados de Navidad: castañas, papas en espiral, raclette, <b>Langos</b> y <b>Kaiserschmarrn</b>.</li>
<li>Lugares en la app: <a data-open="figlmuller">Figlmüller</a>, <a data-open="plachutta">Plachutta</a>, <a data-open="kameel">Zum Schwarzen Kameel</a>, <a data-open="bitzinger">Bitzinger</a>.</li>
</ul>`},
{ic:"🍰", t:"Dulces y cafés", h:`
<ul>
<li><b>Sachertorte</b>: torta de chocolate con mermelada de damasco, siempre con crema batida (<i>mit Schlag</i>). Comparen la del <a data-open="sacher">Sacher</a> con la de <a data-open="demel">Demel</a>.</li>
<li><b>Apfelstrudel</b>: el de masa estirada finísima, tibio, con crema o con salsa de vainilla.</li>
<li><b>Melange</b>: café con leche espumada. <b>Einspänner</b>: negro con mucha crema, en vaso.</li>
<li><b>Topfenstrudel</b> (de ricota) y <b>Kardinalschnitte</b> (merengue y bizcochuelo) para salir de lo clásico.</li>
<li>Cafés: <a data-open="cafecentral">Central</a> (el más famoso), <a data-open="sperl">Sperl</a> (cerca del hotel), Landtmann (el de Freud), Prückel (de los años cincuenta), Hawelka (bohemio, en el centro).</li>
</ul>`},
{ic:"🍷", t:"Qué tomar", h:`
<ul>
<li><b>Grüner Veltliner</b>: el blanco típico de Austria, fresco y con un toque de pimienta.</li>
<li><b>Gemischter Satz</b>: el vino propio de Viena, de varias uvas plantadas juntas en los viñedos de la ciudad.</li>
<li><b>Punsch y Glühwein</b> en los mercados: la taza tiene <b>depósito (Pfand)</b>, unos pocos euros. Si la devuelven, se los devuelven; si no, es su recuerdo.</li>
<li><b>Cerveza</b>: Ottakringer, la de Viena. Una caña chica es <i>Seidl</i>, la grande <i>Krügerl</i>.</li>
<li>Sin alcohol: <b>Almdudler</b>, la gaseosa de hierbas de los Alpes, y jugo de manzana con soda, <b>Apfelsaft gespritzt</b>.</li>
</ul>`},
{ic:"💶", t:"Plata y propinas", h:`
<ul>
<li>Se paga en <b>euros</b>, y con tarjeta casi en todos lados. Algunos puestos de mercado y salchicherías prefieren efectivo.</li>
<li><b>Propina: alrededor del 10 %</b>, redondeando. No se deja en la mesa: se dice el total al pagar. Ej.: la cuenta es 46 €, ustedes dicen "<i>50, bitte</i>" o "<i>Stimmt so</i>" (así está bien).</li>
<li>Para pedir la cuenta: <i>Zahlen, bitte</i>.</li>
<li><b>Domingo</b>: casi todos los negocios cierran, incluido el Naschmarkt. Abren cafés, restaurantes, museos y los mercados de Navidad. En la estación central hay supermercados abiertos.</li>
</ul>`},
{ic:"🗣️", t:"Diez palabras útiles", words:[
 ["Grüß Gott","grus got","Buen día (formal)"],
 ["Servus","sér-vus","Hola / chau (informal)"],
 ["Danke","dán-ke","Gracias"],
 ["Bitte","bí-te","Por favor / de nada"],
 ["Ja / Nein","ia / nain","Sí / No"],
 ["Entschuldigung","ent-shúl-di-gung","Perdón"],
 ["Zahlen, bitte","tsá-len bí-te","La cuenta, por favor"],
 ["Eine Melange, bitte","ái-ne me-lánsh bí-te","Un café con leche, por favor"],
 ["Prost","prost","¡Salud! (al brindar)"],
 ["Wo ist…?","vo ist","¿Dónde está…?"]
]},
{ic:"🛍️", t:"Qué llevarse", h:`
<ul>
<li><b>Manner</b>: las obleas rosadas de avellana, con la catedral en el paquete. Tienda propia en la plaza de la catedral.</li>
<li><b>Sachertorte en caja de madera</b>: viaja bien varios días.</li>
<li><b>Adornos de Navidad</b> de vidrio soplado, en Spittelberg y la Freyung.</li>
<li><b>Mozartkugeln</b>: las auténticas son de Salzburgo; en Viena las venden todas las marcas.</li>
<li>Porcelana de <b>Augarten</b> o vidrio de <b>Lobmeyr</b>, si quieren algo especial.</li>
<li>Un <b>Häferl</b>, la taza de ponche del mercado: cambia de diseño cada año.</li>
</ul>`},
{ic:"⚠️", t:"Trampas para turistas", h:`
<ul>
<li>Los <b>vendedores disfrazados de Mozart</b> alrededor de la catedral venden conciertos para turistas a precios altos. No son la Filarmónica ni la Ópera.</li>
<li><b>Restaurantes de la Kärntner Straße</b> con menú en ocho idiomas y fotos: mejor en las calles laterales.</li>
<li>En algunos puestos del Naschmarkt, <b>platos sin precio</b> o pescado por peso: pregunten el precio antes.</li>
<li><b>Fiaker</b>, los coches de caballos: el precio se pacta antes de subir.</li>
<li><b>Carteristas</b> en los mercados de Navidad llenos y en el metro: mochila adelante.</li>
</ul>`},
{ic:"🧥", t:"Clima y luz", h:`
<ul>
<li>A fines de noviembre: <b>entre 0 y 6 grados</b>, a veces lluvia o aguanieve, y viento frío en las plazas abiertas.</li>
<li><b>Atardece a las 16:00</b>; a las 16:45 ya es de noche. Dejen palacios y parques para la mañana y los mercados para la noche.</li>
<li>Capas, gorro y guantes. Los mercados se disfrutan de pie, al aire libre, durante horas.</li>
<li>Para la ópera no hace falta gala estricta: ropa elegante y cómoda. El guardarropa es gratis o muy barato.</li>
</ul>`},
{ic:"🆘", t:"Emergencias", h:`
<ul>
<li><b>112</b>: número único de emergencias. Ambulancia <b>144</b>, policía <b>133</b>, bomberos <b>122</b>.</li>
<li>Farmacia: <b>Apotheke</b>, con una A roja. Siempre hay alguna de guardia; la dirección figura en la vidriera de las cerradas.</li>
<li>El hotel: <b>Radisson Blu Das Triest</b>, Wiedner Hauptstraße 12, teléfono +43 1 589180.</li>
</ul>`}
];
