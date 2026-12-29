/* 초등 매일 학습장 — 5과목 통합 매니페스트
 *
 * 새 과목을 추가할 때:
 *   1) 아래 subjects 배열에 과목 항목을 넣고 (ready: true)
 *   2) data/<subject>-<week>.js 에 문제 팩(window.STUDY_PACKS['<subject>/<week>'])을 만들고
 *   3) 이 과목의 packs 배열에 { id, label, file } 을 등록하면 끝!
 *
 * - id      : 영문 소문자 (예: math, korean, social, science, english) — 저장 키와 제출 제목 태그에 쓰임
 * - week id : 영문 소문자·숫자·_·- (예: sample, w1, w2) — 제출 시 "[subject|week] 제목" 태그로 인코딩됨
 * - layout  : 'scratchpad' (수학: 문제 + 모눈 연습장 2단) | 'reading' (국·사·과: 넓은 1단 읽기) | 'english' (영어: 1단 읽기)
 * - ready   : false 면 탭은 보이되 '준비 중이에요' 화면을 보여 줌
 * - 학생 문제 데이터에는 답안·풀이·채점 정보를 절대 넣지 않습니다.
 *
 * 겨울방학 8주 플랜 (work/winter-plan-2027.md):
 *   1월 W1~W4 = 5학년 복습 (중급) · 2월 W5~W8 = 6학년 1학기 선행 (기본+응용)
 *   모든 과목·DAY 15문항. 지금은 W1(1월 1주차) 5과목이 열려 있습니다.
 */
window.STUDY_MANIFEST = {
  version: 2,
  title: '초등 매일 학습장',
  subjects: [
    {
      id: 'math',
      name: '수학',
      icon: '📐',
      ready: true,
      layout: 'scratchpad',
      packs: [
        { id: 'w1', label: '1월 1주차 · 5학년 복습', file: './data/math-w1.js?v=1' }
      ]
    },
    {
      id: 'korean',
      name: '국어',
      icon: '📖',
      ready: true,
      layout: 'reading',
      packs: [
        { id: 'w1', label: '1월 1주차 · 5학년 복습', file: './data/korean-w1.js?v=1' }
      ]
    },
    {
      id: 'social',
      name: '사회',
      icon: '🌍',
      ready: true,
      layout: 'reading',
      packs: [
        { id: 'w1', label: '1월 1주차 · 5학년 복습', file: './data/social-w1.js?v=1' }
      ]
    },
    {
      id: 'science',
      name: '과학',
      icon: '🔬',
      ready: true,
      layout: 'reading',
      packs: [
        { id: 'w1', label: '1월 1주차 · 5학년 복습', file: './data/science-w1.js?v=1' }
      ]
    },
    {
      id: 'english',
      name: '영어',
      icon: '🔤',
      ready: true,
      layout: 'english',
      packs: [
        { id: 'w1', label: '1월 1주차 · 5학년 복습', file: './data/english-w1.js?v=1' }
      ]
    }
  ]
};

window.STUDY_PACKS = window.STUDY_PACKS || {};
