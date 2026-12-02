# 경복궁 문화유산 탐방 앱

jQuery Mobile 1.4.5로 만든 경복궁 안내 앱입니다. 수업 교안의 3단계 순서대로 만들어서 단계마다 폴더가 따로 있습니다.

- `STEP_01/index.html` 홈 화면과 궁궐 소개(접이식 3개)
- `STEP_02/index.html` 1단계에 영상(유튜브, MP4)과 음악 2곡 대화상자 추가
- `STEP_03/index.html` 2단계에 사진 12장 갤러리와 확대 팝업 추가

`assets/`에는 세 단계가 같이 쓰는 palace.css, palace.js와 이미지, 영상, 음악이 들어 있습니다.

## 실행

VS Code Live Server로 `STEP_03/index.html`을 엽니다. jQuery와 jQuery Mobile은 CDN에서 받고, 인터넷이 안 되면 `vendor/`에 넣어 둔 같은 버전 파일을 대신 불러옵니다. 유튜브 영상만 인터넷이 필요합니다.

폴더 이름은 영문으로 둡니다. 처음에 한글 이름으로 만들었더니 영상 창을 연 상태에서 새로고침하면 404가 났습니다. jQuery Mobile이 주소의 한글 경로를 한 번 더 인코딩해서 생긴 문제였습니다.

## 자료 출처

- scene-02 ~ scene-12.jpg, palace-tour.mp4, palace-melody-1.mp3, palace-melody-2.mp3: 수업에서 받은 교육용 창작 자료
- scene-01.jpg: 수업 자료에 들어 있던 광화문 야경 사진 (내 손안에 서울)
- 유튜브 영상: 국가유산청 「온라인으로 즐기는 궁 - 밤의 경복궁, 별빛야행」
- jQuery 1.11.1, jQuery Mobile 1.4.5 (MIT)
