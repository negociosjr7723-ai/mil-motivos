const FIESTA=['Fecha del evento: ___','Lugar y hora de entrega: ___','Días de alquiler: ___'];
window.NEGOCIO={nombre:'Mil Motivos',lema:'Regalos · Belleza · Fiestas',ciudad:'Pasto',whatsapp:'573003032585',telefono:'',
direccion:'Calle 19 # 30-31, Las Cuadras, Pasto, Nariño',mapaEmbed:'',logo:'',video:'baner1.mp4',videoMovil:'',poster:'rosasrojas.jpg',fotos:['rosasrojas.jpg','banner2.svg','banner3.svg'],enviarFoto:false,promos:false,carrito:false,
efectos:{regalo:true},frase:'Cada detalle tiene su motivo',
redes:{instagram:'',facebook:'',tiktok:''},
horario:{texto:'Lunes a sábado: 9:00 a. m. – 7:00 p. m. · Domingos: 10:00 a. m. – 2:00 p. m.',abre:9,cierra:19},
kicker:'Regalos · Belleza · Fiestas',aviso:'Pedidos por WhatsApp · Alquiler de materiales para tus fiestas',tiendaKicker:'Nuestra tienda',
hero:{titulo:'Mil motivos para',acento:'regalar y celebrar',texto:'Perfumes, cremas, peluches, flores y todo para tus fiestas de cumpleaños. Elige lo que te guste y escríbenos por WhatsApp.'},
destacado:{t:'¿Fiesta de cumpleaños?',x:'Alquilamos sillas, mesas y materiales para tu evento. Cuéntanos la fecha y te cotizamos.',sec:'alquiler',b:'Ver alquiler'},
nosotros:{titulo:'Detalles que cuentan',resumen:'Cuéntales aquí en pocas líneas quiénes son y qué encuentran en la tienda.',texto:'Escribe aquí la historia de Mil Motivos: cómo empezó, qué productos ofrecen y qué quieres que sienta cada cliente al elegir un regalo o preparar una fiesta.',puntos:['Variedad','Regalos con cariño','Fiestas inolvidables'],
bloques:[{t:'Cómo empezamos',x:'Escribe aquí cómo nació la tienda.',foto:'ramo.svg'},{t:'Para tus celebraciones',x:'Cuenta cómo ayudan a organizar cumpleaños y qué materiales alquilan.',foto:'arco.svg'}]},
secciones:[
{id:'perfumes',n:'Perfumes',e:'🧴',foto:'perfume1.jpg',items:[
{n:'Perfume para dama',foto:'perfume2.jpg',d:'Fragancia floral y fresca.',p:85000,op:[{g:'Presentación',o:[['50 ml',0],['100 ml',35000]]}]},
{n:'Perfume para caballero',foto:'perfume3.jpg',d:'Fragancia fresca y elegante.',p:85000,op:[{g:'Presentación',o:[['50 ml',0],['100 ml',35000]]}]},
{n:'Colonia infantil',foto:'perfume4.jpg',d:'Suave y delicada.',p:38000},
{n:'Set de perfume',foto:'perfume5.jpg',d:'Perfume y crema para regalar.',p:120000,t:'Regalo'}]},
{id:'belleza',n:'Cremas y belleza',e:'💄',foto:'crema1.jpg',items:[
{n:'Crema hidratante corporal',foto:'crema2.jpg',d:'Para todo el cuerpo.',p:32000},
{n:'Crema facial',foto:'crema3.jpg',d:'Uso diario.',p:38000},
{n:'Labial',foto:'labial1.jpg',d:'Varios tonos.',p:18000,op:[{g:'Tono',o:[['Rosa',0],['Rojo',0],['Nude',0]]}]},
{n:'Set de belleza',foto:'labial2.jpg',d:'Kit para consentirse.',p:65000,t:'Regalo'}]},
{id:'peluches',n:'Peluches',e:'🧸',foto:'peluche2.jpg',items:[
{n:'Oso de peluche',foto:'peluche1.jpg',d:'Suave y abrazable.',p:45000,op:[{g:'Tamaño',o:[['Mediano',0],['Grande',40000]]}]},
{n:'Peluche con corazón',foto:'peluche2.jpg',d:'Ideal para dedicar.',p:38000,t:'Favorito'},
{n:'Peluche gigante',foto:'peluche3.jpg',d:'El regalo que sorprende.',p:120000},
{n:'Peluche con flores',foto:'peluche4.jpg',d:'Peluche y ramo pequeño.',p:70000,ask:['Fecha y hora de entrega: ___','Dirección y mensaje para la tarjeta: ___']}]},
{id:'flores',n:'Flores y detalles',e:'🌹',foto:'bouquet7.webp',ask:['Fecha y hora de entrega: ___','Dirección y mensaje para la tarjeta: ___'],items:[
{n:'Ramo de rosas',foto:'buquet1.webp',d:'Rosas con follaje y papel de regalo.',p:85000},
{n:'Arreglo floral',foto:'buquet2.webp',d:'Flores mixtas de temporada.',p:95000},
{n:'Caja sorpresa',foto:'caja8.webp',d:'Flores, chocolates y tarjeta.',p:110000,t:'Regalo'},
{n:'Globo con mensaje',foto:'caja9.webp',d:'Globo para dedicar.',p:15000}]},
{id:'alquiler',n:'Alquiler para fiestas',e:'🎈',foto:'arco.svg',ask:FIESTA,items:[
{n:'Silla',foto:'silla.svg',d:'Precio por unidad y por día.',p:1500},
{n:'Mesa',foto:'mesa.svg',d:'Precio por unidad y por día.',p:8000},
{n:'Mantel y decoración de mesa',foto:'mantel.svg',d:'Precio por mesa y por día.',p:12000},
{n:'Arco de globos',foto:'arco.svg',d:'Montaje para tu evento.',p:90000,t:'Popular'},
{n:'Kit de decoración de cumpleaños',foto:'kit.svg',d:'Globos, banderines y más.',p:120000}]}]};
