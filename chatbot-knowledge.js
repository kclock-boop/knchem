const suggestedQuestions = [
  '수요기업 준비자료는?',
  '대표 LOT는 어떻게 고르나요?',
  '오늘 합의할 사항은?',
];

const meetingTopics = [
  {
    terms: /자료|준비|제공/u,
    paragraphs: ['대표 배치 1건의 작업일지·생산량·품질검사 결과와 ERP 실적, 최근 설비정지 사례 1건을 준비합니다. 자료별 담당자와 제공 기한은 1차 회의에서 정합니다.'],
    links: [['수요기업 준비사항', '#prep']],
  },
  {
    terms: /lot|로트|배치|추적|품질/u,
    paragraphs: ['대표 브레이크패드 원료 배치 하나를 정하고 입고검사, 가공, 품질검사, 포장·출고의 기록을 대조합니다. 각 기록에 배치를 구분할 공통번호가 있는지 확인합니다.'],
    links: [['현장순회 안건', '#diagnosis']],
  },
  {
    terms: /설비|정비|파쇄|유도로|정지/u,
    paragraphs: ['원료 투입과 수작업 파쇄 구간의 동선, 작업·대기 시간을 확인합니다. 유도로 또는 분쇄기 중 생산 차질이 컸던 설비의 정지·재가동 시각과 정비 기록을 대조합니다.'],
    links: [['현장순회 안건', '#diagnosis']],
  },
  {
    terms: /지원사업|협약|구축/u,
    paragraphs: ['이번 회의에서는 먼저 개선할 작업, 수집할 데이터와 기초 구축 범위를 정합니다. 협약 기간, 회차 운영과 증빙 기준은 운영기관 안내에 따라 확인합니다.'],
    links: [['스마트공장 자료실', '#library']],
  },
  {
    terms: /일지|증빙|결과/u,
    paragraphs: ['실제 수행 일시와 참석자, 현장 확인 내용, 합의 사항, 후속 조치를 수행일지에 기록합니다. 필요한 증빙과 서명 기준은 운영기관 안내를 확인합니다.'],
    links: [['수행일지와 증빙', '#records']],
  },
  {
    terms: /합의|방문|일정|킥오프|회의/u,
    paragraphs: ['먼저 개선할 작업과 측정 방법, 자료 담당자와 제공일, 다음 방문의 일시·참석자·범위를 정합니다. 2차 방문일은 현장에서 협의합니다.'],
    links: [['오늘 합의할 사항', '#decisions'], ['2차 현장진단 준비', '#next-visit']],
  },
];

function getChatReply(question, previousTopic) {
  const followup = /^(출처|자세히|정리|예시|다시)/u.test(question.trim());
  const topic = meetingTopics.find(({ terms }) => terms.test(question.toLowerCase())) || (followup ? previousTopic : null);
  if (topic) return { ...topic, topic };
  return {
    topic: previousTopic,
    paragraphs: ['이 회의자료에서 다루는 수요기업 준비자료, 배치 추적, 설비 정지, 오늘 합의사항을 질문해 주세요.'],
    links: [['회의 안건 전체', '#agenda']],
  };
}
