네오판넬 횡단보도 참조 자료 · 2026년 12월 14일 기준
© OpenStreetMap contributors · Open Database License (ODbL) 1.0
https://www.openstreetmap.org/copyright
https://opendatacommons.org/licenses/odbl/1-0/

이 가공 데이터베이스는 ODbL 1.0으로 제공합니다. 원본은 Geofabrik의 대한민국 OSM 추출본입니다.
https://download.geofabrik.de/asia/south-korea/south-korea-261214.osm.pbf

전체 다운로드
https://junghakrok-prog.github.io/crossings-2612/SHA256SUMS.txt 에 있는
각 파일을 https://junghakrok-prog.github.io/crossings-2612/ 아래에서 받으세요.
125개 파일 합계 686,436바이트입니다.

자료 구성
X-Y.bin은 경도×4와 위도×4를 내림한 0.25도 격자이며 동서 0.005도,
남북 0.004도 범위 안의 인접 격자에도 선을 중복 수록합니다. 자료가 없는 격자는 생략합니다.
gzip 해제 후 UTF-8 JSON [X,Y,행목록]을 읽습니다.
한 행은 [표시 유형,경도1,위도1,경도2,위도2,…]이며 경위도는 0.000001도 단위 정수입니다.
유형 1은 표시 있음·무늬 미확인 27,457개, 2는 zebra 6,022개, 3은 zebra:double 1,088개입니다.
격자 중복을 제외한 수록 선은 총 34,567개입니다.

highway=footway와 footway=crossing이 함께 있고 선 또는 연결 노드에서
노면 표시를 확인한 구간만 수록했습니다. 신호 정보만 있는 곳은 생략합니다.
실제 도색의 폭과 상태, 신호기 위치·운영 여부와 통행 가능 여부는 확인되지 않았습니다.
지도 누락 및 현황 차이가 있을 수 있으며 3D 배경 참고용입니다.
