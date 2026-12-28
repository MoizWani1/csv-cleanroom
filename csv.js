(function(root,factory){if(typeof module==="object"&&module.exports)module.exports=factory();else root.CleanCSV=factory()})(typeof globalThis!=="undefined"?globalThis:this,function(){
"use strict";
function parse(text,separator=","){
 if(![",",";","\t"].includes(separator))throw Error("Unsupported delimiter.");
 text=String(text).replace(/^\uFEFF/,"");
 let rows=[], row=[], cell="", state="start", line=1, lastWasBreak=false;
 const field=()=>{row.push(cell);if(row.length>200)throw Error("Too many columns (max 200).");cell="";state="start"};
 const record=()=>{field();rows.push(row);if(rows.length>50001)throw Error("Too many records (max 50,000 data rows).");row=[]};
 const newline=i=>text[i]==="\r"&&text[i+1]==="\n"?2:1;
 for(let i=0;i<text.length;i++){const ch=text[i];lastWasBreak=false;
  if(state==="quoted"){if(ch==='"'){if(text[i+1]==='"'){cell+='"';i++}else state="closed"}else{cell+=ch;if(ch==="\n"||(ch==="\r"&&text[i+1]!=="\n"))line++}continue}
  if(ch===separator){field();continue}
  if(ch==="\r"||ch==="\n"){i+=newline(i)-1;record();line++;lastWasBreak=true;continue}
  if(state==="closed")throw Error("Unexpected character after quoted field at line "+line+".");
  if(ch==='"'){if(state!=="start")throw Error("Unexpected quote in unquoted field at line "+line+".");state="quoted";continue}
  cell+=ch;state="text";
 }
 if(state==="quoted")throw Error("Unclosed quoted field at line "+line+".");
 if(text.length&&!lastWasBreak)record();
 return rows;
}
function inspect(rows,header=true){const max=rows.reduce((m,r)=>Math.max(m,r.length),0);const source=header?rows.slice(1):rows;const headers=Array.from({length:max},(_,i)=>header?(rows[0]?.[i]||"Column "+(i+1)):"Column "+(i+1));return {headers,records:source.map(r=>Array.from({length:max},(_,i)=>r[i]??"")),ragged:source.filter(r=>r.length!==max).length}}
function isRisky(value){const s=String(value);return /^[\t\r\n]|^\s*[=+\-@\uff1d\uff0b\uff0d\uff20]/u.test(s)}
function safe(value){const s=String(value);return isRisky(s)?"'"+s:s}
function transform(records,options={}){
 const columns=options.columns??(records[0]||[]).map((_,i)=>i);
 let seen=new Set(),trimmed=0,blank=0,duplicates=0,risky=0,out=[];
 for(const rec of records){
  const next=columns.map(i=>{const s=String(rec[i]??"");const v=options.trim?s.trim():s;if(v!==s)trimmed++;return v});
  if(options.blanks&&next.every(v=>v.trim()==="")){blank++;continue}
  const key=JSON.stringify(options.dedupeKeys&&options.dedupeKeys.length?options.dedupeKeys.map(i=>{const v=String(rec[i]??"");return options.trim?v.trim():v}):next);
  if(options.dedupe&&seen.has(key)){duplicates++;continue}
  seen.add(key);for(const v of next)if(isRisky(v))risky++;
  out.push(next)
 }
 return {rows:out,trimmed,blank,duplicates,risky}
}
function serialize(rows,separator=",",protect=true){return rows.map(r=>r.map(v=>{let s=String(v??"");if(protect)s=safe(s);return '"'+s.replace(/"/g,'""')+'"'}).join(separator)).join("\r\n")+"\r\n"}
return {parse,inspect,transform,isRisky,safe,serialize}
});
