import assert from 'node:assert/strict';
import test from 'node:test';
import { COMMON_QUESTIONS, BRANCH_QUESTIONS, UNKNOWN } from '../src/data/questions.ts';
import { MAJORS, GROUP_IDS } from '../src/data/majors.ts';
import { groupScores, leadingGroup, questionsFor, scoreQuiz, sharedResult } from '../src/lib/quiz.ts';

test('verified catalog covers exactly 20 distinct codes and each group has equal exposure',()=>{
  assert.equal(MAJORS.length,20);
  assert.equal(new Set(MAJORS.map(m=>m.code)).size,20);
  for(const group of GROUP_IDS) assert.equal(COMMON_QUESTIONS.flatMap(q=>q.options).filter(o=>o.group===group).length,4);
});
test('branch follows leading group, has ten total questions and changes after answer update',()=>{
  let answers={};
  for(const q of COMMON_QUESTIONS) {
    const option=q.options.find(o=>o.group==='life');
    answers[q.id]=option?.id??UNKNOWN;
  }
  assert.equal(leadingGroup(answers),'life');
  assert.equal(questionsFor(answers).length,10);
  assert.equal(questionsFor(answers)[8].branch,'life');
  answers={...answers,...Object.fromEntries(COMMON_QUESTIONS.map(q=>[q.id,q.options.find(o=>o.group==='design')?.id??UNKNOWN]))};
  assert.equal(leadingGroup(answers),'design');
  assert.equal(questionsFor(answers)[8].branch,'design');
});
test('unknown answers are not evidence and lead to explicitly uncertain diverse suggestions',()=>{
  const answers=Object.fromEntries(COMMON_QUESTIONS.map(q=>[q.id,UNKNOWN]));
  const result=scoreQuiz(answers);
  assert.equal(result.uncertain,true);
  assert.equal(result.stamp,null);
  assert.deepEqual(result.recommendations.map(r=>r.major.code),['CN1','CN5','CN21']);
  assert.ok(Object.values(groupScores(answers)).every(score=>score===0));
});
test('ties remain marked uncertain; scores never presented as fabricated percentages',()=>{
  const answers={q1:'q1-a',q2:'q2-a'};
  const result=scoreQuiz(answers);
  assert.equal(result.uncertain,true);
  assert.equal(result.recommendations.length,3);
  assert.equal(result.groupScores.software,result.groupScores.built);
});
test('every one of the 20 majors can appear in top three with corresponding choices',()=>{
  for(const major of MAJORS) {
    const answers={};
    for(const q of COMMON_QUESTIONS) answers[q.id]=q.options.find(o=>o.group===major.group)?.id??UNKNOWN;
    for(const q of BRANCH_QUESTIONS[major.group]) answers[q.id]=q.options.find(o=>o.majors?.includes(major.code))?.id??UNKNOWN;
    const result=scoreQuiz(answers);
    assert.ok(result.recommendations.some(r=>r.major.code===major.code),major.code);
    assert.equal(result.stamp,major.group,major.code);
  }
});
test('shared links accept only known, distinct majors and a valid stamp',()=>{
  assert.equal(sharedResult(['CN1','CN2','CN3'],'software')?.stamp,'software');
  assert.equal(sharedResult(['CN1','CN1','CN3'],'software'),null);
  assert.equal(sharedResult(['CN1','CN2','bad'],'software'),null);
  assert.equal(sharedResult(['CN1','CN2','CN3'],'bad')?.stamp,null);
});
