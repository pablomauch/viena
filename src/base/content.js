/* ======================= CATÁLOGO DE LUGARES =======================
   cats: imperdible | dia | noche | comida
   hours: [Dom,Lun,Mar,Mié,Jue,Vie,Sáb]  ""=cerrado · "24h" · "HH:MM-HH:MM"
   le: minutos antes del cierre en que termina el acceso
   approach: lo que la guía cuenta mientras caminan hacia el lugar
   narr: el relato que se escucha al llegar                              */
const HOTEL = { id:"hotel", name:"Das Triest", lat:48.19665, lng:16.36835 };
const CITY = "Viena";
const INTRO = "Hola. Soy su guía por Viena. Durante estos días los voy a ir llevando de un lugar a otro, siempre por el camino más corto. Mientras caminen, les cuento historias, leyendas y chismes de la corte; cuando lleguen, la historia del lugar. Si tienen la ubicación activada, me doy cuenta sola de que llegaron. Si no, toquen el botón Llegamos. Vamos.";
const ALL7 = h => [h,h,h,h,h,h,h];
const PLACES = [
{
 id:"stephansdom", name:"Catedral de San Esteban", hu:"Stephansdom", cats:["imperdible","dia","noche"], lat:48.20849, lng:16.37310, r:70, visit:45,
 hours:["07:00-22:00","06:00-22:00","06:00-22:00","06:00-22:00","06:00-22:00","06:00-22:00","06:00-22:00"], le:0,
 hnote:"La entrada a la nave es libre. Para recorrer el interior con audioguía, subir a las torres o bajar a las catacumbas hay entradas aparte (en la tienda de la catedral). Visita turística aprox. lun–sáb 9–11:30 y 13–17:30, domingo solo de tarde; durante las misas se restringe.",
 short:"El corazón de Viena, con su techo de 230.000 tejas",
 approach:`Vamos a la catedral de San Esteban, que los vieneses llaman cariñosamente el Steffl. Es el centro exacto de la ciudad: casi todas las distancias de Viena se miden desde acá.

Mientras caminan, un dato: durante siglos, ningún edificio de la ciudad vieja podía ser más alto que su torre. Cuando la vean aparecer entre las casas, van a entender por qué es la brújula de los vieneses: si se pierden, busquen la aguja.`,
 narr:`Están frente a la catedral de San Esteban, el Stephansdom.

Miren primero la puerta principal, la Puerta de los Gigantes, y las dos torres bajitas que la flanquean, las Torres de los Paganos. Son lo más viejo: románico del siglo trece. Todo lo demás, el gótico altísimo, vino después.

Lo impulsó el duque Rodolfo IV, al que llamaban el Fundador. Tenía veinte años, ambición de sobra y un problema: Viena no tenía obispo, dependía de Passau. Así que hizo construir una catedral digna de un obispo, aunque el obispo tardó un siglo en llegar. La gran torre sur, de 136 metros, se terminó en 1433. La torre norte quedó a medias y la taparon con un capuchón renacentista. Nunca se terminó.

Levanten la vista al techo: 230.000 tejas esmaltadas forman un águila bicéfala, el escudo de Austria y el de Viena. Es tan empinado que la nieve resbala sola.

El 12 de abril de 1945, en los últimos días de la guerra, incendios de saqueos en las casas vecinas saltaron al techo. La estructura de madera ardió entera y la gran campana, la Pummerin, cayó y se partió. La catedral se reconstruyó con aportes de todas las regiones de Austria: una puso el piso, otra el techo, otra la campana nueva. Por eso los austríacos la sienten de todos.

Adentro, si entran, busquen el púlpito de piedra: el escultor se retrató a sí mismo asomándose por una ventanita, como espiando a los fieles. Le dicen el mirón de la ventana.`,
 reto:"Junto a la puerta principal, en la pared de la izquierda, hay dos barras de hierro clavadas en la piedra. ¿Para qué creen que servían?",
 ans:"Son las varas oficiales de medida, la vara de lienzo y la de paño. En la Edad Media los compradores del mercado venían a comprobar que los comerciantes no los estafaran con la tela.",
 tip:"De noche, iluminada y con la plaza vacía, es otra cosa. Y desde el café del Haas-Haus, el edificio de vidrio de enfrente, se ve el techo a la altura de los ojos."
},
{
 id:"hofburg", name:"Hofburg: Apartamentos imperiales y Museo de Sisí", hu:"Kaiserappartements · Sisi Museum", cats:["imperdible","dia"], lat:48.20700, lng:16.36620, r:90, visit:90,
 hours:ALL7("09:00-17:30"), le:60,
 hnote:"Último acceso 16:30. El Museo de Sisí reabrió el 19 de noviembre de 2026, renovado y con doce salas nuevas. Entradas en imperialtickets.com o en la boletería; la entrada provisoria es por la Puerta Imperial.",
 short:"Seis siglos de Habsburgo y las habitaciones de Sisí",
 approach:`Vamos al Hofburg, el palacio de invierno de los Habsburgo. Mientras caminan, una idea de escala: no es un palacio, es una ciudad. Tiene unas dos mil seiscientas habitaciones, dieciocho alas y diecinueve patios, y se fue agrandando durante más de seiscientos años, cada emperador con su estilo.

La familia vivió acá desde fines del siglo trece hasta 1918. Hoy, en un ala, trabaja el presidente de Austria.`,
 narr:`Están en el Hofburg, la residencia de invierno de los emperadores.

La visita tiene tres partes. Primero la platería de la corte, con vajillas para banquetes de cientos de invitados: en un servicio, cada servilleta se doblaba según un pliegue secreto que solo conocían dos personas de la corte. Después, el Museo de Sisí. Y al final, los apartamentos donde vivieron Francisco José e Isabel.

Sisí era una princesa bávara de dieciséis años cuando se casó con su primo, el emperador. La corte de Viena, rígida y vieja, le resultó una cárcel. Se escapaba en viajes larguísimos, escribía poemas, montaba a caballo como pocos hombres y cuidaba su figura con una disciplina feroz. En sus habitaciones van a ver anillas y barras de gimnasia: hacía ejercicio todos los días, algo escandaloso para una emperatriz. Su pelo le llegaba a los tobillos, y peinarlo llevaba tres horas diarias. Ella aprovechaba ese tiempo para estudiar idiomas: aprendió húngaro y griego.

Francisco José, en cambio, era un burócrata. Se levantaba a las cuatro de la mañana, dormía en una cama de hierro de soldado y despachaba papeles en su escritorio diez horas por día. Reinó sesenta y ocho años.

Sisí murió en 1898 en Ginebra, apuñalada con una lima afilada por un anarquista italiano que buscaba matar a cualquier aristócrata. Ella apenas lo sintió: siguió caminando hasta el barco, y solo ahí se desplomó. El corsé apretado había frenado la hemorragia.`,
 reto:"En las habitaciones de Sisí busquen el aparato de gimnasia. ¿En qué lugar de la casa está colocado?",
 ans:"En su vestidor y dormitorio, entre muebles de seda. Las anillas cuelgan del marco de una puerta: la emperatriz se colgaba ahí cada mañana.",
 tip:"Si van con poco tiempo, prioricen esto por sobre la Schatzkammer. Y salgan por la plaza de los Héroes, del otro lado."
},
{
 id:"schonbrunn", name:"Palacio de Schönbrunn", hu:"Schloss Schönbrunn", cats:["imperdible","dia"], lat:48.18480, lng:16.31220, r:150, visit:150,
 hours:ALL7("08:30-17:00"), le:45,
 hnote:"Palacio 8:30–17 (último acceso 16:15), con turno horario: compren online en schoenbrunn.at para no hacer fila. El parque es gratis y el mercado navideño del patio de honor abre 10–21. Se llega en 15 min con el metro U4 desde Karlsplatz o Kettenbrückengasse hasta Schönbrunn.",
 short:"El Versalles de los Habsburgo, con mercado navideño",
 approach:`Vamos a Schönbrunn, el palacio de verano. El nombre significa fuente linda: según la leyenda, un emperador que cazaba por acá en el siglo diecisiete encontró un manantial y exclamó "¡qué fuente tan linda!". Esa fuente todavía existe en el parque.

La primera idea era hacer un palacio más grande que Versalles, en lo alto de la colina. No alcanzó la plata. Se hizo abajo, y en la colina quedó la Gloriette, un arco con terraza desde donde se ve toda Viena.`,
 narr:`Están frente a Schönbrunn: mil cuatrocientas cuarenta y una habitaciones, de las que se visitan unas cuarenta.

Este es el palacio de María Teresa, la única mujer que gobernó los dominios de los Habsburgo. Heredó el trono en 1740, a los veintitrés años, con el imperio en bancarrota y media Europa atacándola. Lo defendió, tuvo dieciséis hijos, y casó a casi todos con reyes y príncipes de Europa. Una de sus hijas fue María Antonieta.

En el Salón de los Espejos tocó el piano Mozart, en 1762, con seis años. Cuenta la historia que al terminar se resbaló en el parquet, una de las archiduquesas lo ayudó a levantarse, y el chico, agradecido, le dijo que cuando fuera grande se casaría con ella. Esa archiduquesa era María Antonieta.

Napoleón durmió acá dos veces, como conquistador, en 1805 y 1809. Su hijo, el duque de Reichstadt, criado como príncipe austríaco, murió en este palacio en 1832, con veintiún años, de tuberculosis.

Francisco José nació en Schönbrunn y murió en Schönbrunn, en 1916, en plena guerra, después de sesenta y ocho años de reinado. Y dos años después, en uno de estos salones, el último emperador, Carlos, firmó la renuncia a gobernar. Seis siglos de Habsburgo terminaron con una firma, acá mismo.

En 1961, en la Gran Galería, Kennedy y Jruschov cenaron juntos en plena Guerra Fría.`,
 reto:"Desde el patio de honor, cuenten las ventanas de la fachada en un solo piso. ¿Cuántas les dan?",
 ans:"Depende del piso, pero el frente principal tiene muchas decenas por planta. El dato fino: el amarillo de la fachada se volvió el color oficial de los edificios imperiales en todo el imperio: el amarillo Schönbrunn.",
 tip:"Suban a la Gloriette por el parque (15 minutos): es la mejor vista. Y el mercado navideño del patio, frente al palacio, es de los más lindos de Viena."
},
{
 id:"belvedere", name:"Belvedere: El beso de Klimt", hu:"Oberes Belvedere", cats:["imperdible","dia"], lat:48.19150, lng:16.38090, r:110, visit:75,
 hours:ALL7("09:00-18:00"), le:30,
 hnote:"Belvedere de arriba 9–18. Compren online en belvedere.at y entran directo. En el patio del Belvedere de arriba suele haber pueblito navideño. Está a 15 minutos a pie del hotel y a 10 de la estación central: ideal para el domingo antes del tren.",
 short:"El palacio del príncipe Eugenio y El beso de Klimt",
 approach:`Vamos al Belvedere. Lo mandó a construir un hombre bajito, feo y genial, al que el rey de Francia rechazó por su aspecto. Se llamaba Eugenio de Saboya.

Luis catorce le negó un puesto en su ejército. Eugenio se fue a Viena, se puso al servicio de los Habsburgo, y les ganó batalla tras batalla a los turcos y a los propios franceses. Con lo que ganó, se hizo este palacio de verano. La venganza es un plato que se sirve en jardines barrocos.`,
 narr:`Están en el Belvedere, que significa linda vista. Desde la terraza, mirando hacia abajo, tienen los jardines, el Belvedere de abajo y, al fondo, la aguja de San Esteban.

El príncipe Eugenio fue el gran general del imperio: derrotó a los otomanos en Zenta en 1697 y les arrebató Belgrado veinte años después. Nunca se casó, coleccionaba libros, animales exóticos y obras de arte, y dicen que su compañía preferida era un león de su zoológico privado. Cuenta la leyenda que el león murió la misma noche que él.

Adentro está la gran colección de arte austríaco, y la estrella es El beso, de Gustav Klimt, pintado en 1908. Dos amantes envueltos en oro, al borde de un precipicio de flores. Klimt usó pan de oro de verdad, como en los íconos bizantinos que había visto en Rávena. Fíjense en los vestidos: el de él tiene rectángulos negros y rígidos; el de ella, círculos y flores. Masculino y femenino, en puro diseño.

Y en el Salón de Mármol pasó algo decisivo. El 15 de mayo de 1955, los cancilleres de Estados Unidos, la Unión Soviética, Gran Bretaña y Francia firmaron acá el Tratado de Estado: los aliados se iban y Austria volvía a ser libre y neutral. El canciller Leopold Figl salió al balcón con el tratado en la mano, y la multitud de los jardines estalló. "¡Austria es libre!", había dicho adentro.`,
 reto:"En El beso, busquen los pies de ella. ¿Qué tienen de raro?",
 ans:"Están descalzos, con los dedos crispados, al borde mismo del prado de flores, como si estuviera a punto de caer al vacío.",
 tip:"Si van el domingo, después pueden caminar 10 minutos hasta Hauptbahnhof. Dejen las valijas en el hotel o en los lockers de la estación."
},
{
 id:"opera", name:"Ópera Estatal: Luisa Miller (vie 27)", hu:"Wiener Staatsoper", cats:["imperdible","noche"], lat:48.20290, lng:16.36920, r:70, visit:200,
 hours:["","","","","","18:30-22:30",""], le:220,
 hnote:"Esta noche dan Luisa Miller, de Verdi, dirigida por Daniele Callegari. La hora exacta está en su entrada; lleguen media hora antes. Subtítulos en la pantallita de cada asiento, con varios idiomas. Hay guardarropa: dejen el abrigo. Los otros días hay visitas guiadas al edificio.",
 short:"Una de las grandes óperas del mundo, esta noche con Verdi",
 approach:`Vamos a la Ópera. Mientras caminan, una historia triste para el camino. Cuando se inauguró, en 1869, a los vieneses no les gustó. Decían que parecía una caja hundida, porque la avenida del Ring se había elevado después del proyecto y el edificio quedaba más bajo. El emperador comentó en voz alta que le parecía un poco bajo.

Uno de los dos arquitectos, Eduard van der Nüll, se ahorcó. Diez semanas después, el otro murió de un infarto. Desde entonces, Francisco José dijo siempre la misma frase ante cualquier cosa que le mostraban: "Estuvo muy lindo, me gustó mucho". Nunca más dio una opinión.`,
 narr:`Están frente a la Ópera Estatal de Viena, una de las casas de ópera más importantes del mundo.

Abrió en 1869 con Don Giovanni de Mozart. Gustav Mahler la dirigió diez años, a comienzos del siglo veinte, y la revolucionó: apagaba las luces de la sala durante la función, algo nuevo, y prohibió que entraran los que llegaban tarde. Los vieneses se escandalizaron.

El 12 de marzo de 1945, una bomba norteamericana incendió el escenario y la sala. Sobrevivieron la fachada, la gran escalera y el salón del té. Se reconstruyó, y en noviembre de 1955, el mismo año en que Austria recuperó la libertad, reabrió con Fidelio de Beethoven, una ópera sobre un preso que es liberado. Nadie eligió el título por casualidad.

Acá se hacen unas trescientas cincuenta funciones por temporada, con más de cincuenta obras distintas: cada noche, algo diferente. Y en febrero, la platea se cubre con un piso de madera para el Baile de la Ópera.

Esta noche van a ver Luisa Miller, de Verdi, de 1849, basada en un drama de Schiller. Se las cuento sin spoilers graves: Luisa, hija de un viejo soldado, está enamorada de Rodolfo, que en realidad es el hijo del conde, el señor del lugar. El conde quiere casarlo con una duquesa, y su secretario, el siniestro Wurm, que también quiere a Luisa, arma una trampa: obliga a Luisa a escribir una carta falsa para salvar a su padre. Es Verdi joven, entre el bel canto y los dramas que vendrán. Presten atención al aria de Rodolfo en el segundo acto, "Quando le sere al placido": es la más famosa.`,
 reto:"En el intervalo, busquen en el foyer el salón del té, decorado para el emperador. ¿Qué iniciales ven?",
 ans:"Las de Francisco José, en tapices de seda. Es uno de los pocos espacios que se salvaron del incendio de 1945.",
 tip:"A la salida, a 100 metros, está el puesto de salchichas Bitzinger, frente a la Albertina: el clásico vienés es comer una salchicha con queso con la ropa de gala."
},
{
 id:"rathaus", name:"Mercado de Navidad del Ayuntamiento", hu:"Christkindlmarkt am Rathausplatz", cats:["imperdible","noche","dia"], lat:48.21070, lng:16.35920, r:110, visit:60,
 hours:ALL7("10:00-22:00"), le:0,
 hnote:"Todos los días 10–22 hasta el 26 de diciembre. El ponche viene en taza de cerámica con depósito (Pfand): si la devuelven, les reintegran el depósito; si no, se la llevan de recuerdo. Desde el 27 de noviembre, música de vientos en la plaza.",
 short:"El gran mercado navideño frente al Ayuntamiento",
 approach:`Vamos al mercado de Navidad más famoso de Viena, frente al Ayuntamiento. Mientras caminan, sepan que Viena tiene mercados de diciembre desde hace más de setecientos años: el duque Alberto primero autorizó uno en 1298, para que los vecinos se aprovisionaran antes del invierno.

Fíjense en la torre del Ayuntamiento cuando aparezca. Arriba hay un caballero de hierro: el Rathausmann. Tiene trampa, y se las cuento al llegar.`,
 narr:`Están en el Christkindlmarkt, el mercado del Niño Jesús, frente al Ayuntamiento.

El edificio es neogótico, de 1883, y parece una catedral flamenca. Su arquitecto, Friedrich von Schmidt, tenía una condición: la torre no podía ser más alta que las de la iglesia Votiva, a unas cuadras. Así que la hizo apenas más baja… y después le puso encima al Rathausmann, un caballero de hierro de tres metros y medio con su estandarte. Con él, la torre gana. Los vieneses adoran esa picardía.

El árbol de este año vino de Damüls, un pueblo de los Alpes de Vorarlberg: mide treinta y un metros y tiene unas dos mil luces. Hay casi cien puestos, una pista de hielo serpenteante en el parque y un carrusel de varios pisos.

Pidan un Punsch, el ponche caliente, o un Glühwein, el vino especiado. Para comer: castañas asadas, papas fritas en espiral, Langos de origen húngaro, y de postre Kaiserschmarrn, el panqueque desmenuzado del emperador. La leyenda dice que el cocinero se equivocó y lo rompió, y Francisco José lo probó igual y le encantó.

Detrás de ustedes, del otro lado del Ring, está el Burgtheater, uno de los grandes teatros de habla alemana. Y si miran el Ayuntamiento de frente, a la izquierda queda el Parlamento y a la derecha la Universidad. Todo esto fue antes la muralla de la ciudad.`,
 reto:"Busquen en lo alto de la torre al Rathausmann. ¿Qué tiene en la mano?",
 ans:"Un estandarte, una bandera de hierro. La estatua original de 1882 está abajo, en el parque, para que se la pueda ver de cerca; la de arriba es una copia.",
 tip:"Es el más grande y el más lleno. Si quieren algo más íntimo, sigan al de Spittelberg o al de la Freyung."
},
{
 id:"graben", name:"Graben y la Columna de la Peste", hu:"Graben · Pestsäule", cats:["imperdible","dia","noche"], lat:48.20870, lng:16.37010, r:80, visit:20,
 hours:ALL7("24h"), hnote:"Calle peatonal, siempre abierta. En diciembre la cruzan arañas de luces navideñas.",
 short:"La calle elegante de Viena, sobre un antiguo foso romano",
 approach:`Vamos al Graben. La palabra significa foso: acá corría la zanja defensiva del campamento romano de Vindobona, y después la de la primera muralla medieval.

Mientras caminan, una historia de rescate. En 1192, el rey Ricardo Corazón de León volvía de las cruzadas disfrazado y lo descubrieron en una posada de Viena. El duque de Austria lo encerró y cobró un rescate gigantesco, toneladas de plata. Con parte de esa plata se rellenó este foso, se amplió la ciudad y se hizo una muralla nueva.`,
 narr:`Están en el Graben, la calle más elegante de Viena, con joyerías, cafés y palacios.

En el centro está la Columna de la Peste. En 1679 una epidemia mató a decenas de miles de vieneses en pocos meses. El emperador Leopoldo primero prometió una columna si la peste terminaba. Busquen su figura: está arrodillado, rezando, con su famosa mandíbula Habsburgo bien visible. Esa mandíbula salida, de tanto casamiento entre primos, era la marca de la familia. Abajo, una anciana horrible, la Peste, cae al vacío empujada por un ángel.

Miren también a la gente de la calle en Navidad: sobre sus cabezas cuelgan arañas de luces gigantes, como en un salón de baile.

Y un secreto bajo sus pies: los baños públicos subterráneos del Graben son art nouveau, de 1905, con madera y vidrios de colores. Los diseñó Adolf Loos, el arquitecto que odiaba los adornos. Son probablemente los baños más lindos que van a ver en el viaje.

Hacia un lado, el Graben se abre a la plaza de San Esteban; hacia el otro, nace el Kohlmarkt, el mercado del carbón, que lleva directo al palacio imperial. Por ahí iban los proveedores de la corte: todavía hoy las vidrieras dicen k. u. k. Hoflieferant, proveedor de la corte imperial y real.`,
 reto:"En la Columna de la Peste, busquen al emperador Leopoldo. ¿Qué dejó en el suelo, a su lado, para rezar?",
 ans:"Su corona. Se la sacó y la dejó a un costado: ante Dios, el emperador se presenta como un hombre más.",
 tip:"En la esquina con la plaza de la catedral, mirando la pared del hotel, hay un tronco viejo lleno de clavos detrás de un vidrio: el Stock im Eisen. Tiene leyenda."
},
{
 id:"kaisergruft", name:"Cripta Imperial", hu:"Kaisergruft", cats:["imperdible","dia"], lat:48.20565, lng:16.36985, r:50, visit:35,
 hours:ALL7("10:00-18:00"), le:20,
 hnote:"Bajo la iglesia de los Capuchinos, en la plaza Neuer Markt. Entrada aparte, se paga en la puerta.",
 short:"Donde descansan Sisí, Francisco José y 150 Habsburgo",
 approach:`Vamos a la Cripta Imperial, bajo la iglesia de los Capuchinos. Les adelanto una costumbre macabra de los Habsburgo: los cuerpos de la familia se repartían en tres iglesias de Viena.

El corazón iba a la iglesia de los Agustinos, en una urna de plata. Las vísceras, a las catacumbas de San Esteban. Y el cuerpo, acá. Así cada iglesia tenía su parte del emperador.`,
 narr:`Están en la Cripta Imperial. Desde 1633, acá se entierran los Habsburgo: unas ciento cincuenta personas, entre ellas doce emperadores y diecinueve emperatrices.

Lo más impresionante es el sarcófago doble de María Teresa y su marido, Francisco Esteban. Encima, los dos están esculpidos medio incorporados en la cama, mirándose, mientras un ángel toca la trompeta del juicio final. Ella lo quiso de verdad: después de que él murió, se vistió de luto los quince años que le quedaron de vida, y bajaba a esta cripta a visitarlo.

Busquen también, juntos, a Francisco José, a Sisí y a su hijo Rodolfo, el príncipe heredero que se quitó la vida en Mayerling en 1889. Sobre la tumba de Sisí casi siempre hay flores frescas, muchas veces con cintas de Hungría.

Y ahora el ritual. Cuando muere un Habsburgo, el cortejo golpea la puerta de la cripta. Un fraile pregunta desde adentro: "¿Quién pide entrar?". El heraldo enumera todos los títulos del muerto: emperador, rey de Hungría, de Bohemia… Y el fraile responde: "No lo conocemos". Se golpea otra vez. Se repite, con menos títulos. "No lo conocemos". Recién la tercera vez, cuando el heraldo dice "un hombre mortal y pecador", la puerta se abre. Se hizo así por última vez en 2011, con Otto de Habsburgo, el hijo del último emperador.

Hay una sola persona enterrada acá que no es de la familia: la condesa Fuchs, la institutriz de María Teresa. La emperatriz la quiso tanto que la puso entre los suyos.`,
 reto:"En el sarcófago de María Teresa, busquen a los cuatro costados las coronas. ¿De qué reinos son?",
 ans:"Del Sacro Imperio, de Hungría, de Bohemia y de Jerusalén, un título que los Habsburgo heredaron sin haber pisado nunca esa ciudad como reyes.",
 tip:"Es breve y queda a cinco minutos de la Ópera y de la Albertina: júntenlos."
},
{
 id:"karlskirche", name:"Karlskirche", hu:"Karlskirche", cats:["imperdible","dia","noche"], lat:48.19820, lng:16.37180, r:80, visit:30,
 hours:["12:00-19:00","09:00-18:00","09:00-18:00","09:00-18:00","09:00-18:00","09:00-18:00","09:00-18:00"], le:30,
 hnote:"Horario aproximado; los domingos solo de tarde. Delante, en la plaza, está el mercado navideño Art Advent, de artesanías y comida orgánica. A 5 minutos del hotel.",
 short:"La iglesia de las dos columnas, a la vuelta del hotel",
 approach:`Vamos a la Karlskirche, que está prácticamente a la vuelta del hotel. Es otra promesa contra la peste: en 1713, durante la última gran epidemia, el emperador Carlos sexto juró construir una iglesia dedicada a su santo patrono, san Carlos Borromeo, si la plaga terminaba.

Terminó. Y el emperador cumplió a lo grande.`,
 narr:`Están frente a la Karlskirche, la iglesia barroca más espectacular de Viena.

La diseñó Johann Bernhard Fischer von Erlach, el gran arquitecto del barroco imperial, y la terminó su hijo. Miren qué mezcla tan audaz: un pórtico de templo griego, una cúpula como la de San Pedro de Roma, y a los costados dos columnas gigantes, copiadas de la Columna de Trajano. En espiral, como en Roma, cuentan la vida de san Carlos Borromeo, el obispo de Milán que atendió a los enfermos durante la peste.

Las columnas tienen un segundo sentido. Recuerdan a las columnas de Hércules, el estrecho de Gibraltar: Carlos sexto había sido pretendiente al trono de España, y nunca renunció del todo a ese sueño. Es una iglesia, pero también un mensaje político.

Si entran, miren sobre el altar mayor: entre rayos dorados hay un triángulo con letras hebreas. Es el nombre de Dios, en una iglesia católica del siglo dieciocho.

El estanque de adelante tiene una escultura de Henry Moore, y la plaza, Karlsplatz, es un nudo de la ciudad. Del otro lado está el Musikverein, la sala dorada donde cada primero de enero se hace el Concierto de Año Nuevo que ven por televisión en todo el mundo. Y a la izquierda, los pabellones verdes y dorados de Otto Wagner, de 1899: eran estaciones del ferrocarril urbano, puro art nouveau.

Brahms, que vivió y murió a pocos metros de acá, tiene su monumento en el parque de al lado.`,
 reto:"Miren la cúpula: ¿es redonda o alargada?",
 ans:"Alargada: es un óvalo. El interior también es ovalado, y eso hace que la iglesia parezca más grande y dinámica de lo que es.",
 tip:"De noche, iluminada y reflejada en el estanque, es una de las fotos más lindas de Viena. Y el mercado de Navidad de adelante es más tranquilo que los del centro."
},
{
 id:"naschmarkt", name:"Naschmarkt", hu:"Naschmarkt", cats:["imperdible","dia","comida"], lat:48.19810, lng:16.36260, r:120, visit:50,
 hours:["","06:00-19:30","06:00-19:30","06:00-19:30","06:00-19:30","06:00-19:30","06:00-17:00"], le:0,
 hnote:"Domingo cerrado. Los sábados, del lado de la estación Kettenbrückengasse, hay mercado de pulgas desde temprano hasta el mediodía. Los restaurantes del mercado abren más tarde que los puestos.",
 short:"Un kilómetro y medio de mercado, a 5 minutos del hotel",
 approach:`Vamos al Naschmarkt, el mercado de Viena, a cinco minutos del hotel. El nombre es delicioso: naschen significa picar, comer golosinas. El mercado de picar.

Mientras caminan, una sorpresa: debajo del mercado corre un río. El río Viena, que le da nombre a la ciudad, se abovedó a fines del siglo diecinueve, y sobre el techo de su túnel se instaló el mercado.`,
 narr:`Están en el Naschmarkt: casi un kilómetro y medio de puestos en fila, entre dos avenidas.

Hay frutas, verduras, quesos, especias, encurtidos en barriles, aceitunas, pescado, panes, vinos, y una enorme cantidad de comida turca, griega, israelí, india y balcánica. Viena siempre fue la puerta de Oriente, y este mercado lo demuestra.

Prueben algo para llevar: un Kren fresco, el rábano picante que acompaña las carnes vienesas, o pickles de un barril. Y si es sábado, al final del mercado, del lado de Kettenbrückengasse, está el mercado de pulgas: antigüedades, discos, porcelana, uniformes, de todo.

Ahora miren a su derecha, sobre la avenida Linke Wienzeile. Dos edificios de Otto Wagner, de 1899: uno con medallones dorados, y el otro, la Casa de Mayólica, con la fachada entera cubierta de flores de cerámica. Son de los primeros edificios de departamentos art nouveau del mundo.

Y al final del mercado, en la calle Kettenbrückengasse, número seis, murió Franz Schubert en 1828, en el departamento de su hermano. Tenía treinta y un años. Había escrito más de seiscientas canciones y casi nadie lo conocía fuera de sus amigos.`,
 reto:"Busquen en la Casa de Mayólica, a la derecha, qué flores se repiten en la fachada.",
 ans:"Rosas rojas y hojas verdes, como un tapiz que baja desde el techo. Wagner quiso que el edificio se viera desde la calle como un jardín vertical.",
 tip:"Desayuno o almuerzo: muchos puestos tienen mesas. Ojo con los platos sin precio en algunos restaurantes de pescado: pregunten antes."
},
{
 id:"prunksaal", name:"Biblioteca Imperial: Sala de Gala", hu:"Prunksaal der Nationalbibliothek", cats:["imperdible","dia"], lat:48.20640, lng:16.36700, r:50, visit:40,
 hours:["10:00-18:00","","10:00-18:00","10:00-18:00","10:00-21:00","10:00-18:00","10:00-18:00"], le:30,
 hnote:"Entrada por la plaza Josefsplatz. En invierno cierra los lunes; jueves hasta las 21.",
 short:"Una de las bibliotecas más lindas del mundo",
 approach:`Vamos a la Sala de Gala de la Biblioteca Nacional, en la plaza Josefsplatz. Si alguna vez vieron una foto de "la biblioteca más linda del mundo", es probable que fuera esta.

Mientras caminan, miren la plaza cuando lleguen. Es una de las más armoniosas de Viena, y fue escenario de una de las películas más famosas sobre la ciudad. Se las cuento ahí.`,
 narr:`Están en la Sala de Gala de la antigua Biblioteca de la Corte.

La mandó construir el emperador Carlos sexto, y la diseñaron los Fischer von Erlach, padre e hijo, entre 1723 y 1726. Mide ochenta metros de largo y casi treinta de alto bajo la cúpula. Hay unos doscientos mil libros antiguos en estanterías de nogal, con escaleras de madera para llegar a los estantes de arriba.

En el centro, bajo la cúpula, está el propio Carlos sexto en mármol, vestido de Hércules. Y alrededor, los libros más queridos de la sala: la biblioteca del príncipe Eugenio de Saboya, quince mil volúmenes encuadernados en cuero de colores según el tema. Rojo para la historia, azul para la teología, amarillo para las ciencias. El emperador se la compró a la sobrina del príncipe cuando él murió.

El fresco del techo, de Daniel Gran, cuenta la gloria de la casa de Austria con dioses, alegorías y ángeles, y les recomiendo pararse justo bajo la cúpula y mirar hacia arriba.

Ahora, la película. Cuando salgan, frente a la puerta, en la plaza, verán el palacio Pallavicini. En El tercer hombre, de 1949, justo ahí delante simulan el accidente en el que supuestamente muere Harry Lime, el traficante de penicilina adulterada que interpreta Orson Welles. Es una de las mejores películas de la historia, y la Viena en ruinas de la posguerra es su gran personaje.`,
 reto:"Busquen en la sala los dos grandes globos antiguos. ¿Uno es de la Tierra, y el otro?",
 ans:"Del cielo: un globo celeste, con las constelaciones. Se hacían en pareja: el mundo de abajo y el de arriba.",
 tip:"Junto a la biblioteca está la iglesia de los Agustinos, donde se casaron Sisí y Francisco José y donde están las urnas con los corazones de los Habsburgo."
}
];
