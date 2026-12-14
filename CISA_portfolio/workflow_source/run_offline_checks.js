// Run from any directory with Node.js. Executes selected Code nodes with mocked n8n data.
// Does not execute a workflow, use credentials, call APIs, or render a PDF.
const fs = require('fs');
const path = require('path');
const assert = require('node:assert/strict');
const load = v => JSON.parse(fs.readFileSync(path.join(__dirname, 'CISA_v'+v+'.json'), 'utf8'));
const item = json => ({json});
function execute(v,name,json={},inputs=[],prior={}) {
  const node=load(v).nodes.find(n=>n.name===name);
  const $ = name => {assert.ok(Object.hasOwn(prior,name), `Missing mock: ${name}`); const a=prior[name]; return {first:()=>item(a[0]),item:item(a[0]),all:()=>a.map(item)}};
  const out = new Function('$json','$input','$','$execution',node.parameters.jsCode)(json,{all:()=>inputs.map(item),first:()=>item(inputs[0])},$, {id:'offline-test'});
  return (Array.isArray(out)?out[0]:out).json;
}
const outcomes=[];
function test(name, fn) {try{fn();outcomes.push({name,status:'PASS'})}catch(e){outcomes.push({name,status:'FAIL',reason:e.message})}}
const schema=JSON.parse(fs.readFileSync(path.join(__dirname,'clinical_extraction_v0.2.json'),'utf8'));
const ai=Object.fromEntries(Object.entries(schema.properties).map(([k,p])=>[k,p.type==='array'?[]:Array.isArray(p.type)&&p.type.includes('null')?null:'']));
ai.generated_descriptive_title='Adult with weakness';ai.primary_specialty='Neurology';
const source={case_id:'TEST-OFFLINE',dataset_case_id:'TEST-D001',schema_version:'0.2',original_case_text:'Synthetic adult with weakness. Weight 60 kg. Capillary glucose 5 mmol/L.',synthetic_case:true};
function val(out=ai,src=source){return execute('0.2','Validate Structured Output',{output:out},[],{'Prepare Clinical Input':[src]})}
test('v0.2 nullable fields and empty arrays accepted',()=>assert.equal(val().validation_status,'passed'));
test('v0.2 missing required key rejected',()=>{const a={...ai};delete a.social_history;assert.equal(val(a).validation_status,'failed')});
test('v0.2 extra key rejected',()=>assert.equal(val({...ai,unexpected:'x'}).validation_status,'failed'));
test('v0.2 invalid age unit rejected',()=>assert.equal(val({...ai,patient_age:38,age_unit:'decades'}).validation_status,'failed'));
test('v0.2 negative weight rejected',()=>assert.equal(val({...ai,patient_weight_kg:-1}).validation_status,'failed'));
test('v0.2 invalid specialty rejected',()=>assert.equal(val({...ai,primary_specialty:'Unknown'}).validation_status,'failed'));
test('v0.2 array with number rejected',()=>assert.equal(val({...ai,vital_signs:[123]}).validation_status,'failed'));
test('v0.2 missing weight and glucose flagged',()=>{const r=val();assert.ok(r.clinical_review_flags.some(x=>x.includes('kg value')));assert.ok(r.clinical_review_flags.some(x=>x.includes('capillary glucose')))});
test('v0.2 empty source rejected',()=>assert.equal(val(ai,{...source,original_case_text:' '}).validation_status,'failed'));
const req={lookup_column:'dataset_case_id',lookup_value:'TEST-D001',requested_dataset_case_id:'TEST-D001'};
const row={case_id:'TEST-OFFLINE',dataset_case_id:'TEST-D001',validation_status:'passed',structured_case_json:JSON.stringify({extracted_clinical_information:ai}),original_case_text:source.original_case_text};
const ctx=rows=>execute('0.4.1','Prepare Case Context',{},rows,{'Prepare Retrieval Request':[req]});
test('v0.4.1 no stored case rejected',()=>assert.equal(ctx([]).case_found,false));
test('v0.4.1 ambiguous lookup rejected',()=>assert.equal(ctx([row,{...row,case_id:'TEST-OTHER'}]).case_found,false));
test('v0.4.1 mismatched dataset ID rejected',()=>assert.equal(ctx([{...row,dataset_case_id:'TEST-OTHER'}]).case_found,false));
test('v0.4.1 one valid snapshot accepted',()=>assert.equal(ctx([row]).case_found,true));
const review={review_mode:'Review retrieved test record',test_row_id:1,relevance_assessment:'relevant',applicability_assessment:'partially_applicable',guideline_currency_status:'not_verified',official_source_verification_status:'not_verified',selection_decision:'include',review_rationale:'Synthetic educational reference review.',reviewer_identifier:'TEST'};
const rev=x=>execute('0.4.2','Validate Review Input',x);
test('v0.4.2 valid educational include accepted without claiming currency',()=>assert.equal(rev(review).review_valid,true));
test('v0.4.2 include with unassessed applicability rejected',()=>assert.equal(rev({...review,applicability_assessment:'not_assessed'}).review_valid,false));
test('v0.4.2 verified official source without URL/date rejected',()=>assert.equal(rev({...review,official_source_verification_status:'verified_on_official_source'}).review_valid,false));
test('v0.4.2 current guideline without official verification rejected',()=>assert.equal(rev({...review,guideline_currency_status:'verified_current_on_official_source'}).review_valid,false));
test('v0.4.2 exclusion not promoted',()=>assert.equal(rev({...review,selection_decision:'exclude'}).promote_requested,false));
const settings={case_id:'TEST-OFFLINE',dataset_case_id:'TEST-D001',workflow_name:'CISA v0.5.1',workflow_version:'v0.5.1',document_title:'Synthetic test',pdf_file_name:'test.pdf',html_file_name:'test.html'};
const ex={...ai,case_title:'Adult with weakness',chief_complaint:'Weakness',clinical_history:'Progressive weakness.',symptom_timeline:['One day: weakness'],vital_signs:['BP 120/80 mmHg'],physical_examination:['Alert']};
const docRow={...row,review_status:'pending_physician_review',evidence_retrieval_status:'not_retrieved',primary_specialty:'Neurology',structured_case_json:JSON.stringify({case_id:row.case_id,synthetic_case:true,extracted_clinical_information:ex}),clinical_review_flags_json:'[]',secondary_specialties_json:'[]',ai_learning_topics_json:'[]'};
const doc=(rows,refs=[])=>execute('0.5.1','Validate and Build Document',{},[],{'Document Settings':[settings],'Get Clinical Case':rows,'Get Selected References':refs});
test('v0.5.1 minimal stored synthetic case renders draft HTML',()=>{const x=doc([docRow]);assert.equal(x.document_valid,true,x.validation_summary);assert.equal(x.document_status,'draft_pending_clinical_review');assert.ok(x.html_pdf.includes('DRAFT - PENDING CLINICAL REVIEW'))});
test('v0.5.1 wrong dataset ID blocks document',()=>{const x=doc([{...docRow,dataset_case_id:'WRONG'}]);assert.equal(x.document_valid,false);assert.equal(x.html_pdf,'')});
test('v0.5.1 malformed stored snapshot blocks document',()=>assert.equal(doc([{...docRow,structured_case_json:'not json'}]).document_valid,false));
test('v0.5.1 non-synthetic flag blocks document',()=>assert.equal(doc([{...docRow,structured_case_json:JSON.stringify({synthetic_case:false,extracted_clinical_information:ex})}]).document_valid,false));
test('v0.5.1 unselected reference blocks document',()=>assert.equal(doc([docRow],[{reference_id:'R1',case_id:row.case_id,review_status:'pending_physician_review',selection_decision:'pending'}]).document_valid,false));
console.log(JSON.stringify({node:process.version,total:outcomes.length,passed:outcomes.filter(x=>x.status==='PASS').length,results:outcomes},null,2));
if(outcomes.some(x=>x.status==='FAIL'))process.exitCode=1;
