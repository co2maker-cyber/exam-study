# HANDOFF — 기출 반복 학습 사이트 (2026-11-24)

## 목표
- GitHub Pages 정적 학습 사이트: AWS CLF-C02 191 + 네트워크관리사 2급 450 + 전자회로컴퓨터실습 254(예상문제) 풀이, 학습 연구 기반 복습, 실기 실습장

## 현황
✓ 배포: https://co2maker-cyber.github.io/exam-study/ (repo co2maker-cyber/exam-study, main, 최신 a65a922, Pages success)
✓ 실기 실습장: windows/·linux/ 추가(3rd- 저장소 복사), 상단 '실기' 메뉴(renderLabs, 완료 수 localStorage winlab.done·lxlab.done·routerLab.v1)
✓ router/ Tab 완성 개선(engine.js complete(): 공통 접두사·후보 목록·인터페이스명·do·하위모드 fallback), 사용자 모드 show 허용(commands.js S.USER_SHOW)
✓ 학습 엔진 개편(app.js): 간격 반복 IV=[0,1,3,7,16,35,80]일, 오늘의 학습(plan()), 확신도(확실/애매/찍음), 착각 교정(hyper), 연속 재학습(RELEARN_GAP=4), 교차 학습(interleave), 먼저 떠올리기, 학습 원리 페이지(renderScience, 논문 16편)
✓ 힌트(useHint: 오답 지우기×2 → 핵심 단서 clueText), 채점 후 보기별 이유(parseExpl, whyHTML)
✓ 서브넷 연습장(subnet/): 계산 과제 12개 + 예상 문제 모드(EXAM 16유형, 4지선다, 저장 키 subnetLab.done·stats·settings·exam)
✓ 전자회로컴퓨터실습 과목(category "ecc", addEcc): data/ecc-1.js(1~3주차 51)·ecc-2.js(4~5주차 53)·ecc-3.js(9·11~15주차 + IoT 실습③ WiFi 대시보드 150, ID ecc-105~254), 합계 254, glossary-ecc.js 77개, 정답표-전자회로컴퓨터실습.md. 원본 강의 week1~5·9·11·12 pdf, week13~15 pptx, iot_week13_wifi_dashboard.pdf(표지는 「사물인터넷 실무 Week 11 실습③」). 6·7·8·10주차 자료 없음(8주차=중간고사, 16주차=기말). 새 주차는 ecc-4.js로 추가(기존 ID 유지). 정답 위치 ①~④ 균등(64/64/64/62, 미니퀴즈·숫자 오름차순 보기는 원래 순서)
✓ 강의자료 연속 보기 slides/index.html(단독 페이지): slides/img/*.webp 1280×720 + *-t.webp 썸네일(총 680개, 9.4MB), slides/decks.js(window.DECKS: id·week·title·pages[{t,x,n}]). pptx는 soffice로 pdf 변환 → pdftoppm -r 120 → PIL webp q74. localStorage slidesView.v1, 주소 #w09-3 형식. 새 주차 추가 = 이미지 만들고 decks.js에 덱 추가(스크래치 build_index.py 방식). app.js slideLink(q)로 해설에 주차 링크, 홈 ecc일 때 카드
✓ 정보통신 유지보수 과목 삭제(2026-12-09, 사용자 지시)
✓ 영어 약어 풀이: data/abbr.js(ABBR·ABBR_GROUPS·ABBR_ALIAS, 426항목), abbrHTML/abbrBox, 풀이 전 문제 속 약어만
✗ 네트워크관리사 그림 88문항 미추가 — 원본 md가 img/*.png 참조, 그림 파일 미제공(hwpx엔 미리보기만)
✗ 414·432번 제외 — 공식 정답 갈림

## 결정사항
- 실습(router/windows/linux)·practice.js는 개편 대상 아님 — 사용자 지시
- 풀이 전 보기 속 약어는 풀지 않음 — 답 노출 방지
- 가짜 보기 용어(1000Base-NX·BX·AX)는 약어 사전에서 제외
- 힌트 1개 사용 → 간격 유지, 2개 이상 → guess 처리(다음 날)
- 오답노트 졸업 = 서로 다른 날 2회 연속 정답
- 워터마크(multicore-it.com) 그림·IP-MPLS 구성도는 그림 문제에서 제외
- 스크립트·CSS 주소에 ?v=20261209b 캐시 버전 — 수정 시 index.html에서 버전 올릴 것

## 이슈/주의
- 사용자 요청: 결과 보고마다 사이트·router/ 링크 표시, 한국어
- 사용자 지적: 휴대폰에서 확신도 버튼 글자 "확실해/요" 두 줄로 잘림 — 수정 제안만 함(미응답)
- 사용자는 근거를 물으면 코딩 말고 논문 기반 설명을 원함
- github.io 접속 차단 → 배포 확인은 gh api만; Pages 빌드가 안 뜨면 빈 커밋으로 재실행(9ade999 때 발생)
- push 시 `fatal: expected 'acknowledgments'` 경고 무시 가능
- 로컬 저장 키 examStudy.v1(stats·wrong·known·custom·srs·days·settings), 이전 기록은 normalize()가 srs로 변환

## 다음 할 일
1. 사용자 다음 요청 대기 — 후보: 확신도 버튼 줄바꿈 수정(style.css .conf-btns), img/ 받으면 net2 그림 88문항 추가
2. 변경 시 검증(node --check, playwright) → 정답표 재생성 → commit·push → 배포 확인 → 링크 안내

## 참조
- 파일: /home/user/exam-study/app.js(학습 엔진·UI), style.css, index.html, data/bank.js(addSet/addNet/addIct, CATEGORIES), data/abbr.js
- 원본: /root/.claude/uploads/e26af7ff-f18d-5411-be64-bea499dc4b09/ (net2 md, 강의자료 pdf·docx)
- 테스트 스크립트(휘발): /tmp/claude-0/-home-user-exam-study/e26af7ff-f18d-5411-be64-bea499dc4b09/scratchpad/ learn.js, hint.js, abbr-test.js, rall.js·rtest.js(라우터 회귀 `node rall.js /home/user/exam-study/router`)
- 명령: `python3 -m http.server 8765` (repo 루트)
- 배포 확인: `gh api "repos/co2maker-cyber/exam-study/actions/runs?per_page=1" --jq '.workflow_runs[0] | "\(.head_sha[0:7]) \(.status) \(.conclusion)"'`
- 커밋 끝: `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` + `Claude-Session: https://claude.ai/code/session_01Y4YTP63jL46f9VsU3fQ9jX`
- 링크: https://co2maker-cyber.github.io/exam-study/ · https://co2maker-cyber.github.io/exam-study/router/
