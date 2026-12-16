// Funciones compartidas: cálculos de notas, análisis y Excel.
const FX=(()=>{
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=ts=>ts?new Date(ts).toLocaleString('es-ES',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'';
const MAXT=(window.CURSO&&CURSO.maxTries)||3, passPct=()=>+(window.CURSO&&CURSO.pass)||70;
function totals(mods){const M=Object.values(mods||{});let score=0,total=0;M.forEach(m=>{score+=+m.score||0;total+=+m.total||0});
  return {score,total,pct:total?Math.round(score/total*100):0,passedTests:M.filter(m=>m.passed).length,doneTests:M.filter(m=>m.passed||m.tries>=MAXT).length}}
// Intentos de un test: los nuevos guardan hist; los antiguos solo primero y último.
function attempts(m){if(m.hist&&m.hist.length)return m.hist;const a=[];if(m.first&&m.tries>1)a.push({n:1,answers:m.first,pct:null,at:null});if(m.answers)a.push({n:m.tries||1,answers:m.answers,pct:m.pct,at:m.at});return a}
function analysis(rows){
  const Q={},T={};
  rows.forEach(r=>Object.entries(r.mods||{}).forEach(([mt,m])=>{
    const t=T[mt]||(T[mt]={title:mt,n:0,first:0,passed:0,tries:0,pct:0});
    t.n++;t.tries+=+m.tries||0;if(m.passed)t.passed++;
    const A=attempts(m),f=(A[0]&&A[0].answers)||[];const fs=f.filter(a=>a.ok).length;t.pct+=f.length?fs/f.length*100:0;if(f.length&&fs/f.length*100>=passPct())t.first++;
    f.forEach(a=>{const k=mt+'|'+a.q,x=Q[k]||(Q[k]={mod:mt,q:a.q,correct:a.correct,n:0,wrong:0,picks:{}});x.n++;if(!a.ok){x.wrong++;x.picks[a.given]=(x.picks[a.given]||0)+1}});
  }));
  const qs=Object.values(Q).map(x=>({...x,rate:x.n?Math.round(x.wrong/x.n*100):0,top:Object.entries(x.picks).sort((a,b)=>b[1]-a[1])[0]?.[0]||''})).sort((a,b)=>b.rate-a.rate||b.n-a.n);
  const ts=Object.values(T).map(t=>({...t,avg:t.n?Math.round(t.pct/t.n):0,firstRate:t.n?Math.round(t.first/t.n*100):0,avgTries:t.n?(t.tries/t.n).toFixed(1):'0'})).sort((a,b)=>a.avg-b.avg);
  return {qs,ts};
}
// ---- Excel (.xlsx) sin librerías: un zip sin comprimir con hojas de texto ----
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
const crc32=u=>{let c=0xFFFFFFFF;for(let i=0;i<u.length;i++)c=CRC[(c^u[i])&255]^(c>>>8);return (c^0xFFFFFFFF)>>>0};
function zip(files){
  const enc=new TextEncoder(),parts=[],cent=[];let off=0;
  const le=(n,b)=>{const a=new Uint8Array(b);for(let i=0;i<b;i++)a[i]=(n>>>(8*i))&255;return a};
  files.forEach(f=>{const name=enc.encode(f.name),data=enc.encode(f.text),crc=crc32(data);
    const head=[le(0x04034b50,4),le(20,2),le(0x0800,2),le(0,2),le(0,2),le(0,2),le(crc,4),le(data.length,4),le(data.length,4),le(name.length,2),le(0,2),name];
    const hl=head.reduce((a,b)=>a+b.length,0);parts.push(...head,data);
    cent.push(le(0x02014b50,4),le(20,2),le(20,2),le(0x0800,2),le(0,2),le(0,2),le(0,2),le(crc,4),le(data.length,4),le(data.length,4),le(name.length,2),le(0,2),le(0,2),le(0,2),le(0,2),le(0,4),le(off,4),name);
    off+=hl+data.length});
  const cl=cent.reduce((a,b)=>a+b.length,0);
  return new Blob([...parts,...cent,le(0x06054b50,4),le(0,2),le(0,2),le(files.length,2),le(files.length,2),le(cl,4),le(off,4),le(0,2)],{type:'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
}
const xe=v=>String(v??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,'');
const col=i=>{let s='';i++;while(i){const m=(i-1)%26;s=String.fromCharCode(65+m)+s;i=Math.floor((i-1)/26)}return s};
function sheet(rows,widths){
  const cols='<cols>'+widths.map((w,i)=>`<col min="${i+1}" max="${i+1}" width="${w}" customWidth="1"/>`).join('')+'</cols>';
  const body=rows.map((r,ri)=>`<row r="${ri+1}">${r.map((v0,ci)=>{const o=v0&&typeof v0==='object',v=o?v0.v:v0,ref=col(ci)+(ri+1),st=ri===0?' s="1"':o&&v0.s?` s="${v0.s}"`:'';return typeof v==='number'&&isFinite(v)?`<c r="${ref}"${st}><v>${v}</v></c>`:`<c r="${ref}" t="inlineStr"${st}><is><t xml:space="preserve">${xe(v)}</t></is></c>`}).join('')}</row>`).join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>${cols}<sheetData>${body}</sheetData><autoFilter ref="A1:${col(rows[0].length-1)}${rows.length}"/></worksheet>`;
}
function workbook(sheets){
  const files=[
    {name:'[Content_Types].xml',text:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>${sheets.map((_,i)=>`<Override PartName="/xl/worksheets/sheet${i+1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('')}</Types>`},
    {name:'_rels/.rels',text:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`},
    {name:'xl/workbook.xml',text:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${sheets.map((s,i)=>`<sheet name="${xe(s.name)}" sheetId="${i+1}" r:id="rId${i+1}"/>`).join('')}</sheets><definedNames>${sheets.map((s,i)=>`<definedName name="_xlnm._FilterDatabase" localSheetId="${i}" hidden="1">'${xe(s.name)}'!$A$1:$${col(s.rows[0].length-1)}$${s.rows.length}</definedName>`).join('')}</definedNames></workbook>`},
    {name:'xl/_rels/workbook.xml.rels',text:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${sheets.map((_,i)=>`<Relationship Id="rId${i+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i+1}.xml"/>`).join('')}<Relationship Id="rId${sheets.length+1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`},
    {name:'xl/styles.xml',text:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><sz val="11"/><color rgb="FF9C1C0E"/><name val="Calibri"/></font></fonts><fills count="5"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE63A26"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFBDAD6"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE3F2E1"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="4"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="0" fontId="2" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="0" fontId="0" fillId="4" borderId="0" xfId="0" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`},
    ...sheets.map((s,i)=>({name:`xl/worksheets/sheet${i+1}.xml`,text:sheet(s.rows,s.widths)}))];
  return zip(files);
}
return {esc,fmt,MAXT,passPct,totals,analysis,workbook,attempts};
})();
