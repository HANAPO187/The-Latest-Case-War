// Firebase 콘솔 → 프로젝트 설정 → 내 앱(웹) → "SDK 설정 및 구성"에 나오는 값을 그대로 붙여넣으세요.
// 이 값은 공개되어도 괜찮은 값입니다. (보안은 firestore.rules 규칙이 담당합니다)
// 값을 채우지 않으면 게임은 정상 작동하고, 랭킹만 '이 기기 저장'으로 동작합니다.
window.FIREBASE_CONFIG = {
  apiKey: "여기에_apiKey",
  authDomain: "여기에_authDomain",
  projectId: "여기에_projectId",
  storageBucket: "여기에_storageBucket",
  messagingSenderId: "여기에_messagingSenderId",
  appId: "여기에_appId"
};
