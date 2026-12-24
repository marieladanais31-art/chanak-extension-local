/* ═══════════════════════════════════════════════════════════════════════════
 * Chanak Extensión Local — Atlas Interactivo & Retratos Históricos (v2)
 * Independiente del grado: accesible desde la pantalla principal para P1–BACH2.
 * Orden exacto de países: España → Panamá → Honduras → Colombia → Guatemala → México.
 * NO modifica ni borra ninguna lección, cápsula, tarea, XP, coin ni enlace al SIS.
 * ═══════════════════════════════════════════════════════════════════════════ */
(function () {
  const SPAIN_REGIONS = [
    { id:'gal', name:'Galicia', short:'GAL', fill:'#5EEAD4', pts:'42,46 98,38 112,86 84,104 38,94', lx:74, ly:73, cap:'Santiago de Compostela', geo:'Rías Altas y Baixas, clima oceánico y costa atlántica.', hist:'Meta del Camino de Santiago, ruta medieval europea.' },
    { id:'ast', name:'Principado de Asturias', short:'AST', fill:'#99F6E4', pts:'100,38 176,36 178,66 112,72', lx:139, ly:56, cap:'Oviedo', geo:'Cordillera Cantábrica y Picos de Europa.', hist:'Cuna histórica de los primeros reinos cristianos del norte.' },
    { id:'cnt', name:'Cantabria', short:'CNT', fill:'#5EEAD4', pts:'178,36 226,38 226,68 180,66', lx:203, ly:54, cap:'Santander', geo:'Valles verdes entre montaña cantábrica y costa.', hist:'Cuevas de Altamira, patrimonio del arte prehistórico.' },
    { id:'pv',  name:'País Vasco', short:'PV', fill:'#2DD4BF', pts:'228,38 272,42 266,74 228,70', lx:249, ly:57, cap:'Vitoria-Gasteiz', geo:'Costa cantábrica y montes vascos.', hist:'Convivencia lingüística del euskera y el castellano.' },
    { id:'nav', name:'Navarra', short:'NAV', fill:'#99F6E4', pts:'272,42 318,46 310,94 268,84', lx:292, ly:69, cap:'Pamplona', geo:'Pirineos navarros y valle del Ebro.', hist:'Antiguo Reino de Navarra y paso clave del Camino.' },
    { id:'rio', name:'La Rioja', short:'RIO', fill:'#CCFBF1', pts:'242,74 274,84 268,108 238,98', lx:256, ly:93, cap:'Logroño', geo:'Valle del Ebro y sierra de la Demanda.', hist:'Monasterio de San Millán: primeras palabras escritas en romance.' },
    { id:'ara', name:'Aragón', short:'ARA', fill:'#5EEAD4', pts:'316,52 384,66 376,178 320,174 306,104', lx:345, ly:122, cap:'Zaragoza', geo:'Pirineos centrales, depresión del Ebro y Sistema Ibérico.', hist:'Histórica Corona de Aragón con proyección mediterránea.' },
    { id:'cat', name:'Cataluña', short:'CAT', fill:'#2DD4BF', pts:'386,66 472,72 454,132 418,164 380,152', lx:424, ly:118, cap:'Barcelona', geo:'Pirineos orientales y mar Mediterráneo.', hist:'Comercio marítimo medieval, románico y modernismo.' },
    { id:'cyl', name:'Castilla y León', short:'CyL', fill:'#7DD3FC', pts:'92,74 242,72 246,112 268,128 242,162 110,164 88,126', lx:170, ly:118, cap:'Valladolid', geo:'Submeseta Norte y cuenca del río Duero.', hist:'Patrimonio románico, catedrales y cuna del castellano (El Cid).' },
    { id:'mad', name:'Comunidad de Madrid', short:'MAD', fill:'#FCD34D', pts:'212,158 256,154 262,190 218,194', lx:238, ly:175, cap:'Madrid', geo:'Centro peninsular y sierra de Guadarrama.', hist:'Capital histórica desde el Siglo de Oro (Cervantes, Lope).' },
    { id:'ext', name:'Extremadura', short:'EXT', fill:'#99F6E4', pts:'90,168 176,172 172,262 96,256 86,214', lx:131, ly:216, cap:'Mérida', geo:'Cuencas del Tajo y Guadiana y dehesas.', hist:'Emerita Augusta romana y exploradores de América.' },
    { id:'clm', name:'Castilla-La Mancha', short:'CLM', fill:'#BAE6FD', pts:'178,166 320,168 334,244 266,262 176,258', lx:255, ly:220, cap:'Toledo', geo:'Submeseta Sur y llanuras manchegas.', hist:'Escenario de Don Quijote de la Mancha (Cervantes).' },
    { id:'val', name:'Comunitat Valenciana', short:'VAL', fill:'#2DD4BF', pts:'336,164 388,168 386,238 352,272 332,248', lx:358, ly:214, cap:'Valencia', geo:'Litoral mediterráneo y huerta.', hist:'Comercio sedero, literatura y herencia mediterránea.' },
    { id:'mur', name:'Región de Murcia', short:'MUR', fill:'#5EEAD4', pts:'310,248 352,258 346,294 300,288', lx:326, ly:272, cap:'Murcia', geo:'Sureste peninsular, huerta y Mar Menor.', hist:'Encrucijada entre el Mediterráneo y Al-Andalus.' },
    { id:'and', name:'Andalucía', short:'AND', fill:'#38BDF8', pts:'98,262 302,266 326,298 272,334 152,334 102,306', lx:208, ly:302, cap:'Sevilla', geo:'Valle del Guadalquivir, Sierra Nevada y dos mares.', hist:'Al-Andalus, 1492 y Archivo de Indias.' },
    { id:'bal', name:'Islas Baleares', short:'BAL', fill:'#67E8F9', pts:'442,202 496,192 508,224 452,234', lx:476, ly:214, cap:'Palma', geo:'Archipiélago mediterráneo.', hist:'Puente marítimo clave en la Corona de Aragón.' },
    { id:'can', name:'Islas Canarias', short:'CAN', fill:'#67E8F9', pts:'40,322 128,322 128,358 40,358', lx:84, ly:344, cap:'Las Palmas / S.C. Tenerife', geo:'Archipiélago atlántico de origen volcánico (Teide).', hist:'Escala histórica entre Europa, África y América.' },
    { id:'ceu', name:'Ceuta (Ciudad Autónoma)', short:'CEU', fill:'#FDBA74', pts:'168,344 196,344 196,364 168,364', lx:182, ly:357, cap:'Ceuta', geo:'Estrecho de Gibraltar, costa norte de África.', hist:'Paso histórico entre el Atlántico y el Mediterráneo.' },
    { id:'mel', name:'Melilla (Ciudad Autónoma)', short:'MEL', fill:'#FDBA74', pts:'252,344 282,344 282,364 252,364', lx:267, ly:357, cap:'Melilla', geo:'Norte de África frente a Andalucía.', hist:'Arquitectura modernista y cruce de culturas.' },
  ];

  const PANAMA_REGIONS = [
    { id:'bdt', name:'Bocas del Toro', short:'BDT', fill:'#5EEAD4', pts:'28,118 82,102 98,144 42,152', lx:62, ly:128, cap:'Bocas del Toro', geo:'Archipiélago caribeño occidental.', hist:'Diversidad cultural afroantillana e indígena.' },
    { id:'chi', name:'Chiriquí', short:'CHI', fill:'#38BDF8', pts:'36,154 96,148 118,214 58,216', lx:76, ly:186, cap:'David', geo:'Volcán Barú (3 475 m) y tierras altas.', hist:'Gran zona agrícola y ecológica.' },
    { id:'ngb', name:'Comarca Ngäbe-Buglé', short:'NGÄ', fill:'#FCD34D', pts:'98,128 158,132 162,190 112,188', lx:130, ly:159, cap:'Llano Tugrí', geo:'Territorio comarcal montañoso.', hist:'Herencia cultural y lenguas originarias vivas.' },
    { id:'ver', name:'Veraguas', short:'VER', fill:'#99F6E4', pts:'160,136 218,144 214,252 152,248 156,192', lx:185, ly:194, cap:'Santiago de Veraguas', geo:'Única provincia con costas en ambos océanos.', hist:'Parque Nacional Coiba y rica tradición histórica.' },
    { id:'her', name:'Herrera', short:'HER', fill:'#7DD3FC', pts:'216,204 252,204 248,242 214,240', lx:232, ly:224, cap:'Chitré', geo:'Península de Azuero.', hist:'Centro del folclore panameño.' },
    { id:'lst', name:'Los Santos', short:'LOS', fill:'#BAE6FD', pts:'214,242 262,244 258,282 216,278', lx:238, ly:262, cap:'Las Tablas', geo:'Extremo sur de Azuero.', hist:'Artesanía y memoria cultural tradicional.' },
    { id:'coc', name:'Coclé', short:'COC', fill:'#2DD4BF', pts:'220,148 282,152 278,204 218,200', lx:250, ly:178, cap:'Penonomé', geo:'Llanuras centrales y Valle de Antón.', hist:'Centro geográfico del país.' },
    { id:'col', name:'Colón', short:'COL', fill:'#5EEAD4', pts:'274,108 358,108 346,144 274,148', lx:314, ly:128, cap:'Colón', geo:'Entrada caribeña del Canal de Panamá.', hist:'Portobelo y comercio marítimo mundial.' },
    { id:'pmo', name:'Panamá Oeste', short:'PMO', fill:'#67E8F9', pts:'282,150 326,152 322,198 280,196', lx:302, ly:176, cap:'La Chorrera', geo:'Puente oeste del Canal.', hist:'Crecimiento regional e historia istmeña.' },
    { id:'pan', name:'Panamá', short:'PAN', fill:'#38BDF8', pts:'328,144 404,148 398,196 324,194', lx:364, ly:172, cap:'Ciudad de Panamá', geo:'Capital nacional y Canal de Panamá.', hist:'Casco Antiguo, Panamá Viejo e independencia.' },
    { id:'gun', name:'Comarca Guna Yala', short:'GUN', fill:'#FCD34D', pts:'362,102 478,128 468,148 356,128', lx:416, ly:126, cap:'Gaigirgordub', geo:'Archipiélago coralino del Caribe oriental.', hist:'Tradición de las molas.' },
    { id:'emb', name:'Comarca Emberá-Wounaan', short:'EMB', fill:'#FDBA74', pts:'406,152 444,162 436,216 398,208', lx:422, ly:184, cap:'Unión Chocó', geo:'Bosques y ríos del oriente.', hist:'Protección de la selva y saberes ancestrales.' },
    { id:'dar', name:'Darién', short:'DAR', fill:'#2DD4BF', pts:'442,150 502,168 492,262 426,252 438,204', lx:466, ly:210, cap:'La Palma', geo:'La mayor reserva tropical del país.', hist:'Frontera natural entre Centro y Sudamérica.' },
  ];

  const COUNTRIES = [
    {
      code:'ES', flag:'🇪🇸', name:'España', sub:'Activo · 19 territorios', ok:true,
      mapTitle:'España · 17 CC.AA. + Ceuta y Melilla', vb:'0 0 530 375', regions:SPAIN_REGIONS,
      people:[
        { n:'Miguel de Cervantes', e:'Siglo de Oro · 1547–1616', img:'portraits/cervantes.jpg', d:'Autor de Don Quijote de la Mancha, obra cumbre de la lengua castellana.' },
        { n:'Rodrigo Díaz (El Cid)', e:'Edad Media · s. XI', img:'portraits/elcid.jpg', d:'Figura histórica y protagonista del Cantar de Mio Cid.' },
        { n:'Isabel la Católica', e:'1492 · Reyes Católicos', img:'portraits/isabel.jpg', d:'Protagonista clave en la unión dinástica de los reinos y la Edad Moderna.' },
      ],
    },
    {
      code:'PA', flag:'🇵🇦', name:'Panamá', sub:'MEDUCA · 13 territorios', ok:true,
      mapTitle:'Panamá · 10 Provincias + 3 Comarcas', vb:'0 0 530 300', regions:PANAMA_REGIONS,
      people:[
        { n:'Justo Arosemena', e:'s. XIX [POR CONFIRMAR]', img:'portraits/arosemena.jpg', d:'Jurista y pensador clave en la identidad y autonomía panameña.' },
        { n:'Reina Torres de Araúz', e:'s. XX [POR CONFIRMAR]', img:'portraits/torres.jpg', d:'Antropóloga pionera en la protección del patrimonio cultural.' },
        { n:'Vasco Núñez de Balboa', e:'1513 [POR CONFIRMAR]', img:'portraits/balboa.jpg', d:'Explorador histórico asociado al avistamiento del Mar del Sur.' },
      ],
    },
    {
      code:'HN', flag:'🇭🇳', name:'Honduras', sub:'SE [POR CONFIRMAR]', ok:false,
      mapTitle:'Honduras · Regiones y departamentos', vb:'0 0 530 300',
      regions:[
        {id:'cop',name:'Copán y Occidente',short:'COP',fill:'#5EEAD4',pts:'44,122 122,110 132,196 58,184',lx:88,ly:156,cap:'Santa Rosa de Copán',geo:'Montañas occidentales y parque maya.',hist:'Ruinas de Copán y escritura jeroglífica.'},
        {id:'cor',name:'Cortés y Valle de Sula',short:'COR',fill:'#38BDF8',pts:'124,96 202,94 198,158 128,156',lx:164,ly:128,cap:'San Pedro Sula',geo:'Valle industrial y costa caribeña.',hist:'Motor económico y puerto norte.'},
        {id:'bah',name:'Islas de la Bahía',short:'BAY',fill:'#67E8F9',pts:'228,46 312,42 308,74 226,76',lx:268,ly:61,cap:'Roatán',geo:'Arrecife mesoamericano.',hist:'Herencia insular y marítima.'},
        {id:'atl',name:'Atlántida y Colón',short:'ATL',fill:'#2DD4BF',pts:'204,94 358,100 348,144 202,146',lx:278,ly:122,cap:'La Ceiba / Trujillo',geo:'Litoral caribeño y selva tropical.',hist:'Historia costera y parques nacionales.'},
        {id:'fmz',name:'Francisco Morazán y Centro',short:'FMZ',fill:'#FCD34D',pts:'136,158 242,158 238,228 148,226',lx:190,ly:192,cap:'Tegucigalpa',geo:'Meseta montañosa central.',hist:'Capital política y educativa del país.'},
        {id:'ola',name:'Olancho',short:'OLA',fill:'#99F6E4',pts:'244,146 368,148 352,226 242,220',lx:304,ly:184,cap:'Juticalpa',geo:'El departamento más extenso de Honduras.',hist:'Tradición ganadera y literaria.'},
        {id:'mos',name:'Gracias a Dios (La Mosquitia)',short:'MOS',fill:'#5EEAD4',pts:'360,104 468,146 426,204 354,198',lx:408,ly:156,cap:'Puerto Lempira',geo:'Reserva de la Biósfera del Río Plátano.',hist:'Naturaleza virgen y mayordomía.'},
        {id:'sur',name:'Valle y Choluteca',short:'SUR',fill:'#FDBA74',pts:'142,228 244,230 228,274 156,268',lx:192,ly:250,cap:'Choluteca',geo:'Golfo de Fonseca en el Pacífico.',hist:'Comercio del sur y patrimonio.'},
      ],
      people:[
        { n:'Lempira', e:'s. XVI [POR CONFIRMAR]', img:null, d:'Líder histórico símbolo de valentía.' },
        { n:'Ramón Rosa', e:'s. XIX [POR CONFIRMAR]', img:null, d:'Educador clave en la reforma educativa hondureña.' },
        { n:'Visitación Padilla', e:'s. XX [POR CONFIRMAR]', img:null, d:'Maestra y referente cívico.' },
      ],
    },
    {
      code:'CO', flag:'🇨🇴', name:'Colombia', sub:'MEN [POR CONFIRMAR]', ok:false,
      mapTitle:'Colombia · 6 Regiones Naturales', vb:'0 0 530 330',
      regions:[
        {id:'ins',name:'Región Insular (San Andrés)',short:'INS',fill:'#67E8F9',pts:'86,44 162,44 162,76 86,76',lx:124,ly:63,cap:'San Andrés',geo:'Archipiélago caribeño.',hist:'Herencia raizal y bilingüe.'},
        {id:'car',name:'Región Caribe',short:'CAR',fill:'#5EEAD4',pts:'186,42 328,50 310,114 182,110',lx:252,ly:80,cap:'Barranquilla / Cartagena',geo:'Costa caribeña y Sierra Nevada.',hist:'Murallas históricas, puertos y literatura.'},
        {id:'pac',name:'Región Pacífica',short:'PAC',fill:'#38BDF8',pts:'142,112 204,116 196,246 132,226',lx:168,ly:180,cap:'Quibdó / Buenaventura',geo:'Selva húmeda tropical y costa del Pacífico.',hist:'Riqueza musical y biodiversidad.'},
        {id:'and',name:'Región Andina',short:'AND',fill:'#FCD34D',pts:'206,112 312,118 296,242 200,240',lx:256,ly:178,cap:'Bogotá / Medellín / Cali',geo:'Tres cordilleras andinas y pisos térmicos.',hist:'Expedición Botánica y centro literario.'},
        {id:'ori',name:'Región Orinoquía',short:'ORI',fill:'#99F6E4',pts:'314,122 442,142 424,210 304,202',lx:372,ly:168,cap:'Villavicencio',geo:'Llanuras orientales.',hist:'Cultura llanera y tradición oral.'},
        {id:'ama',name:'Región Amazonía',short:'AMA',fill:'#2DD4BF',pts:'212,244 416,214 388,298 258,312',lx:314,ly:268,cap:'Leticia',geo:'Selva tropical del sur.',hist:'Mayordomía del pulmón verde.'},
      ],
      people:[
        { n:'Policarpa Salavarrieta', e:'s. XIX [POR CONFIRMAR]', img:null, d:'Heroína de la independencia.' },
        { n:'José Celestino Mutis', e:'s. XVIII [POR CONFIRMAR]', img:null, d:'Director de la Real Expedición Botánica.' },
        { n:'Rafael Pombo', e:'s. XIX [POR CONFIRMAR]', img:null, d:'Poeta clásico de fábulas en español.' },
      ],
    },
    {
      code:'GT', flag:'🇬🇹', name:'Guatemala', sub:'MINEDUC [POR CONFIRMAR]', ok:false,
      mapTitle:'Guatemala · 8 Regiones Oficiales', vb:'0 0 530 330',
      regions:[
        {id:'pet',name:'Región VIII · Petén',short:'PET',fill:'#2DD4BF',pts:'206,36 336,36 340,148 202,146',lx:272,ly:94,cap:'Flores / Tikal',geo:'Selva tropical del norte.',hist:'Antiguas ciudades mayas como Tikal.'},
        {id:'nocc',name:'Región VII · Noroccidente',short:'NOCC',fill:'#7DD3FC',pts:'124,148 202,150 202,216 118,208',lx:162,ly:182,cap:'Huehuetenango / Quiché',geo:'Sierra de los Cuchumatanes.',hist:'Herencia cultural y lenguas mayas.'},
        {id:'ver',name:'Región II · Norte (Verapaces)',short:'VER',fill:'#5EEAD4',pts:'204,150 308,152 302,208 204,206',lx:254,ly:180,cap:'Cobán',geo:'Bosques nubosos y ríos cristalinos.',hist:'Biodiversidad y café.'},
        {id:'nori',name:'Región III · Nororiente',short:'NORI',fill:'#67E8F9',pts:'310,148 408,162 384,218 304,212',lx:352,ly:184,cap:'Izabal / Zacapa',geo:'Lago de Izabal y salida al Caribe.',hist:'Castillo de San Felipe y comercio.'},
        {id:'socc',name:'Región VI · Suroccidente',short:'SOCC',fill:'#99F6E4',pts:'118,210 218,216 206,286 118,266',lx:166,ly:248,cap:'Quetzaltenango / Sololá',geo:'Lago Atitlán y cadena volcánica.',hist:'Tejidos tradicionales y comercio.'},
        {id:'met',name:'Región I · Metropolitana',short:'MET',fill:'#FCD34D',pts:'220,210 280,210 276,252 218,250',lx:248,ly:232,cap:'Ciudad de Guatemala',geo:'Valle central y centro educativo.',hist:'Capital histórica del país.'},
        {id:'cen',name:'Región V · Central',short:'CEN',fill:'#FDBA74',pts:'216,252 292,254 282,298 208,292',lx:248,ly:276,cap:'Antigua Guatemala',geo:'Volcanes de Agua, Fuego y Acatenango.',hist:'Arquitectura colonial y patrimonio.'},
        {id:'sori',name:'Región IV · Suroriente',short:'SORI',fill:'#BAE6FD',pts:'284,216 378,220 356,286 286,282',lx:328,ly:252,cap:'Jutiapa / Jalapa',geo:'Valles y frontera suroriental.',hist:'Rutas comerciales centroamericanas.'},
      ],
      people:[
        { n:'Rafael Landívar', e:'s. XVIII [POR CONFIRMAR]', img:null, d:'Poeta guatemalteco que celebró su tierra.' },
        { n:'Dolores Bedoya', e:'1821 [POR CONFIRMAR]', img:null, d:'Memoria histórica de independencia.' },
        { n:'Tecún Umán', e:'s. XVI [POR CONFIRMAR]', img:null, d:'Figura emblemática histórica.' },
      ],
    },
    {
      code:'MX', flag:'🇲🇽', name:'México', sub:'SEP [POR CONFIRMAR]', ok:false,
      mapTitle:'México · 8 Regiones', vb:'0 0 530 330',
      regions:[
        {id:'no',name:'Noroeste',short:'NO',fill:'#7DD3FC',pts:'34,54 172,58 176,142 82,168 48,112',lx:112,ly:106,cap:'Hermosillo / Tijuana',geo:'Desierto de Sonora y Mar de Cortés.',hist:'Rutas misionales y desarrollo agrícola.'},
        {id:'ne',name:'Noreste',short:'NE',fill:'#5EEAD4',pts:'176,58 318,74 306,154 180,144',lx:244,ly:108,cap:'Monterrey / Chihuahua',geo:'Sierra Madre Oriental y norte.',hist:'Historia minera e industrial.'},
        {id:'occ',name:'Occidente',short:'OCC',fill:'#99F6E4',pts:'142,148 232,158 228,228 164,224',lx:188,ly:192,cap:'Guadalajara / Morelia',geo:'Volcanes, costas y lago de Chapala.',hist:'Tradición artística y arquitectónica.'},
        {id:'baj',name:'Bajío',short:'BAJ',fill:'#BAE6FD',pts:'226,146 296,152 290,206 226,202',lx:260,ly:176,cap:'Querétaro / Guanajuato',geo:'Valles centrales históricos.',hist:'Cuna de la independencia de 1810.'},
        {id:'cen',name:'Centro',short:'CEN',fill:'#FCD34D',pts:'268,204 338,206 334,252 264,250',lx:300,ly:228,cap:'Ciudad de México',geo:'Altiplano central y volcanes.',hist:'Tenochtitlán, Nueva España y Sor Juana.'},
        {id:'gol',name:'Golfo',short:'GOL',fill:'#2DD4BF',pts:'314,158 378,204 372,248 336,244 308,198',lx:342,ly:206,cap:'Xalapa / Villahermosa',geo:'Llanuras del Golfo y ríos caudalosos.',hist:'Culturas olmecas y puerto histórico.'},
        {id:'sur',name:'Sur-Pacífico',short:'SUR',fill:'#FDBA74',pts:'224,230 338,252 388,286 244,274',lx:304,ly:268,cap:'Oaxaca / Tuxtla',geo:'Sierra Madre del Sur.',hist:'Herencia zapoteca, mixteca y artes.'},
        {id:'yuc',name:'Península de Yucatán',short:'YUC',fill:'#38BDF8',pts:'382,216 488,188 494,252 406,272',lx:442,ly:230,cap:'Mérida / Campeche',geo:'Suelo calizo, cenotes y Caribe.',hist:'Civilización maya y patrimonio mundial.'},
      ],
      people:[
        { n:'Sor Juana Inés de la Cruz', e:'s. XVII [POR CONFIRMAR]', img:null, d:'Cumbre de la literatura en lengua española.' },
        { n:'Benito Juárez', e:'s. XIX [POR CONFIRMAR]', img:null, d:'Figura central del México institucional.' },
        { n:'José María Morelos', e:'1810–1815 [POR CONFIRMAR]', img:null, d:'Líder histórico y escritor cívico.' },
      ],
    },
    {
      code:'US', flag:'🇺🇸', name:'Estados Unidos', sub:'Florida / Regiones', ok:true,
      mapTitle:'Estados Unidos · Regiones y Florida', vb:'0 0 530 310',
      regions:[
        {id:'fl',name:'Florida (Sede Chanak)',short:'FL',fill:'#FCD34D',pts:'366,226 420,226 436,286 410,290 388,252 362,248',lx:402,ly:256,cap:'Tallahassee / St. Cloud',geo:'Península subtropical entre el Golfo y el Atlántico.',hist:'Historia de Florida, educación cívica y sede de Chanak International Academy.'},
        {id:'se',name:'Sureste',short:'SE',fill:'#5EEAD4',pts:'302,162 414,158 420,226 306,226',lx:360,ly:194,cap:'Atlanta / Charleston',geo:'Apalaches del sur y llanura costera.',hist:'Herencia cívica y cultural del sur estadounidense.'},
        {id:'ne',name:'Noreste',short:'NE',fill:'#38BDF8',pts:'388,58 478,44 468,128 386,136',lx:432,ly:94,cap:'Boston / Nueva York / D.C.',geo:'Costa atlántica norte.',hist:'Fundación constitucional y primeras instituciones.'},
        {id:'mw',name:'Medio Oeste',short:'MW',fill:'#99F6E4',pts:'238,76 382,78 384,158 242,158',lx:312,ly:118,cap:'Chicago / Minneapolis',geo:'Grandes Lagos y praderas centrales.',hist:'Corazón agrícola e industrial.'},
        {id:'sw',name:'Suroeste',short:'SW',fill:'#FDBA74',pts:'124,148 302,158 294,254 146,232',lx:214,ly:204,cap:'Austin / Phoenix',geo:'Desiertos, mesetas y frontera sur.',hist:'Fuerte encuentro entre cultura hispana y anglosajona.'},
        {id:'w',name:'Oeste y Pacífico',short:'W',fill:'#7DD3FC',pts:'54,54 236,68 238,154 122,150 64,194',lx:144,ly:114,cap:'Los Ángeles / Seattle',geo:'Montañas Rocosas y costa del Pacífico.',hist:'Innovación tecnológica y diversidad cultural.'},
      ],
      people:[
        { n:'George Washington', e:'1732–1799 [POR CONFIRMAR]', img:null, d:'Primer presidente y referente cívico estadounidense.' },
        { n:'Harriet Tubman', e:'s. XIX [POR CONFIRMAR]', img:null, d:'Ejemplo histórico de valentía y servicio al prójimo.' },
        { n:'Frederick Douglass', e:'s. XIX [POR CONFIRMAR]', img:null, d:'Orador, escritor y defensor de la dignidad humana.' },
      ],
    },
    {
      code:'DO', flag:'🇩🇴', name:'Rep. Dominicana', sub:'MINERD [POR CONFIRMAR]', ok:false,
      mapTitle:'República Dominicana · Regiones', vb:'0 0 530 280',
      regions:[
        {id:'cib',name:'Cibao Norte y Central',short:'CIB',fill:'#5EEAD4',pts:'96,68 296,64 288,128 92,134',lx:192,ly:100,cap:'Santiago de los Caballeros',geo:'Valle del Cibao y Cordillera Central.',hist:'Cultura agrícola, música e historia.'},
        {id:'oz',name:'Ozama / Santo Domingo',short:'SDQ',fill:'#FCD34D',pts:'252,130 338,128 332,196 244,192',lx:290,ly:162,cap:'Santo Domingo',geo:'Costa sur caribeña.',hist:'Primera ciudad fundada en América (Zona Colonial).'},
        {id:'este',name:'Región Este',short:'EST',fill:'#38BDF8',pts:'340,122 448,136 436,204 334,196',lx:390,ly:162,cap:'La Romana / Higüey',geo:'Litoral atlántico y caribeño oriental.',hist:'Turismo sostenible y patrimonio.'},
        {id:'sur',name:'Región Sur',short:'SUR',fill:'#99F6E4',pts:'92,136 248,134 242,224 118,228',lx:172,ly:180,cap:'Barahona / Azua',geo:'Sierra de Bahoruco y lago Enriquillo.',hist:'Biodiversidad única del Caribe.'},
      ],
      people:[
        { n:'Juan Pablo Duarte', e:'s. XIX [POR CONFIRMAR]', img:null, d:'Padre de la Patria y defensor de la libertad dominicana.' },
        { n:'Salomé Ureña', e:'s. XIX [POR CONFIRMAR]', img:null, d:'Poeta y educadora pionera.' },
        { n:'Francisco del Rosario Sánchez', e:'s. XIX [POR CONFIRMAR]', img:null, d:'Líder clave en la independencia nacional.' },
      ],
    },
    {
      code:'PE', flag:'🇵🇪', name:'Perú', sub:'MINEDU [POR CONFIRMAR]', ok:false,
      mapTitle:'Perú · Costa, Sierra y Selva', vb:'0 0 530 340',
      regions:[
        {id:'cn',name:'Costa Norte',short:'CN',fill:'#67E8F9',pts:'124,96 206,82 222,166 154,186',lx:176,ly:134,cap:'Trujillo / Piura',geo:'Desierto costero y valles fértiles.',hist:'Culturas Moche y Chimú.'},
        {id:'cc',name:'Costa Centro (Lima)',short:'LIM',fill:'#FCD34D',pts:'156,188 228,168 258,246 196,262',lx:210,ly:216,cap:'Lima',geo:'Costa del Pacífico central.',hist:'Capital histórica del virreinato y república.'},
        {id:'cs',name:'Costa Sur',short:'CS',fill:'#FDBA74',pts:'198,264 274,248 318,308 242,316',lx:260,ly:286,cap:'Arequipa / Ica',geo:'Valles volcánicos y desierto.',hist:'Arquitectura colonial y gastronomía.'},
        {id:'sie',name:'Sierra Andina (Cusco)',short:'SIE',fill:'#5EEAD4',pts:'208,82 292,102 346,272 260,248 224,166',lx:274,ly:184,cap:'Cusco / Puno',geo:'Cordillera de los Andes y lago Titicaca.',hist:'Imperio inca y Machu Picchu.'},
        {id:'sel',name:'Selva Amazónica',short:'SEL',fill:'#2DD4BF',pts:'238,38 394,88 386,256 312,216 274,102',lx:328,ly:136,cap:'Iquitos / Pucallpa',geo:'Amazonía peruana y ríos navegables.',hist:'Enorme biodiversidad y mayordomía.'},
      ],
      people:[
        { n:'Inca Garcilaso de la Vega', e:'s. XVI–XVII [POR CONFIRMAR]', img:null, d:'Cronista y escritor puente entre dos culturas.' },
        { n:'César Vallejo', e:'s. XX [POR CONFIRMAR]', img:null, d:'Uno de los poetas más influyentes en español.' },
        { n:'María Parado de Bellido', e:'s. XIX [POR CONFIRMAR]', img:null, d:'Heroína de la independencia del Perú.' },
      ],
    },
  ];

  const SPHERES = [
    { code:'AM1', name:'Familia', desc:'Honrar el hogar, los orígenes y la historia familiar dentro de la comunidad.' },
    { code:'AM2', name:'Educación', desc:'Aprender la lengua, la lectura y el pensamiento crítico con excelencia.' },
    { code:'AM3', name:'Economía', desc:'Comprender el trabajo, los recursos y la mayordomía en el propio país.' },
    { code:'AM4', name:'Gobierno', desc:'Conocer la historia cívica, las leyes y el deber ciudadano responsable.' },
    { code:'AM5', name:'Medios', desc:'Comunicar con verdad y claridad usando la lengua local de manera ética.' },
    { code:'AM6', name:'Artes', desc:'Valorar la literatura, la música, la arquitectura y la cultura del territorio.' },
    { code:'AM7', name:'Ciencia y Tecnología', desc:'Estudiar la geografía, la naturaleza y la innovación para servir al prójimo.' },
  ];

  const st = { c: 0, tab: 'map', reg: 9, lang: 'es' };

  function render() {
    const mount = document.getElementById('atlas-panel');
    if (!mount) return;
    const country = COUNTRIES[st.c];
    if (st.reg >= country.regions.length) st.reg = 0;
    const rg = country.regions[st.reg];

    let body = '';
    if (st.tab === 'map') {
      body = `
        <div class="atlas-map-grid">
          <div class="atlas-canvas">
            <div class="atlas-canvas-top">
              <span>${country.mapTitle}</span>
              <span class="atlas-pill">${country.regions.length} territorios clicables</span>
            </div>
            <svg viewBox="${country.vb}" role="img" aria-label="${country.mapTitle}">
              ${country.regions.map((x, i) => `<polygon class="atlas-poly ${i === st.reg ? 'active' : ''}" data-r="${i}" points="${x.pts}" fill="${x.fill}"></polygon>`).join('')}
              ${country.regions.map((x, i) => `<text class="atlas-lbl ${i === st.reg ? 'active' : ''}" x="${x.lx}" y="${x.ly}" font-size="${country.regions.length > 15 ? 10 : 11}">${x.short}</text>`).join('')}
            </svg>
            <div class="atlas-chips">
              ${country.regions.map((x, i) => `<button type="button" class="atlas-chip ${i === st.reg ? 'active' : ''}" data-r="${i}">${x.name}</button>`).join('')}
            </div>
          </div>
          <div class="atlas-info">
            <div>
              <span class="atlas-eyebrow">📍 ${country.flag} ${country.name}</span>
              <h4>${rg.name}</h4>
              <div class="atlas-card-box">
                <div><strong>Capital / Referente:</strong> ${rg.cap}</div>
                <div><strong>Geografía:</strong> ${rg.geo}</div>
                <div><strong>Historia y cultura:</strong> ${rg.hist}</div>
              </div>
            </div>
            <p style="font-size:12px;color:#526071;margin:0;">Mapa independiente del grado: explorable desde P1 hasta BACH2 sin alterar las lecciones del curso.</p>
          </div>
        </div>`;
    } else if (st.tab === 'people') {
      body = `
        <div class="atlas-portraits">
          ${country.people.map((p) => `
            <article class="atlas-pcard">
              <div class="atlas-pimg">
                ${p.img
                  ? `<img src="${p.img}" alt="Retrato de ${p.n}">`
                  : `<div style="padding:18px;text-align:center;"><span class="atlas-eyebrow">Retrato en preparación</span><h4 style="margin:6px 0 4px;">${p.n}</h4><p style="font-size:12px;color:#526071;margin:0;">Se añadirá retrato histórico real al completar este país.</p></div>`}
              </div>
              <div class="atlas-pbody">
                <span class="atlas-pera">${p.e}</span>
                <h4>${p.n}</h4>
                <p>${p.d}</p>
              </div>
            </article>`).join('')}
        </div>`;
    } else if (st.tab === 'why') {
      const en = st.lang === 'en';
      body = `
        <div class="atlas-why-banner">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:8px;">
            <strong style="font-size:16px;">${en ? 'Your country, your sphere of influence' : 'Tu país, tu ámbito de influencia'}</strong>
            <div style="display:inline-flex;gap:4px;background:rgba(255,255,255,0.85);padding:3px;border-radius:999px;border:1px solid #F59E0B;">
              <button type="button" data-alang="es" style="border:0;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:800;cursor:pointer;background:${!en ? '#B45309' : 'transparent'};color:${!en ? '#fff' : '#78350F'};">ES</button>
              <button type="button" data-alang="en" style="border:0;border-radius:999px;padding:3px 10px;font-size:11px;font-weight:800;cursor:pointer;background:${en ? '#B45309' : 'transparent'};color:${en ? '#fff' : '#78350F'};">EN</button>
            </div>
          </div>
          ${en ? `
            <p style="margin:0 0 8px;">God placed us in a specific place and time (<em>Acts 17:26</em>). This unit invites you to look at your country's history, culture and society as a servant: where does it need light, truth and service?</p>
            <p style="margin:0 0 8px;">The seven spheres (family, education, economy, government, media, arts, and science and technology) are the places where a society is shaped. In each assignment you will choose one, study it in your country and propose a concrete action by which you could serve there.</p>
            <p style="margin:0;">Jesus said, “Ye are the light of the world” (<em>Matthew 5:14</em>). A light is not hidden: it is set where it is needed.</p>
          ` : `
            <p style="margin:0 0 8px;">Dios nos puso en un lugar y en un tiempo concretos (<em>Hechos 17:26</em>). Esta unidad te invita a mirar la historia, la cultura y la sociedad de tu país con ojos de siervo: ¿dónde necesita luz, verdad y servicio?</p>
            <p style="margin:0 0 8px;">Los siete ámbitos (familia, educación, economía, gobierno, medios, artes, y ciencia y tecnología) son los espacios donde una sociedad se forma. En cada trabajo elegirás uno, lo estudiarás en tu país y propondrás una acción concreta con la que tú podrías servir en él.</p>
            <p style="margin:0;">Jesús dijo: «Vosotros sois la luz del mundo» (<em>Mateo 5:14</em>). La luz no se esconde: se pone donde hace falta.</p>
          `}
        </div>
        <div class="atlas-spheres">
          ${SPHERES.map((s) => `
            <div class="atlas-sphere">
              <span class="am-code">${s.code} · Ámbito de Influencia</span>
              <h5>${s.name}</h5>
              <p>${s.desc}</p>
            </div>`).join('')}
        </div>`;
    } else {
      body = `
        <div class="atlas-why-banner" style="background:linear-gradient(135deg,#E3F4F1 0%,#F0FDFA 100%);border-color:#0F766E;border-left-color:#0B5B55;color:#0F2928;">
          <strong>Una sola evaluación oficial para Extensión Local: Rúbrica 30 / 40 / 30</strong><br>
          No hay dos notas separadas. Toda unidad se califica con esta única rúbrica (dominio <strong>≥ 80 %</strong>; si es menor, segunda oportunidad con retroalimentación). Si el estudiante además asiste a un colegio local, su boletín oficial solo se archiva como respaldo aparte — <strong>no cambia ni sustituye</strong> esta evaluación.
        </div>
        <div class="atlas-rubric-grid">
          <div class="atlas-rcard">
            <span class="atlas-rweight">30 %</span>
            <h4>Saber del territorio y la lengua</h4>
            <p>Precisión histórica, geográfica y lingüística; uso correcto del vocabulario local y comprensión de mapas o fuentes.</p>
          </div>
          <div class="atlas-rcard">
            <span class="atlas-rweight">40 %</span>
            <h4>Oficio del entregable</h4>
            <p>Trabajo escrito a mano en cuaderno u hojas físicas (anti copy-paste), orden, fuentes citadas, esfuerzo y originalidad.</p>
          </div>
          <div class="atlas-rcard">
            <span class="atlas-rweight">30 %</span>
            <h4>Raíz, comunidad y fe</h4>
            <p>Conexión con su comunidad, sus raíces y la cosmovisión bíblica (Daniel + Lucas 2:52 · NTV / KJV [REVISAR BIBLIA]).</p>
          </div>
        </div>
        <p style="font-size:12px;color:#526071;margin:12px 0 0;">Nota: <strong>Life Skills</strong> es otro bloque distinto (Bloque C · 20 %), con su propia evaluación. Aquí en <strong>Extensión Local (Bloque B · 20 %)</strong> siempre rige <strong>30 / 40 / 30</strong>.</p>`;
    }

    mount.innerHTML = `
      <section class="atlas-shell">
        <div class="atlas-head">
          <div>
            <span class="atlas-eyebrow">Atlas Interactivo · Independiente del grado</span>
            <h3>Explora países, regiones y personajes reales</h3>
            <p>Toca un país para abrir su mapa territorial completo y sus retratos históricos. Todas las lecciones, cápsulas y tareas siguen abajo intactas.</p>
          </div>
        </div>
        <div class="atlas-countries">
          ${COUNTRIES.map((x, i) => `
            <button type="button" class="atlas-cbtn ${i === st.c ? 'active' : ''}" data-c="${i}">
              <span class="atlas-cflag">${x.flag}</span>
              <span>
                <span class="atlas-cname">${x.name}</span>
                <span class="atlas-csub ${x.ok ? 'ok' : ''}">${x.sub}</span>
              </span>
            </button>`).join('')}
        </div>
        <div class="atlas-tabs">
          <button type="button" class="atlas-tab ${st.tab === 'map' ? 'active' : ''}" data-tab="map">🗺️ Mapa territorial completo</button>
          <button type="button" class="atlas-tab ${st.tab === 'people' ? 'active' : ''}" data-tab="people">🖼️ Retratos históricos</button>
          <button type="button" class="atlas-tab ${st.tab === 'why' ? 'active' : ''}" data-tab="why">🧭 Por qué y 7 Ámbitos</button>
          <button type="button" class="atlas-tab ${st.tab === 'rubric' ? 'active' : ''}" data-tab="rubric">📏 Rúbrica 30 / 40 / 30</button>
        </div>
        ${body}
      </section>`;

    mount.querySelectorAll('[data-c]').forEach((b) => {
      b.onclick = () => { st.c = Number(b.dataset.c); st.reg = st.c === 0 ? 9 : st.c === 1 ? 9 : 0; render(); };
    });
    mount.querySelectorAll('[data-tab]').forEach((b) => {
      b.onclick = () => { st.tab = b.dataset.tab; render(); };
    });
    mount.querySelectorAll('[data-r]').forEach((el) => {
      el.onclick = () => { st.reg = Number(el.dataset.r); render(); };
    });
    mount.querySelectorAll('[data-alang]').forEach((b) => {
      b.onclick = () => { st.lang = b.dataset.alang; render(); };
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
