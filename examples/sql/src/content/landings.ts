type Pair={en:string;es:string};
const pair=(en:string,es:string):Pair=>({en,es});
export const COURSE_LANDING={eyebrow:pair("FORGEFRONT ACADEMY","ACADEMIA FORGEFRONT"),title:pair("SQL","SQL"),tagline:pair("Learn to ask clear questions of data.","Aprende a hacer preguntas claras a los datos."),quote:pair("Practice on a real database in each lesson.","Practica con una base de datos real en cada lección."),quoteBy:pair("ForgeFront Systems","ForgeFront Systems"),historyTitle:pair("Start here","Empieza aquí"),history:pair("Read data, filter rows, summarize results, and combine tables.","Lee datos, filtra filas, resume resultados y combina tablas."),cta:pair("Start SQL","Empezar SQL")};
export const COURSE_STATS={en:[],es:[]};
export function landingForModule(_id:string|null|undefined){return COURSE_LANDING;}
export function pickLocale<T extends Pair>(p:T,locale:string){return locale==="es"?p.es:p.en;}
