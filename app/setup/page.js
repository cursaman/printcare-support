import {Printer} from 'lucide-react'
import Checklist from './Checklist'
import DriverLink from '../DriverLink'
import './setup.css'

export const metadata={title:'SL-X5230NR 납품 후 설정 | 베스트시스템'}

export default function Setup(){
  return <>
    <header><div className="wrap bar">
      <a href="/" className="logo"><i><Printer/></i>베스트시스템</a>
      <a className="agent" href="/#remote">원격지원</a>
    </div></header>
    <main className="wrap setup">
      <span className="badge">삼성 SL-X5230NR · Windows 10 / 11 64비트</span>
      <h1>납품 후 복합기 설정</h1>
      <p>복합기 한 대를 사무실 네트워크에 연결하고, 사용할 PC마다 인쇄와 스캔을 확인하세요. 다른 모델은 해당 모델의 드라이버와 설명서를 사용하세요.</p>
      <DriverLink/>
      <Checklist/>
      <section><h2>어디에서 막혔나요?</h2>
        {[
          ['PC에서 복합기를 찾지 못해요','복합기 화면의 현재 IP와 입력한 주소를 비교하세요. PC가 손님용 Wi-Fi에 연결돼 있거나 사내망이 분리돼 있다면 전산 담당자에게 연결을 요청하세요.'],
          ['인쇄 요청은 보냈는데 종이가 안 나와요','선택한 프린터 이름과 복합기 IP를 확인하세요. 프린터 속성의 포트 탭에서 선택된 주소가 다른 경우 기존 포트를 임의로 바꾸지 말고 담당자에게 확인하세요. 용지함과 화면의 오류 표시도 살펴보세요.'],
          ['Smart Scan에서 스캔함을 찾을 수 없어요','PC와 복합기의 스캔함 이름과 숫자 PIN이 일치하는지 확인하세요. 새 문서 다운로드가 되는데 자동으로 저장되지 않으면 프로그램 실행 상태와 자동 다운로드 간격을 확인하세요.'],
          ['이용 권한 확인이 실패해요','PC 수신 프로그램이 실행 중인지, PC IP와 전송 방식, 포트가 일치하는지 확인하세요. 지정 폴더 쓰기 권한과 사내 방화벽 허용 범위는 전산 담당자에게 확인하세요.'],
          ['스캔은 됐는데 파일을 못 찾겠어요','Smart Scan은 기본 탭의 다운로드 폴더, SFTP·FTP는 PC 수신 프로그램에서 지정한 저장 위치를 여세요. 날짜순으로 정렬해 방금 만든 PDF를 확인하세요.']
        ].map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}
      </section>
      <p className="refs">추가 자료　<a href="https://www.samsung.com/sec/support/model/SL-X5230NR/" target="_blank" rel="noreferrer">SL-X5230NR 매뉴얼과 다운로드</a> · <a href="https://support.microsoft.com/ko-kr/windows/hardware/printer/fix-printer-connection-and-printing-problems-in-windows" target="_blank" rel="noreferrer">Windows 프린터 문제 해결</a></p>
    </main>
  </>
}
