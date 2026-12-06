import { BRANCH_QUESTIONS, COMMON_QUESTIONS, UNKNOWN, type Question } from '../data/questions.ts';
import { GROUPS, GROUP_IDS, MAJORS, type GroupId, type Major } from '../data/majors.ts';

export type Answers = Record<string,string>;
export type Recommendation = { major:Major; reason:string; score:number };
export type QuizResult = { stamp:GroupId|null; uncertain:boolean; recommendations:Recommendation[]; groupScores:Record<GroupId,number> };

export function selectedOption(question:Question, answer?:string) {
  return question.options.find(option=>option.id===answer);
}
export function groupScores(answers:Answers):Record<GroupId,number> {
  const earned=Object.fromEntries(GROUP_IDS.map(id=>[id,0])) as Record<GroupId,number>;
  const offered=Object.fromEntries(GROUP_IDS.map(id=>[id,0])) as Record<GroupId,number>;
  for(const question of COMMON_QUESTIONS) {
    for(const option of question.options) if(option.group) offered[option.group]++;
    const selected=selectedOption(question,answers[question.id]);
    if(selected?.group) earned[selected.group]++;
  }
  return Object.fromEntries(GROUP_IDS.map(id=>[id,offered[id] ? earned[id]/offered[id] : 0])) as Record<GroupId,number>;
}
export function leadingGroup(answers:Answers):GroupId {
  const scores=groupScores(answers);
  return [...GROUP_IDS].sort((a,b)=>scores[b]-scores[a] || GROUP_IDS.indexOf(a)-GROUP_IDS.indexOf(b))[0];
}
export function questionsFor(answers:Answers):Question[] {
  return [...COMMON_QUESTIONS,...BRANCH_QUESTIONS[leadingGroup(answers)]];
}
export function scoreQuiz(answers:Answers):QuizResult {
  const scores=groupScores(answers);
  const ordered=[...GROUP_IDS].sort((a,b)=>scores[b]-scores[a] || GROUP_IDS.indexOf(a)-GROUP_IDS.indexOf(b));
  const top=ordered[0];
  const active=COMMON_QUESTIONS.filter(q=>answers[q.id] && answers[q.id]!==UNKNOWN).length;
  const uncertain=active<3 || scores[top]===0 || scores[top]-scores[ordered[1]]<0.125;
  const branch=BRANCH_QUESTIONS[top];
  const branchChoices=branch.map(q=>selectedOption(q,answers[q.id])).filter((v):v is NonNullable<typeof v>=>Boolean(v));
  const ranked=MAJORS.map((major,index)=>{
    const match=branchChoices.filter(o=>o.majors?.includes(major.code)).length;
    // Group affinity is normalized by four equal exposure opportunities.
    // Branch answers add a modest within-group distinction, never a percent.
    const score=scores[major.group]+match*0.35;
    const evidence=branch.find(q=>selectedOption(q,answers[q.id])?.majors?.includes(major.code));
    const common=COMMON_QUESTIONS.find(q=>selectedOption(q,answers[q.id])?.group===major.group);
    const reason=evidence
      ? `Bạn đã chọn “${selectedOption(evidence,answers[evidence.id])?.text}”. Hướng này gần với ${major.focus.toLowerCase()}.`
      : common ? `Bạn đã chọn “${selectedOption(common,answers[common.id])?.text}”. Đây là một điểm bắt đầu để tìm hiểu ${major.focus.toLowerCase()}.`
      : `Một hướng khác để mở rộng tìm hiểu: ${major.focus.toLowerCase()}.`;
    return {major,score,reason,index};
  }).sort((a,b)=>b.score-a.score || a.index-b.index);
  // No evidence: offer intentionally diverse starting points, with no personal-fit claim.
  const examples=['CN1','CN5','CN21','CN9','CN18'];
  const evidenced=ranked.filter(r=>r.score>0).slice(0,3);
  const chosen=active===0
    ? examples.slice(0,3).map(code=>ranked.find(r=>r.major.code===code)!)
    : [...evidenced,...examples.map(code=>ranked.find(r=>r.major.code===code)!)
        .filter(r=>!evidenced.some(e=>e.major.code===r.major.code) &&
          !evidenced.some(e=>e.major.group===r.major.group))].slice(0,3);
  return {stamp:active ? top : null,uncertain,recommendations:chosen.map(({major,score,reason})=>({
    major,score,reason:active ? reason : `Một ngành để bắt đầu khám phá: ${major.focus.toLowerCase()}.`
  })),groupScores:scores};
}
export function sharedResult(codes:string[],stamp:string|null):QuizResult|null {
  const unique=[...new Set(codes)];
  if(unique.length!==3 || unique.some(code=>!MAJORS.some(m=>m.code===code))) return null;
  const validStamp=stamp && Object.hasOwn(GROUPS,stamp) ? stamp as GroupId : null;
  return {stamp:validStamp,uncertain:true,groupScores:Object.fromEntries(GROUP_IDS.map(id=>[id,0])) as Record<GroupId,number>,
    recommendations:unique.map(code=>({major:MAJORS.find(m=>m.code===code)!,score:0,reason:'Một ngành trong kết quả đã chia sẻ. Hãy mở chương trình đào tạo UET để tìm hiểu sâu hơn.'}))};
}
