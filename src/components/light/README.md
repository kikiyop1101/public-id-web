# 빛 — 코드로 짓는 3D 장면

선·점·면을 작업자(worker)가 계산하고 `stage.ts`가 WebGL2(three.js)로 그린다. 그림 파일을 부르지 않고 형상을 모두 코드로 짓는다(퍼이만 우리 모형에서 뽑은 `public/light/pui.bin`).

| 파일 | 하는 일 |
|---|---|
| `kit.ts` | 형상을 적는 붓(`Ink`), 색(`TONE`), 움직임(`RIG`) |
| `letters.ts` · `shapes.ts` | 글자·로고를 형상으로, 화면·종이·배너·기둥 같은 공용 물건 |
| `stage.ts` · `shaders.ts` | 카메라, 바닥 반사, 번지는 빛, 장면이 바뀔 때 빛 타래, 느린 기기에서 덜어 내기 |
| `gate.ts` | 로고의 다리(아치)와 그 창의 시공 영상. `stage.pass` 0~1 = 아치 속으로 들어간 정도 |
| `mount.ts` | 캔버스에 켜고 끄기(리액트 없이도 됨 — 시안 사이트가 이것을 쓴다) |
| `home/` | 홈의 여섯 장면과 첫 화면(`LightHero.tsx`) |
| `gallery/` | 시안 사이트(public-greensign.com) 첫 화면의 전시장: 걸린 시안·영상 필름·웹툰 두루마리. 이 저장소의 화면에는 쓰지 않고, 고친 뒤 볼트 `Agent\관리본부\tools\design-share\`에서 `node hall_build.mjs` → `python publish.py --rebuild`로 올린다 |

- 장면 하나만 멈춰 보기: 주소 뒤에 `?scene=safety&at=8`. `&pass=0.5`를 더하면 아치를 반쯤 지난 모습.
- 가로로 넓은 화면의 자리는 `Pose.within`이 화면 크기로 정한다: 아치 오른쪽 끝을 본문 오른쪽 선에 맞춘다(12-31 대표 "너무 오른쪽으로 몰린 느낌"). `hero.module.css`와 시안 사이트 `landing_light.py`의 멈춘 그림 `object-position`이 같은 식이니 함께 고친다. 멈춘 그림은 카메라가 보는 점을 가로 64%(`within = 0.28`)에 두고 2400×1126으로 찍는다.
- 장면·카메라(`home/plans.ts`)·아치를 고치면 `public/light/first-*.webp`(첫 그림)와 `close-*.webp`(맨 아래 상담 자리)를 다시 찍는다. 찍는 도구 = `시스템-외부보관\5-작업기록\화면-시안\2026-12-31-빛의-다리\dev\`(`serve.mjs`를 켠 뒤 `shot.mjs`·`bare.mjs`). 새 그림은 파일 이름을 바꿔 올린다(캐시).
- 노란발자국은 정본 그림에서 뽑은 `public/light/feet.webp`·`stopline.webp`만 쓴다. 자리는 인도 위, 발가락은 차도 쪽, 멈춤선은 점자블록 바로 뒤.
- 그래픽카드가 없거나 초당 8장 아래가 3초 이어지는 기기는 3D를 끄고 WebGL 없는 기기와 같은 그림을 보인다(`Stage`의 `failIfMajorPerformanceCaveat`·`onSlow`). 그래픽카드 없이 도는 캡처 도구에서도 그 그림이 찍힌다.
- 첫 그림 전에 `stage.warm()`이 셰이더를 뒤에서 준비한다. 빼면 켜지는 순간 화면이 1초쯤 멈춘다.
