네오판넬 도로 참조 자료 · 2026년 12월 14일 기준
© OpenStreetMap contributors · Open Database License (ODbL) 1.0
https://www.openstreetmap.org/copyright
https://opendatacommons.org/licenses/odbl/1-0/

이 가공 데이터베이스는 ODbL 1.0으로 제공합니다. 원본은 Geofabrik의
대한민국 OSM 추출본입니다. 도로 중심선은 현황과 다를 수 있습니다.
원본 https://download.geofabrik.de/asia/south-korea/south-korea-261214.osm.pbf

전체 다운로드
https://junghakrok-prog.github.io/roads-2612/SHA256SUMS.txt 에 있는
각 파일을 https://junghakrok-prog.github.io/roads-2612/ 아래에서 받으세요.
목록에는 묶음별 SHA-256과 파일명이 있습니다. 232개 합계 19,374,143바이트.

구성
각 X-Y.bin은 경도×4, 위도×4를 내림한 0.25도 격자입니다.
경계 0.004도까지 중복해 한 파일로 근처 도로를 비교할 수 있습니다.
508,920개 도로에 명시된 항목만 수록합니다. 중복은 원본 way ID로 구분합니다.
노면 388,360개 · 농로 등급 237,019개 · 차로 수 93,739개 · 폭 4,529개 · 경사 111개.
도로 등급과 모양을 대조해 일부 구간에 사용합니다. 측량값이 아닙니다.

파일 형식
gzip 해제 후 처음 12바이트는 NRD1, X와 Y 각 uint16, 레코드 수 uint32입니다.
고정 길이 정수는 리틀 엔디언입니다. V는 unsigned LEB128 가변 길이 정수,
Z는 ZigZag 변환 후 V로 기록한 부호 있는 정수입니다.
각 레코드의 순서는 다음과 같습니다.
- 첫 ID 또는 직전 way ID와의 차이 V
- 도로 등급, surface, lanes, tracktype 숫자 각 1바이트
- 폭(cm) V, 경사 V, 점 개수 V
- 첫 점의 경도 V와 위도 V, 이후 직전 점과 경도·위도 차이 각각 Z
경위도 단위는 0.00001도입니다. 경사는 원본 선 방향으로 부호를 둔 0.1% 단위를
ZigZag 변환한 뒤 1을 더합니다. 도로 등급 이외의 속성은 0이면 미상입니다.
도로 등급 0부터 minor service track path primary secondary tertiary trunk motorway
surface 1부터 asphalt concrete dirt unpaved earth paved ground gravel paving_stones wood
compacted sett rock concrete:plates sand mud grass grass_paver concrete:lanes
fine_gravel cobblestone paving_stones:30 bricks metal stone pebblestone
gravel_turf clay stepping_stones soil brick
