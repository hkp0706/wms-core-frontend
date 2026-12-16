// 재고 검색에 사용하는 구역 코드
// A 신품 / B MINT / C EXCELLENT / D NORMAL / E 반려·폐기 격리
// 응답의 zone은 "B-3-1" 같은 상세 위치 표시값
export const INVENTORY_ZONES = ['A', 'B', 'C', 'D', 'E'] as const;

export type InventoryZone = (typeof INVENTORY_ZONES)[number];