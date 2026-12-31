import Compare from './Compare'
import {Printer,FileText} from 'lucide-react'

export const metadata = {title:'삼성 레이저 복합기 7종 비교 | 프린트케어'}

export default function Page(){
  return <>
    <header><div className="wrap bar">
      <a className="logo" href="/"><i><Printer/></i>프린트케어</a>
      <a className="agent" href="/#remote">원격지원</a>
    </div></header>
    <main className="wrap models">
      <section>
        <span className="badge">흑백 2종 · 컬러 5종</span>
        <h1>삼성 레이저 복합기 비교</h1>
        <p>주로 쓰는 종이와 인쇄할 문서의 색상을 먼저 골라 보세요. A3는 A4 두 장을 나란히 놓은 크기입니다.</p>
        <a className="guideLink" href="/samsung-lineup.pdf" target="_blank" rel="noopener noreferrer">
          <FileText size={21} aria-hidden="true"/>비교 안내서 원본 열기 (PDF · 2쪽)
        </a>
      </section>
      <Compare/>
      <section>
        <h2>모델명 읽는 법</h2>
        <p>이 7종에서 SL- 다음 글자 K는 A3 흑백, X는 A3 컬러, C는 A4 컬러를 뜻합니다. 5000번대는 MX5급, 6000번대는 MX6입니다. 숫자가 비슷해도 K6300LX는 흑백, X6300LX는 컬러입니다.</p>
        <p className="note">자료 기준은 「삼성 레이저 복합기 라인업 비교 안내서」입니다. 가격은 안내서에 기재된 참고가이며, 실제 가격과 급지 용량, 무선·팩스 지원은 판매 조건과 설치 옵션에 따라 달라질 수 있습니다. 스캔 수치는 안내서 표기이며 광학 해상도와 보정 해상도가 구분되어 있지 않습니다.</p>
        <a className="back" href="/#learn">SL-X5230NR 사용법 보기</a>
      </section>
    </main>
  </>
}
