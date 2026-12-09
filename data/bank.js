/*
 * 문제 은행 공통 설정
 * ------------------------------------------------------------
 * 각 회차 파일(set1.js ~ set4.js)이 addSet(...)으로 문제를 등록합니다.
 *
 * 한 문제 = [영역, 문제, 보기 배열, 정답, 해설]
 *   정답: 1개면 숫자(1부터), 여러 개면 [2, 5] 처럼 배열
 *   주관식: 보기 자리에 null, 정답에 "정답" 또는 ["정답", "다른 표기"]
 *   중복 등으로 뺀 문제는 null 로 두면 번호만 건너뜁니다.
 */
window.QUESTION_BANK = window.QUESTION_BANK || [];

// 과목(카테고리) 목록 — 홈 화면에서 과목을 골라 풉니다.
window.CATEGORIES = [
  { id: "aws", name: "AWS 클라우드 프랙티셔너", short: "AWS CLF-C02" },
  { id: "net2", name: "네트워크관리사 2급 필기", short: "네트워크관리사 2급" },
  { id: "ecc", name: "전자회로컴퓨터실습", short: "전자회로실습",
    desc: "2026-2학기 강의자료(1~5주차: OT · CAD · 보드 · Blink · 측정 / 9~15주차: 소리 · 모스부호 SOS · 시리얼 디버깅 · IoT와 WiFi · Arduino IoT Cloud · 스마트 홈 원격 제어 + WiFi 대시보드 실습)로 만든 예상문제입니다(기출 아님)." }
];
window.D1 = "Domain 1 · 클라우드 개념";
window.D2 = "Domain 2 · 보안 및 규정 준수";
window.D3 = "Domain 3 · 클라우드 기술 및 서비스";
window.D4 = "Domain 4 · 결제·요금·지원";

window.addSet = function (exam, startNo, rows) {
  rows.forEach(function (r, i) {
    if (!r) return;
    var no = startNo + i;
    var q = {
      id: "aws-" + String(no).padStart(3, "0"),
      category: "aws",
      no: no,
      exam: exam,
      domain: r[0],
      question: r[1],
      answer: r[3],
      explanation: r[4]
    };
    if (r[2]) q.choices = r[2];
    window.QUESTION_BANK.push(q);
  });
};

/*
 * 네트워크관리사 2급 등록
 * 한 문제 = [번호, 문제, 보기 배열, 정답, 해설, 출제 회차("22.05 1번, 23.11 1번")]
 */
window.addNet = function (subject, rows) {
  rows.forEach(function (r) {
    if (!r) return;
    var seen = r[5] ? r[5].split(",").map(function (x) { return x.trim(); }).filter(Boolean) : [];
    window.QUESTION_BANK.push({
      id: "net2-" + String(r[0]).padStart(3, "0"),
      category: "net2",
      no: r[0],
      exam: subject,
      question: r[1],
      choices: r[2],
      answer: r[3],
      explanation: r[4],
      seen: seen,
      freq: seen.length
    });
  });
};

/*
 * 전자회로컴퓨터실습 — 강의자료로 만든 예상문제
 * 한 문제 = [문제, 보기 배열, 정답(1~4), 해설]  (번호는 등록 순서대로 자동)
 */
window.addEcc = function (section, rows) {
  rows.forEach(function (r) {
    if (!r) return;
    window.ECC_NO = (window.ECC_NO || 0) + 1;
    window.QUESTION_BANK.push({
      id: "ecc-" + String(window.ECC_NO).padStart(3, "0"),
      category: "ecc",
      exam: section,
      question: r[0],
      choices: r[1],
      answer: r[2],
      explanation: r[3]
    });
  });
};
