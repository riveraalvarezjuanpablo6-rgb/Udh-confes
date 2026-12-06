/* Datos ficticios de demostración. n = nombre, t = texto, l = me gusta, m = minutos desde su publicación. */
window.VOCES = window.VOCES || {};
VOCES.seed = [
  {n:'Chistofer',t:'Hay un chico en psicologia que salio con una anfitriona de portada del sol, lo curioso es que el menosprecia aquel lugar xdd',l:482,m:95},
  {n:'Hippie burger',t:'Me encantan los días lluviosos en los que no tengo que ir a ningún lado. Es el único momento en que el mundo me da permiso de bajar el ritmo.',l:356,m:340},
  {n:'Grinch con proposito',t:'Pregunta seria: ¿por qué las mejores ideas llegan en la ducha y desaparecen cuando encuentro una libreta?',l:301,m:28},
  {n:'Ercho',t:'Hoy le dije a alguien que lo extrañaba, sin esperar nada a cambio. Qué liberador es ser sincero.',l:274,m:1500},
  {n:'Mapache Sabio',t:'La vida es como una lenteja, la tomas o la dejas',l:233,m:610},
  {n:'Domingo',t:'Lunes.',l:219,m:3100},
  {n:'Crespusculo',t:'Mieldaaaa, mñn son los examenes.',l:187,m:180},
  {n:'Pablo',t:'Confieso que llevo tres semanas fingiendo que entiendo las clases de los lunes.',l:164,m:55},
  {n:'Diario trome',t:'Si alguien te escucha de verdad, sin mirar el celular, ya tienes más de lo que mucha gente tiene.',l:142,m:1200},
  {n:'Sacha',t:'Aprendí a tocar la guitarra a los 5 años. Suena horrible. Soy muy feliz.',l:128,m:12},
  {n:'Té Frío',t:'Te frio, por que ya mate la calentura con las de la facultad',l:96,m:420},
  {n:'WhatsApp',t:'Recordatorio: no tienes que responder al mensaje hoy. Mañana también existe.',l:88,m:8},
  {n:'Airpods',t:'Caminé sin audífonos por primera vez en años. Había pájaros. ¿Siempre estuvieron ahí?',l:61,m:2400},
  {n:'Portero de la UDH',t:'Mi sueldo es una miseria por las cosas que tengo y hago en la U, Hace unos dias encontre una billetera, y cuando ubique al dueño me dijo:  ya lo vote, te la regalo',l:34,m:4},
  {n:'Faro',t:'Nunca he visto el mar. Este año voy a verlo. Lo escribo aquí para que cuente(El rio cuenta como mar?).',l:19,m:2}
];
VOCES.names=[['Luciérnaga','Faro','Nube','Cometa','Eco','Brisa','Marea','Chispa','Búho','Niebla'],['Curiosa','Tranquilo','Nocturna','Errante','Soñador','Valiente','Distraída','Callado']];
VOCES.randomName=()=>{const[a,b]=VOCES.names,r=x=>x[Math.floor(Math.random()*x.length)];return r(a)+' '+r(b)};
