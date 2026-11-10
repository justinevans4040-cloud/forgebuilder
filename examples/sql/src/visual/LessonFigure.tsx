import {useState} from "react";
import initSqlJs from "sql.js";
import wasmUrl from "sql.js/dist/sql-wasm.wasm?url";
export function LessonFigure({locale}:{lessonId:string;blockType:string;locale:"en"|"es";compact?:boolean;hint?:string}){
 const [query,setQuery]=useState("SELECT name, department, salary FROM employees;");
 const [result,setResult]=useState("");
 async function run(){try {const SQL=await initSqlJs({locateFile:()=>wasmUrl}); const db=new SQL.Database(); db.run("CREATE TABLE employees (name TEXT, department TEXT, salary INTEGER, manager_id INTEGER); INSERT INTO employees VALUES ('Ada','Engineering',90000,NULL),('Luis','Sales',65000,1),('Mina','Engineering',80000,1),('Jo','Sales',72000,1); CREATE TABLE departments (name TEXT, city TEXT); INSERT INTO departments VALUES ('Engineering','Reno'),('Sales','Las Vegas');"); const r=db.exec(query); setResult(r.length ? [r[0]!.columns.join(' | '),...r[0]!.values.map(row=>row.map(v=>v===null?'NULL':String(v)).join(' | '))].join('\n') : 'OK'); db.close();} catch(e){setResult(String(e));}}
 return <section style={{padding:16,border:'1px solid #723',borderRadius:12}}><strong>{locale==='es'?'Laboratorio SQL real':'Live SQL practice'}</strong><p>{locale==='es'?'Consulta tablas de muestra. Cada ejecución empieza con datos nuevos.':'Query sample tables. Each run starts with fresh data.'}</p><textarea aria-label="SQL query" value={query} onChange={e=>setQuery(e.target.value)} style={{width:'100%',minHeight:110,color:'#fff',background:'#120909'}}/><button onClick={run}>{locale==='es'?'Ejecutar':'Run SQL'}</button><pre style={{whiteSpace:'pre-wrap'}}>{result}</pre></section>
}
