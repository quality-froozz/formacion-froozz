// Funciones compartidas: cálculos de notas, análisis y Excel.
const FX=(()=>{
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=ts=>ts?new Date(ts).toLocaleString('es-ES',{day:'2-digit',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'}):'';
const MAXT=(window.CURSO&&CURSO.maxTries)||3, passPct=()=>+(window.CURSO&&CURSO.pass)||70;
function totals(mods){const M=Object.values(mods||{});let score=0,total=0;M.forEach(m=>{score+=+m.score||0;total+=+m.total||0});
  return {score,total,pct:total?Math.round(score/total*100):0,passedTests:M.filter(m=>m.passed).length,doneTests:M.filter(m=>m.passed).length}}
const plusMonth=ts=>{const d=new Date(ts);d.setMonth(d.getMonth()+1);return d.getTime()};
// Si aprueba con más intentos del umbral, tiene que repetir esa formación en 1 mes.
const repetir=m=>m&&m.passed&&m.tries>MAXT?(m.repetir||plusMonth(m.at||Date.now())):null;
const day=ts=>ts?new Date(ts).toLocaleDateString('es-ES'):'';
// ¿Le toca este contenido a esta área? (areas: varias áreas; noTodas: no lo ve «Otros»)
const forArea=(m,area,C)=>{const L=m.areas||(m.area?[m.area]:null);if(!L)return true;if(L.includes(area))return true;return !m.noTodas&&!!(C&&C.areaTodas)&&area===C.areaTodas};
const dptFor=(area,C)=>((C&&C.modules)||[]).find(m=>m.dpt&&forArea(m,area,C)&&C.dpt&&C.dpt[m.dpt]);
const refTxt=r=>r&&r.codigo?`${r.codigo} · Rev. ${r.rev} · ${r.fecha}`:'';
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
    {name:'xl/styles.xml',text:`<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="3"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><color rgb="FFFFFFFF"/><name val="Calibri"/></font><font><sz val="11"/><color rgb="FF9C1C0E"/><name val="Calibri"/></font></fonts><fills count="6"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE63A26"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFBDAD6"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE3F2E1"/></patternFill></fill><fill><patternFill patternType="solid"><fgColor rgb="FFFFE2B8"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="5"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="0" fontId="2" fillId="3" borderId="0" xfId="0" applyFont="1" applyFill="1"/><xf numFmtId="0" fontId="0" fillId="4" borderId="0" xfId="0" applyFill="1"/><xf numFmtId="0" fontId="0" fillId="5" borderId="0" xfId="0" applyFill="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`},
    ...sheets.map((s,i)=>({name:`xl/worksheets/sheet${i+1}.xml`,text:sheet(s.rows,s.widths)}))];
  return zip(files);
}
// ---- Certificado de formación (lo usan el panel y la pantalla final del empleado) ----
function certHTML(rows,C,base){
  const CMt=t=>(C.modules||[]).find(m=>m.title===t),docOf=(r,t)=>{const m=r.mods[t],h=m&&m.hist&&m.hist[m.hist.length-1];return (h&&h.ref)||(r.refs||{})[t]||refTxt((CMt(t)||{}).ref)};
  const decl=C.declaracion||'';
  const page=r=>{
    const M=C.modules.filter(m=>forArea(m,r.area,C)&&!m.block&&(!r.soloPuesto||!!(m.area||m.areas)));
    const tr=M.map(m=>{const q=(m.questions||[]).length,x=r.mods[m.title];
      if(!q)return `<tr><td>${esc(m.title)}${(()=>{const d=esc((r.refs||{})[m.title]||refTxt(m.ref))||'—';return ` <span class="d">${d&&d!=="—"?`(${d})`:"&nbsp;"}</span>`})()}</td><td class="c">—</td><td class="c">—</td><td class="c">—</td><td>${m.kind==='info'?`<span class="no lr" style="background:#FFF4E0;color:#6b3f00">${esc(m.info||'Pendiente')}</span>`:m.kind==='doc'?'<span class="ok lr">He leído y entendido el documento</span>':'<span class="ok">Completado</span>'}</td></tr>`;
      if(!x)return `<tr><td>${esc(m.title)}${(()=>{const d=esc(refTxt(m.ref));return ` <span class="d">${d&&d!=="—"?`(${d})`:"&nbsp;"}</span>`})()}</td><td class="c">—</td><td class="c">0</td><td class="c">—</td><td><span class="no">Pendiente</span></td></tr>`;
      const rp=repetir(x);return `<tr><td>${esc(m.title)}${(()=>{const d=esc(docOf(r,m.title));return ` <span class="d">${d&&d!=="—"?`(${d})`:"&nbsp;"}</span>`})()}</td><td class="c"><b>${x.pct} %</b></td><td class="c">${x.tries}</td><td class="c">${attempts(x).map(a=>a.pct==null?'?':a.pct+'%').join(' → ')}</td><td><span class="${x.passed?'ok':'no'}">${x.passed?'Aprobado':'Pendiente'}</span>${rp?`<br><span class="rp">Repetir antes del ${day(rp)}</span>`:''}</td></tr>`}).join('');
    const T=Object.values(r.mods),ap=T.filter(m=>m.passed).length;
    return `<section class="page${M.length>11?' cmp':''}${M.length>14?' cmp2':''}">
    <table class="hd"><tr><td class="hl" rowspan="4"><img src="${base}img/logo.png" alt="Froozz"></td><td class="ht" rowspan="4">Registro de formación de bienvenida</td><td class="hc">Código: ${esc((C.registro||{}).codigo||'')}</td></tr><tr><td class="hc">Revisión: ${esc((C.registro||{}).rev||'')}</td></tr><tr><td class="hc">Fecha rev: ${esc((C.registro||{}).fecha||'')}</td></tr><tr><td class="hc">Página 1 de 1</td></tr></table>
    <div class="grid"><div><span>Nombre y apellidos${r.dni?' · DNI':''}</span><b>${esc(r.name)}${r.dni?' · '+esc(r.dni):''}</b></div><div><span>Área / puesto</span><b>${esc(r.area||'')}</b>${r.soloPuesto?`<br><small>Cambio de puesto (antes: ${esc((r.cambio||{}).area||'')}${(r.cambio||{}).firmado?', formación común firmada el '+esc(day(r.cambio.firmado)):''})</small>`:''}</div>
    <div><span>Inicio de la formación</span><b>${esc(fmt(r.started))}</b></div><div><span>Fin y firma</span><b>${esc(fmt(r.firmado))||'Sin firmar'}</b></div>
    <div><span>Resultado</span><b class="${r.status==='Aprobado'?'okt':'not'}">${esc(r.status)}</b></div><div><span>Tests aprobados</span><b>${ap} de ${T.length} · nota global ${esc(r.pct)} %</b></div></div>
    <table><thead><tr><th style="width:46%">Formación</th><th class="c">Nota final</th><th class="c">Intentos</th><th class="c">Nota por intento</th><th>Resultado</th></tr></thead><tbody>${tr}</tbody></table>
    <p class="note">Cada test se aprueba con un ${passPct()} % y se puede repetir las veces necesarias. Si se necesitan más de ${MAXT} intentos, esa formación se repite al cabo de 1 mes.</p>
    <div class="decl">${esc(r.soloPuesto&&C.declaracionCambio||decl)}</div>
    <div class="sigs"><div><div class="sb">${r.firma?`<img src="${esc(r.firma)}" alt="Firma">`:''}</div><span>Firma de la persona formada<br><small>${esc(r.name)} · ${esc(fmt(r.firmado))}</small></span></div>
    <div><div class="sb val"><p><span class="vk">Validado por</span><b>${esc(C.validaNombre||'')}</b><br>${esc(C.validaCargo||'')}</p></div><span>Responsable de la formación<br><small>Fecha: ${esc(day(r.firmado))||'—'}</small></span></div></div>
    <footer>Registro generado el ${esc(fmt(Date.now()))} desde el panel de formación</footer></section>`};
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Certificados de formación · FROOZZ GROUP</title><link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap" rel="stylesheet"><style>
  @page{size:A4;margin:14mm}*{box-sizing:border-box}body{font-family:'DM Sans',Arial,sans-serif;color:#3B2625;margin:0;font-size:12.5px}
  .bar{position:sticky;top:0;background:#FBF6F2;border-bottom:1px solid #e8d9cf;padding:10px 16px;display:flex;gap:12px;align-items:center}.bar button{background:#E63A26;color:#fff;border:0;border-radius:10px;padding:10px 16px;font-weight:700;cursor:pointer}
  .page{max-width:182mm;margin:18px auto;padding:0;page-break-after:always;break-after:page}.page:last-child{page-break-after:auto}
  .hd{width:100%;border-collapse:collapse;margin:0 0 4px}.hd td{border:1.2px solid #3B2625;color:#3B2625;padding:3px 8px;background:#fff}.hl{width:24%;text-align:center}.hl img{height:42px;display:block;margin:4px auto}.ht{text-align:center;font-family:Georgia,"Times New Roman",serif;font-weight:700;font-size:19px}.hc{width:1%;white-space:nowrap;font-size:11.5px;padding:3px 12px!important}
  .grid{display:grid;grid-template-columns:1fr 1fr;gap:8px 18px;margin:14px 0}.grid div{border-bottom:1px solid #eadfd8;padding:4px 0}.grid span{display:block;font-size:10.5px;color:#8a6f66}.grid b{font-size:13.5px}.okt{color:#2e7d32}.not{color:#b3261e}
  table{width:100%;border-collapse:collapse;margin:6px 0}th{background:#3B2625;color:#fff;text-align:left;font-size:11px;padding:6px}td{border-bottom:1px solid #eadfd8;padding:5px 6px}.d{display:block;font-style:italic;font-size:9.5px;color:#8a6f66;white-space:nowrap;margin-top:1px}.c{text-align:center}
  .rp{display:inline-block;margin-top:3px;font-size:10.5px;font-weight:700;color:#a15c00}.lr{white-space:normal!important;display:inline-block;line-height:1.25}.ok,.no{white-space:nowrap;font-size:11px;font-weight:700;padding:2px 8px;border-radius:9px}.ok{background:#E3F2E1;color:#2e7d32}.no{background:#FBDAD6;color:#9C1C0E}
  .note{font-size:10.5px;color:#8a6f66;margin:6px 0 12px}.decl{background:#FBF6F2;border-left:4px solid #E63A26;padding:10px 12px;font-style:italic}
  .sigs{display:flex;gap:28px;margin-top:18px}.sigs>div{flex:1}.sb{height:80px;display:flex;align-items:flex-end}.sb img{max-height:78px;max-width:100%}.val p{margin:0;font-size:13px;line-height:1.35}.sigs .vk{border-top:0;padding-top:0;margin:0;display:block;font-size:10.5px;color:#8a6f66;text-transform:uppercase;letter-spacing:.05em}.sigs span{display:block;border-top:1px solid #3B2625;padding-top:5px;font-size:11.5px}small{color:#8a6f66}
  .cmp td{padding:2px 6px}.cmp .grid{margin:8px 0;gap:4px 18px}.cmp .grid div{padding:2px 0}.cmp .sb{height:58px}.cmp .sigs{margin-top:10px}.cmp .note{margin:4px 0 8px}.cmp .decl{padding:7px 12px}.cmp footer{margin-top:8px}.cmp2{font-size:11.5px}.cmp2 td{padding:1px 6px}.cmp2 .d{font-size:8.5px}.cmp2 th{padding:4px 6px}.cmp2 .sb{height:48px}.cmp2 .grid b{font-size:12.5px}.cmp2 .hd .hl img{height:34px}footer{margin-top:16px;font-size:10px;color:#a08b83;text-align:right}
  @media print{.bar{display:none}.page{margin:0 auto}}</style></head><body>
  <div class="bar"><button onclick="print()">Imprimir o guardar en PDF</button><span>${rows.length} ${rows.length===1?'certificado':'certificados'} · uno por página</span></div>
  ${rows.map(page).join('')}</body></html>`;
}
// ---- DPT rellenada con nombre, firma y fecha ----
function dptHTML(rows,C,base){
  const page=r=>{const m=dptFor(r.area,C);if(!m)return '';const d=C.dpt[m.dpt],R=m.ref||{},L=(t,v)=>`<tr><th>${t}</th><td colspan="2">${v}</td></tr>`;
    const ul=a=>`<ul>${a.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`;
    return `<section class="page"><table class="hd"><tr><td class="hl" rowspan="4"><img src="${base}img/logo.png" alt="Froozz"></td><td class="ht" rowspan="4"><b>FORMATO</b><br><i>Descripción del Puesto de Trabajo</i></td><td class="hc">Código: ${esc(R.codigo||'')}</td></tr><tr><td class="hc">Revisión: ${esc(R.rev||'')}</td></tr><tr><td class="hc">Fecha rev: ${esc(R.fecha||'')}</td></tr><tr><td class="hc">Página 1 de 1</td></tr></table>
    <table class="dp"><tr class="t"><th>TÍTULO DEL PUESTO</th><td colspan="2"><b>${esc(d.titulo)}</b><br><b>${esc(d.sub||'')}</b></td></tr>
    ${L('DEPARTAMENTO / ÁREA',esc(d.departamento))}${L('SUSTITUTO EN CASO DE AUSENCIA',esc(d.sustituto))}${L('REPORTE JERÁRQUICO',esc(d.reporte))}
    ${d.secciones.map(([t,a])=>`<tr><th>${esc(t)}</th><td colspan="2" class="l">${ul(a)}</td></tr>`).join('')}
    <tr class="t"><th>NOMBRE TRABAJADOR</th><th>FIRMA TRABAJADOR</th><th>FECHA</th></tr>
    <tr class="f"><td>${esc(r.name)}</td><td class="c">${r.firma?`<img src="${esc(r.firma)}" alt="Firma">`:''}</td><td class="c">${esc(day(r.firmado))}</td></tr>
    ${d.firmaSustituto?'<tr class="t"><th>NOMBRE SUSTITUTO</th><th>FIRMA SUSTITUTO</th><th>FECHA</th></tr><tr class="f sub"><td colspan="3"><i>Otra persona que ocupe su misma posición</i></td></tr>':''}
    <tr class="t"><th>SELLO EMPRESA</th><td colspan="2" class="s"><b>FROOZZ GROUP, S.L.</b></td></tr></table>
    <p class="ft">Firmada electrónicamente por la persona trabajadora al completar la formación de bienvenida (${esc(fmt(r.firmado))}).</p></section>`};
  return `<!DOCTYPE html><html lang="es"><head><meta charset="utf-8"><title>Descripción del puesto de trabajo</title><link href="https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700&display=swap" rel="stylesheet"><style>
  @page{size:A4;margin:12mm}*{box-sizing:border-box}body{font-family:'DM Sans',Arial,sans-serif;color:#3B2625;margin:0;font-size:11px}
  .bar{position:sticky;top:0;background:#FBF6F2;border-bottom:1px solid #e8d9cf;padding:10px 16px;display:flex;gap:12px;align-items:center}.bar button{background:#E63A26;color:#fff;border:0;border-radius:10px;padding:10px 16px;font-weight:700;cursor:pointer}
  .page{max-width:186mm;margin:18px auto;page-break-after:always;break-after:page}.page:last-child{page-break-after:auto}
  table{width:100%;border-collapse:collapse}.hd{margin-bottom:10px}.hd td{border:1.2px solid #3B2625;padding:3px 8px}.hl{width:24%;text-align:center}.hl img{height:40px;display:block;margin:4px auto}.ht{text-align:center;font-size:13px}.hc{width:1%;white-space:nowrap;padding:3px 12px!important}
  .dp th,.dp td{border:1.2px solid #3B2625;padding:6px 8px;vertical-align:middle}.dp th{width:26%;background:#EDE7E3;text-align:center;font-size:10.5px}.dp tr.t th,.dp tr.t td{background:#FCE4CC;text-align:center}.dp tr.t td{font-size:12px}
  .dp td{text-align:center}.dp td.l{text-align:left}.dp ul{margin:0;padding-left:16px}.dp li{margin:1px 0}.dp tr.f td{height:62px}.dp tr.f img{max-height:56px;max-width:100%}.dp tr.sub td{height:38px}.dp td.s{height:46px;background:#fff!important}
  .ft{font-size:9.5px;color:#8a6f66;margin-top:8px}@media print{.bar{display:none}.page{margin:0 auto}}</style></head><body>
  <div class="bar"><button onclick="print()">Imprimir o guardar en PDF</button><span>${rows.length} ${rows.length===1?'DPT':'DPTs'} · una por página</span></div>${rows.map(page).join('')}</body></html>`;
}
return {esc,fmt,MAXT,passPct,totals,analysis,workbook,attempts,refTxt,certHTML,repetir,plusMonth,day,forArea,dptFor,dptHTML};
})();
