/* ======================= FOTOS (Wikimedia Commons) ======================= */
const WM = f => "https://commons.wikimedia.org/wiki/Special:FilePath/" + encodeURIComponent(f) + "?width=1200";
const PH = {
  steph:    WM("Wien, Stephansdom -- 2018 -- 3292.jpg"),
  stephW:   WM("Wien - Stephansdom (3).JPG"),
  stephIn:  WM("Stephansdom Wien, innen.jpg"),
  schon:    WM("Wien - Schloss Schönbrunn.JPG"),
  schonG:   WM("Château de Schönbrunn Vienne.jpg"),
  opera:    WM("Staatsoper Wien DSC 5273w.jpg"),
  operaIn:  WM("Wien - Staatsoper, Zuschauerraum mit Bühne.JPG"),
  belv:     WM("Oberes Belvedere, Wien 2013.JPG"),
  hofburg:  WM("Hofburg Michaelertrakt, Wien.JPG"),
  karls:    WM("Karlskirche in Wien mit Teich.JPG"),
  karlsN:   WM("Karlskirche, Vienna, at night.jpg"),
  xmas:     WM("Wien - Christkindlmarkt, Rathausplatz.JPG"),
  xmas2:    WM("Wiener Christkindlmarkt am Rathausplatz 09.JPG"),
  prunk:    WM("Wien, Österreichische Nationalbibliothek, Prunksaal (1726) (27870054649).jpg"),
  hundert:  WM("Wien - Hundertwasserhaus (01).JPG"),
  wheel:    WM("Riesenrad Wiener Prater.jpg")
};
const IMG = { stephansdom:PH.steph, schonbrunn:PH.schon, opera:PH.opera, belvedere:PH.belv, hofburg:PH.hofburg, michaeler:PH.hofburg,
  karlskirche:PH.karls, rathaus:PH.xmas, prunksaal:PH.prunk, hundertwasser:PH.hundert, prater:PH.wheel };
/* sin foto propia: fondo de color + ícono */
const PICON = { graben:"🕍", kaisergruft:"⚰️", naschmarkt:"🥬", albertina:"🖼️", khm:"🏛️", sangerknaben:"🎶", ankeruhr:"🕰️",
  peterskirche:"⛪", secession:"✨", mq:"🎨", spittelberg:"🎄", parlamento:"🏛️", hausdermusik:"🎼", mozarthaus:"🎹", stadtpark:"🎻",
  freyung:"🎄", cafecentral:"☕", sacher:"🍰", demel:"🥐", figlmuller:"🍽️", plachutta:"🍲", sperl:"☕", bitzinger:"🌭", kameel:"🥪", swarovski:"💎", hotel:"🛏️" };
const SLIDES = [
  [PH.steph,"La catedral de San Esteban"],
  [PH.opera,"La Ópera Estatal"],
  [PH.schon,"Schönbrunn desde la Gloriette"],
  [PH.xmas,"El mercado de Navidad del Ayuntamiento"],
  [PH.belv,"El Belvedere de arriba"],
  [PH.karlsN,"La Karlskirche de noche"],
  [PH.prunk,"La biblioteca imperial"]
];
const SPLASH = [PH.opera, PH.xmas, PH.steph, PH.schon, PH.karlsN];
