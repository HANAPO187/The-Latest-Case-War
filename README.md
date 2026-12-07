# 법학 전쟁시대 — 최신판례 OX 공방전

변호사시험 대비 최신판례 OX 게임 (형사법 · 민사법 · 공법)
출처: 강사 최신판례 문제집

## 파일 구성
| 파일 | 역할 |
|---|---|
| index.html | 게임 본체 |
| questions.js | 문제은행 (954문항) |
| firebase-config.js | 랭킹 서버 연결값 (직접 채워야 함) |
| firestore.rules | 랭킹 보안 규칙 (Firebase 콘솔에 붙여넣기) |

---

## 1단계. GitHub에 올리기 (무료)
1. https://github.com 가입 → 오른쪽 위 **+** → **New repository**
2. 이름 입력(예: `beopwar`) → **Public** 선택 → **Create repository**
3. 화면의 **uploading an existing file** 클릭 → 이 폴더의 파일 4~5개를 끌어다 놓기 → **Commit changes**
4. 저장소 **Settings → Pages** → Branch를 **main / (root)** 로 고르고 **Save**
5. 1~2분 뒤 `https://내아이디.github.io/beopwar/` 링크가 생깁니다.

여기까지만 해도 게임은 누구나 로그인 없이 할 수 있습니다. (랭킹은 각자 기기에만 저장)

## 2단계. 공유 랭킹 켜기 (Firebase, 무료)
1. https://console.firebase.google.com → 구글 계정 로그인 → **프로젝트 추가**
   - Google 애널리틱스는 꺼도 됩니다. 요금제는 기본(Spark, 무료) 그대로 두세요.
2. 왼쪽 메뉴 **빌드 → Firestore Database → 데이터베이스 만들기**
   - 위치: `asia-northeast3 (서울)` 추천 → **프로덕션 모드**로 시작
3. Firestore 화면의 **규칙** 탭 → 내용을 전부 지우고 `firestore.rules` 파일 내용을 붙여넣기 → **게시**
4. **프로젝트 설정(톱니바퀴) → 일반 → 내 앱 → 웹(</>) 아이콘** → 앱 이름 입력 → 등록
   - 나오는 `firebaseConfig = { apiKey: ..., ... }` 값을 복사
5. GitHub 저장소에서 `firebase-config.js` 클릭 → 연필(수정) 아이콘 → `여기에_...` 부분을 복사한 값으로 바꾸기 → **Commit changes**
6. 1~2분 뒤 게임을 새로고침하고 한 판 해 보세요. 결과 화면에 "공유 랭킹에 기록되었습니다!"가 나오면 완료입니다.

## 랭킹 방식
- 게임 시작 화면의 **닉네임**으로 기록됩니다. 로그인 필요 없음.
- 랭킹표는 닉네임별 최고 점수 상위 30명을 보여 줍니다.
- 5문제 이상 푼 판만 공유 랭킹에 올라갑니다.
- 기록은 수정·삭제가 막혀 있습니다. 장난 기록을 지우려면 Firebase 콘솔 → Firestore → 해당 기록을 직접 삭제하세요.
- 로그인 없는 방식이라 같은 닉네임을 다른 사람이 쓰는 것은 막을 수 없습니다.

---

## 변론의 정석 — 민사소송 체험 게임 (`/byeonron/`)
변호사가 되어 민사소송을 처음부터 판결까지 진행하는 역전재판식 게임. 법정에서 양측이 사실관계와 서증을 들어 주장·반박하고, 플레이어는 주장 선택·증거 제시·증인 반대신문으로 공방을 이끈다. 공방 끝에 법적 쟁점이 터지면 O·X 또는 3~4지 선택형으로 판단하고, 오답이면 그 판단의 법적 효과(각하·기각·일부인용)를 그대로 받는다.

- 주소: `https://hanapo187.github.io/The-Latest-Case-War/byeonron/`
- 파일: `byeonron/index.html`(게임 본체), `byeonron/cases.js`(사건·O/X 쟁점 데이터), `byeonron/debates.js`·`debates2.js`(증거서류·법정 공방·증인신문 데이터), `byeonron/mcq.js`(선택형 쟁점) — 현재 사건 6개, 판단 쟁점 114개(O/X 57 · 선택형 57), 법정 공방 53개
- 출제 근거: 정연석 『로스쿨 민법의 정석(9판)』, 『The Basic 민사소송법(2026.05)』, 『최신 2.5개년 민사판례 총정리(26.09)』
- 랭킹: 위 Firebase 프로젝트의 `rank_byeonron` 컬렉션을 함께 씁니다. **`firestore.rules`에 `rank_byeonron` 규칙이 추가되었으므로, Firebase 콘솔 → Firestore → 규칙 탭에 이 파일 내용을 다시 붙여넣고 게시해야 공유 랭킹이 켜집니다.** 게시 전에는 각자 기기에만 기록됩니다.
