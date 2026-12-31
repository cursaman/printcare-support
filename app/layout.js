import 'pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css'
import './style.css'
export const metadata = { title: '베스트시스템 | 삼성 복합기 기술지원', description: '전화 상담 중 PC 원격지원 연결, 인쇄 및 스캔 문제 해결, 드라이버와 설명서 안내' }
export default function Layout({children}){
  return <html lang="ko"><body>{children}</body></html>
}
