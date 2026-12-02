/* Validação local sem dependências. Execute node scripts/validate-content.cjs na raiz. */
'use strict';
function validate(read) {
  const errors=[], warnings=[], check=(ok,msg)=>{if(!ok)errors.push(msg)};
  const baseline={lessons:20,civs:25,pairs:60,doctrines:14,maps:6,crises:8,formats:5};
  const priorities=["Dinastia Abássida","Dinastia Macedônica","Mongóis","Horda Dourada","Ordem do Dragão","Vikings"];
  const load=(path,names)=>new Function(read(path)+"\nreturn {"+names.join(",")+"};")();
  const html=read("index.html");
  const inline=[...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  check(inline.length===1,"HTML: esperado um script principal");
  inline.forEach(x=>new Function(x[1]));
  const js=inline[0][1];
  const getArray=name=>JSON.parse(js.match(new RegExp("const "+name+"=(\\[[^\\n]+\\]);"))[1]);
  const catalog=getArray("civs"), base=catalog.filter(x=>x[1]==="Base").map(x=>x[0]), names=catalog.map(x=>x[0]), enemies=getArray("matchups").map(x=>x[0]);
  const {fieldGuides,doctrineGuides,doctrineDeepSources,doctrineDeepGuides}=load("field-manual.js",["fieldGuides","doctrineGuides","doctrineDeepSources","doctrineDeepGuides"]);
  const {matchupPlans}=load("matchup-plans.js",["matchupPlans"]);
  const lab=load("training-lab.js",["extraLessons","mapManual","mapDeepSources","mapDeepGuides","formatManual","formatDeepSources","formatDeepGuides","crisisManual","crisisDeepSources","crisisDeepGuides","villagerProjection","tcProjection","tcBreakEven","budgetBalance"]);
  const {deepSources,deepLessons}=load("deep-lessons.js",["deepSources","deepLessons"]);
  const {civDeepSources,civDeepGuides}=load("deep-civilizations.js",["civDeepSources","civDeepGuides"]);
  const {matchupDeepSources,matchupDeepGuides}=load("deep-matchups.js",["matchupDeepSources","matchupDeepGuides"]);
  const {civPatchNotes}=load("deep-civilizations.js",["civPatchNotes"]);
  const {balanceAudit}=load("training-lab.js",["balanceAudit"]);
  check(balanceAudit.patch==="17.1.12388"&&/^https:\/\//.test(balanceAudit.source),"Auditoria: metadados ausentes");
  check(Object.keys(civPatchNotes).length===19&&Object.keys(civPatchNotes).every(n=>names.includes(n)&&civDeepGuides[n]?.patchImpact?.note===civPatchNotes[n]&&civDeepGuides[n].patchImpact.patch===balanceAudit.patch&&civDeepGuides[n].refs.includes("auditPatch")),"Auditoria: notas de civilização inconsistentes");
  check(Object.keys(balanceAudit.mapNotes).length===6&&Object.keys(balanceAudit.doctrineNotes).length===14&&Object.keys(balanceAudit.lessonNotes).every(n=>Number(n)>=0&&Number(n)<deepLessons.length),"Auditoria: cobertura transversal");
  check(js.includes("patchNotice")&&js.includes("matchupPatchNotice")&&js.includes("d.patchImpact"),"Auditoria: avisos não integrados");
  const {matchupAuditRows}=load("deep-matchups.js",["matchupAuditRows"]);
  check(matchupAuditRows.length===30&&new Set(matchupAuditRows.map(x=>x[0]+" × "+x[1])).size===30&&matchupAuditRows.every(([a,b,t])=>matchupDeepGuides[a]?.[b]?.scout[1][2].includes(t)),"Auditoria: revisão dirigida de confrontos incompleta");
  check(civDeepGuides["Mongóis"].patchImpact?.note.includes("Não é uma nova unidade")&&civDeepGuides["Mongóis"].refs.includes("steppeHistory"),"Auditoria: distinguir tecnologia Steppe Lancers de unidade");
  check(deepLessons[3].sections[3][1].includes("300 alimento e 265 madeira")&&js.includes("300 alimento e 265 madeira"),"Auditoria: orçamento do Salão divergente");
  const quizSlots=Object.values(matchupDeepGuides).flatMap(g=>Object.values(g)).reduce((acc,g)=>(acc[g.quiz[2]]++,acc),[0,0,0]);
  check(quizSlots.every(x=>x>=15),"Confrontos: viés de posição das alternativas");
  const {learningTracks,lessonEssentials}=load("deep-lessons.js",["learningTracks","lessonEssentials"]);
  const trailIds=learningTracks.flatMap(t=>t.ids),studyMinutes=lessonEssentials.reduce((s,t)=>s+t.minutes,0),toolRoutes=["build","economy","counters","matchups","doctrines","crisis","formats","maps","training"];
  check(learningTracks.length===6&&JSON.stringify(trailIds)===JSON.stringify(deepLessons.map((_,i)=>i)),"Trilha: ordem ou cobertura inválida");
  check(lessonEssentials.length===20&&lessonEssentials.every((t,i)=>t.id===i&&Number.isInteger(t.minutes)&&t.minutes>=5&&t.minutes<=20&&[t.action,t.evidence,t.exception].every(s=>typeof s==="string"&&s.trim().length>20)&&toolRoutes.includes(t.tool))&&studyMinutes>=180&&studyMinutes<=300,"Trilha: atividade, evidência, exceção, ferramenta ou orçamento inválidos");
  check(learningTracks.every(t=>[t.title,t.goal,t.gate,t.toolLabel].every(s=>typeof s==="string"&&s.trim())&&toolRoutes.includes(t.tool)),"Trilha: módulo inválido");
  check(js.includes("learningOverview")&&js.includes("lessonFocus")&&js.includes("id=\"lessonTheory\""),"Trilha: integração ausente");
  const {tacticalFeedback,normalizeTactical,recordTactical,tacticalDiagnosis,buildDiagnosis}=load("training-lab.js",["tacticalFeedback","normalizeTactical","recordTactical","tacticalDiagnosis","buildDiagnosis"]);
  const cases=getArray("decisionCases");
  check(tacticalFeedback.length===12&&tacticalFeedback.every((t,i)=>t.id===i&&t.why.length===cases[i][2].length&&new Set(t.why).size===t.why.length&&t.why.every(x=>typeof x==="string"&&x.length>35)&&Number.isInteger(t.lesson)&&t.lesson>=0&&t.lesson<deepLessons.length&&typeof t.skill==="string"),"Treino: feedback específico ou vínculo de revisão inválido");
  const sample=recordTactical(recordTactical({},0,1),0,0),diagnosis=tacticalDiagnosis(sample,cases);
  check(diagnosis.reduce((s,g)=>s+g.n,0)===2&&diagnosis.reduce((s,g)=>s+g.correct,0)===1&&Object.keys(normalizeTactical({0:{first:[99,null,-1]},99:{first:[0]}})).length===0,"Treino: contagem de primeiras respostas ou dados inválidos");
  const comparison=buildDiagnosis([{f:"04:30",i:12,l:1},null,{f:"04:40",i:5,l:0}]);
  check(comparison.delta?.feudal===10&&comparison.delta.idle===-7&&comparison.delta.loss===-1&&buildDiagnosis([]).delta===null,"Treino: comparação incorreta");
  check(js.includes("journal.tacticalFirst")&&js.includes("seen.has(n)")&&js.includes("buildDiagnosis(attempts)"),"Treino: integração ausente");
  const {civQuizFeedback}=load("deep-civilizations.js",["civQuizFeedback"]);
  const {matchupQuizFeedback}=load("deep-matchups.js",["matchupQuizFeedback"]);
  const feedbackMatches=(q,r)=>!!r&&r.question===q[0]&&JSON.stringify(r.options)===JSON.stringify(q[1])&&Array.isArray(r.why)&&r.why.length===q[1].length&&new Set(r.why).size===r.why.length&&r.why.every(s=>typeof s==="string"&&s.trim().length>=12);
  check(Object.keys(civQuizFeedback).length===Object.keys(civDeepGuides).length&&Object.entries(civDeepGuides).every(([a,g])=>civQuizFeedback[a]?.length===g.quiz.length&&g.quiz.every((q,i)=>feedbackMatches(q,civQuizFeedback[a][i]))),"Feedback: civilização ausente ou desalinhada");
  check(Object.keys(matchupQuizFeedback).length===Object.keys(matchupDeepGuides).length&&Object.entries(matchupDeepGuides).every(([a,g])=>Object.keys(matchupQuizFeedback[a]||{}).length===Object.keys(g).length&&Object.entries(g).every(([b,d])=>feedbackMatches(d.quiz,matchupQuizFeedback[a]?.[b]))),"Feedback: confronto ausente ou desalinhado");
  check(js.includes("civQuizFeedback[d.name][j].why[k]")&&js.includes("matchupQuizFeedback[a][b].why[i]"),"Feedback: renderização específica ausente");
  const {practiceProtocols,practiceRun,practiceHistory,practiceComparison}=load("training-lab.js",["practiceProtocols","practiceRun","practiceHistory","practiceComparison"]);
  check(practiceProtocols.length===10&&new Set(practiceProtocols.map(x=>x.id)).size===10&&practiceProtocols.every(x=>typeof x.title==="string"&&x.lesson>=0&&x.lesson<deepLessons.length&&x.steps.length===3&&x.metrics.length===2&&x.metrics.every(m=>m.length===2)&&x.criterion&&x.confound),"Prática: protocolo inválido");
  check(JSON.stringify(practiceProtocols.filter(x=>x.enemy).map(x=>x.enemy))===JSON.stringify(priorities),"Prática: seis adversários prioritários");
  const samplePractice={protocol:"opening",date:"2026-12-02",patch:"TESTE",map:"Mapa de teste",opponent:"IA de teste",conditions:"Condições sintéticas",source:"live",outcome:"observado",values:[15,20],observation:"Registro sintético para teste",correction:"Corrigir fila",reference:""};
  check(!!practiceRun(samplePractice)&&!practiceRun({...samplePractice,values:[421,20]})&&!practiceRun({...samplePractice,values:[null,20]})&&!!practiceRun({...samplePractice,outcome:"inconclusivo",values:[null,null]})&&practiceHistory([null,samplePractice,{}]).length===1,"Prática: validação de medidas e ausência");
  check(practiceComparison([samplePractice,{...samplePractice,values:[10,21]}],"opening")?.delta[0]===-5&&practiceComparison([samplePractice,{...samplePractice,patch:"OUTRO"}],"opening")===null&&practiceComparison([samplePractice,{...samplePractice,outcome:"inconclusivo"}],"opening")===null,"Prática: comparação entre condições");
  check(js.includes("journal.practiceRuns")&&js.includes("practiceMarkup()")&&js.includes("bindPractice()"),"Prática: integração ausente");
  const expectedScripts=["field-manual.js","matchup-plans.js","training-lab.js","deep-lessons.js","deep-civilizations.js","deep-matchups.js"];
  const actualScripts=[...html.matchAll(/<script src="([^"]+)">/g)].map(x=>x[1]);
  check(JSON.stringify(actualScripts)===JSON.stringify(expectedScripts),"HTML: ordem ou lista de scripts alterada; revise o validador conscientemente");
  check(new Set(names).size===names.length&&names.length>=25,"Catálogo: civilizações duplicadas ou removidas");
  check(base.length===10,"Catálogo: dez civilizações base esperadas");
  check(JSON.stringify(enemies)===JSON.stringify(priorities),"Ordem/nome dos seis adversários alterado");
  check(fieldGuides.length===names.length&&fieldGuides.every((g,i)=>g[0]===names[i]&&g.length===9),"Fichas: correspondência posicional com catálogo");
  check(doctrineGuides.length>=14,"Doutrinas removidas");
  check(lab.mapManual.length>=6&&lab.formatManual.length>=5&&lab.crisisManual.length>=8,"Laboratório: cobertura de mapas, formatos e crises");
  check(getArray("lessons").length+lab.extraLessons.length===deepLessons.length,"Academia: revisão e lições base desalinhadas");
  check(deepLessons.length>=baseline.lessons,"Academia: regressão de cobertura");
  check(Object.keys(matchupPlans).length===base.length,"Matriz: civilizações base");
  for(const a of base)check(Object.keys(matchupPlans[a]||{}).length===enemies.length&&enemies.every(b=>Array.isArray(matchupPlans[a]?.[b])&&matchupPlans[a][b].length===3),"Matriz incompleta: "+a);
  const requiredKeys=["done","journal","build","attempts","decisions","civPractice","matchupSelection","matchupPractice"];
  for(const k of requiredKeys)check(js.includes("aoe4."+k+".v1"),"Persistência: chave ausente "+k);
  for(const route of ["home","academy","lesson","training","matchups","civs","quick","build","decisions","civ","doctrines","counters","economy","maps","formats","crisis"])check(js.includes("'"+route+"'"),"Rota ausente: "+route);
  const isText=x=>typeof x==="string"&&x.trim().length>0;
  const stringList=x=>Array.isArray(x)&&x.length>0&&x.every(isText);
  const rows=(v,n)=>Array.isArray(v)&&v.length>0&&v.every(r=>Array.isArray(r)&&r.length===n&&r.every(isText));
  const quiz=(q,ctx)=>{check(Array.isArray(q)&&q.length===4&&isText(q[0])&&stringList(q[1])&&q[1].length>=2&&Number.isInteger(q[2])&&q[2]>=0&&q[2]<q[1].length&&isText(q[3]),ctx+": questão inválida")};
  const wordCount=sections=>sections.map(r=>r[1]).join(" ").trim().split(/\s+/).length;
  const counts={lessons:0,civs:0,pairs:0,lessonWords:0,civWords:0,pairWords:0,lessonQuestions:0,civQuestions:0,pairQuestions:0,doctrines:0,doctrineWords:0,doctrineQuestions:0,maps:0,mapWords:0,mapQuestions:0,crises:0,crisisWords:0,crisisQuestions:0,formats:0,formatWords:0,formatQuestions:0};
  function sourceCatalog(s,label){for(const [k,v] of Object.entries(s))check(Array.isArray(v)&&v.length===2&&isText(v[0])&&/^https:\/\/\S+$/.test(v[1]),label+": fonte inválida "+k)}
  function shared(g,s,ctx,minimum){
    check(stringList(g.essential),ctx+": essencial vazio");
    check(rows(g.sections,2),ctx+": seções inválidas");
    check(stringList(g.refs)&&g.refs.every(k=>Object.hasOwn(s,k)),ctx+": referências ausentes");
    for(const [,t] of g.sections)for(const m of t.matchAll(/\[([A-Za-z][A-Za-z0-9_]*)\]/g))check(Object.hasOwn(s,m[1])&&g.refs.includes(m[1]),ctx+": referência inline não catalogada "+m[1]);
    const n=wordCount(g.sections);
    if(n<minimum)warnings.push(ctx+": "+n+" palavras teóricas; revisar profundidade");
    return n;
  }
  sourceCatalog(deepSources,"Academia");sourceCatalog(civDeepSources,"Civilizações");sourceCatalog(matchupDeepSources,"Confrontos");sourceCatalog(doctrineDeepSources,"Doutrinas");sourceCatalog(lab.mapDeepSources,"Mapas");sourceCatalog(lab.crisisDeepSources,"Crises");sourceCatalog(lab.formatDeepSources,"Formatos");
  const doctrineNames=doctrineGuides.map(d=>d[0]);
  check(doctrineNames.length===14&&new Set(doctrineNames).size===14,"Doutrinas: catálogo inválido");
  for(const [name,g] of Object.entries(doctrineDeepGuides)){
    const ctx="Doutrina "+name;
    counts.doctrines++;counts.doctrineWords+=shared(g,doctrineDeepSources,ctx,500);
    check(doctrineNames.includes(name)&&isText(g.summary),ctx+": identidade inválida");
    check(rows(g.decisions,3)&&stringList(g.practice)&&g.practice.length>=3,ctx+": decisões ou missões insuficientes");
    check(Array.isArray(g.quiz)&&g.quiz.length>=2,ctx+": questões insuficientes");
    for(const q of g.quiz){quiz([q.q,q.a,q.correct,q.why[q.correct]],ctx);check(stringList(q.why)&&q.why.length===q.a.length,ctx+": explicações incompletas");counts.doctrineQuestions++}
  }
  check(counts.doctrines>=baseline.doctrines&&doctrineNames.every(n=>doctrineDeepGuides[n]),"Doutrinas: regressão de cobertura");
  check(js.includes("doctrineCard")&&js.includes("data-doctrine-answer")&&js.includes("doctrineDeepGuides"),"Doutrinas: integração ausente");
  const mapNames=lab.mapManual.map(m=>m[0]);
  check(JSON.stringify(mapNames)===JSON.stringify(["Aberto","Semifechado","Fechado","Híbrido","Aquático","Recursos disputados"]),"Mapas: ordem ou nomes alterados");
  for(const [name,g] of Object.entries(lab.mapDeepGuides)){
    const ctx="Mapa "+name;
    counts.maps++;counts.mapWords+=shared(g,lab.mapDeepSources,ctx,500);
    check(mapNames.includes(name)&&isText(g.summary),ctx+": identidade inválida");
    check(rows(g.decisions,3)&&stringList(g.practice)&&g.practice.length>=3,ctx+": decisões ou missões insuficientes");
    check(Array.isArray(g.quiz)&&g.quiz.length>=2,ctx+": questões insuficientes");
    for(const q of g.quiz){quiz([q.q,q.a,q.correct,q.why[q.correct]],ctx);check(stringList(q.why)&&q.why.length===q.a.length,ctx+": explicações incompletas");counts.mapQuestions++}
  }
  check(counts.maps>=baseline.maps&&mapNames.every(n=>lab.mapDeepGuides[n]),"Mapas: regressão de cobertura");
  check(js.includes("mapCard")&&js.includes("data-map-answer")&&js.includes("mapDeepGuides"),"Mapas: integração ausente");
  const crisisNames=lab.crisisManual.map(m=>m[0]);
  check(JSON.stringify(crisisNames)===JSON.stringify(["Cavalaria na economia","Tower rush","Perdi meu exército","Fiquei sem alimento","Fiquei sem ouro","Estou travado na população","Meu aliado está caindo","Inimigo chegou à Imperial antes"]),"Crises: ordem ou nomes alterados");
  for(const [name,g] of Object.entries(lab.crisisDeepGuides)){
    const ctx="Crise "+name;
    counts.crises++;counts.crisisWords+=shared(g,lab.crisisDeepSources,ctx,500);
    check(crisisNames.includes(name)&&isText(g.summary)&&isText(g.criterion)&&/^\d+\.\d+\.\d+$/.test(g.patch)&&/^\d{2}\/\d{2}\/\d{4}$/.test(g.reviewed),ctx+": identidade, critério ou metadados inválidos");
    check(rows(g.decisions,3)&&stringList(g.practice)&&g.practice.length>=3,ctx+": decisões ou missões insuficientes");
    check(Array.isArray(g.quiz)&&g.quiz.length>=2,ctx+": questões insuficientes");
    for(const q of g.quiz){quiz([q.q,q.a,q.correct,q.why?.[q.correct]],ctx);check(stringList(q.why)&&q.why.length===q.a.length,ctx+": explicações incompletas");counts.crisisQuestions++}
  }
  check(counts.crises>=baseline.crises&&crisisNames.every(n=>lab.crisisDeepGuides[n]),"Crises: regressão de cobertura");
  check(js.includes("crisisCard")&&js.includes("data-crisis-answer")&&js.includes("crisisDeepGuides")&&js.includes("crisisCounter"),"Crises: integração ausente");
  const formatNames=lab.formatManual.map(m=>m[0]);
  check(JSON.stringify(formatNames)===JSON.stringify(["1v1","2v2","3v3","4v4","FFA"]),"Formatos: ordem ou nomes alterados");
  for(const [name,g] of Object.entries(lab.formatDeepGuides)){
    const ctx="Formato "+name;
    counts.formats++;counts.formatWords+=shared(g,lab.formatDeepSources,ctx,500);
    check(formatNames.includes(name)&&isText(g.summary)&&isText(g.criterion)&&/^\d+\.\d+\.\d+$/.test(g.patch)&&/^\d{2}\/\d{2}\/\d{4}$/.test(g.reviewed),ctx+": identidade, critério ou metadados inválidos");
    check(rows(g.decisions,3)&&stringList(g.practice)&&g.practice.length>=3,ctx+": decisões ou missões insuficientes");
    check(Array.isArray(g.quiz)&&g.quiz.length>=2,ctx+": questões insuficientes");
    for(const q of g.quiz){quiz([q.q,q.a,q.correct,q.why?.[q.correct]],ctx);check(stringList(q.why)&&q.why.length===q.a.length,ctx+": explicações incompletas");counts.formatQuestions++}
  }
  check(counts.formats>=baseline.formats&&formatNames.every(n=>lab.formatDeepGuides[n]),"Formatos: regressão de cobertura");
  check(js.includes("formatCard")&&js.includes("data-format-answer")&&js.includes("formatDeepGuides")&&js.includes("formatPick"),"Formatos: integração ausente");
  deepLessons.forEach((g,i)=>{
    const ctx="Lição "+(i+1);
    counts.lessons++;counts.lessonWords+=shared(g,deepSources,ctx,400);
    check(isText(g.title)&&isText(g.objective)&&isText(g.criterion)&&stringList(g.mission),ctx+": missão/objetivo");
    check(stringList(g.table.headers)&&rows(g.table.rows,g.table.headers.length),ctx+": tabela inválida");
    check(Array.isArray(g.quiz)&&g.quiz.length>=2,ctx+": questões insuficientes");
    for(const q of g.quiz){quiz([q.q,q.a,q.correct,q.why[q.correct]],ctx);check(stringList(q.why)&&q.why.length===q.a.length,ctx+": explicações incompletas");counts.lessonQuestions++}
  });
  for(const [a,g] of Object.entries(civDeepGuides)){
    counts.civs++;counts.civWords+=shared(g,civDeepSources,a,800);
    check(names.includes(a)&&g.name===a&&isText(g.summary),a+": identidade inválida");
    for(const [k,n] of [["units",5],["build",3],["landmarks",3],["adapt",2]])check(rows(g[k],n),a+": tabela "+k);
    check(stringList(g.practice)&&g.practice.length>=3,a+": prática insuficiente");
    check(Array.isArray(g.quiz)&&g.quiz.length>=2,a+": questões insuficientes");
    for(const q of g.quiz){quiz(q,a);counts.civQuestions++}
  }
  check(counts.civs>=baseline.civs&&base.every(a=>civDeepGuides[a])&&priorities.every(a=>civDeepGuides[a])&&names.every(a=>civDeepGuides[a]),"Civilizações: regressão de cobertura");
  for(const [a,group] of Object.entries(matchupDeepGuides))for(const [b,g] of Object.entries(group)){
    const ctx=a+" × "+b;counts.pairs++;counts.pairWords+=shared(g,matchupDeepSources,ctx,500);
    check(!!matchupPlans[a]?.[b]&&isText(g.summary),ctx+": par não existe na matriz");
    for(const k of ["scout","opening","responses"])check(rows(g[k],3),ctx+": tabela "+k);
    check(stringList(g.exercise)&&g.exercise.length>=3,ctx+": prática insuficiente");
    quiz(g.quiz,ctx);counts.pairQuestions++;
    if(g.stat!==null)check(Array.isArray(g.stat)&&g.stat.length===4&&Number.isFinite(g.stat[0])&&g.stat[0]>=0&&g.stat[0]<=100&&Number.isInteger(g.stat[1])&&g.stat[1]>0&&isText(g.stat[2])&&g.refs.includes(g.stat[3]),ctx+": estatística inválida");
  }
  check(counts.pairs>=baseline.pairs,"Confrontos: regressão de cobertura");
  for(const a of base)check(priorities.every(b=>matchupDeepGuides[a]?.[b]),"Confrontos já revisados removidos: "+a);
  check(lab.villagerProjection(6,10,20,0)===36&&lab.villagerProjection(6,10,20,30)===27,"Modelo de aldeões: regressão");
  check(lab.tcBreakEven(700,20,40,50,100)===305&&lab.tcProjection(600,700,20,40,50,100).net===3600,"Modelo de TC: regressão");
  check(JSON.stringify(lab.budgetBalance([2,1,0,2],[40,40,40,40],[50,120,20,80]))===JSON.stringify([30,-80,-20,0]),"Modelo de fluxo: regressão");
  return {ok:errors.length===0,version:html.match(/Manual de campanha · v([^<]+)/)?.[1],counts,sourceCounts:[Object.keys(deepSources).length,Object.keys(civDeepSources).length,Object.keys(matchupDeepSources).length,Object.keys(doctrineDeepSources).length,Object.keys(lab.mapDeepSources).length,Object.keys(lab.crisisDeepSources).length,Object.keys(lab.formatDeepSources).length],errors,warnings};
}
if(typeof module!=="undefined")module.exports={validate};
if(typeof require!=="undefined"&&require.main===module){
  const fs=require("node:fs"),path=require("node:path");
  try{const result=validate(p=>fs.readFileSync(path.join(__dirname,"..",p),"utf8"));console.log(JSON.stringify(result,null,2));if(!result.ok)process.exitCode=1}catch(e){console.error(e);process.exitCode=1}
}
