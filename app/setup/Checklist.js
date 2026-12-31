'use client'
import {useState} from 'react'
import {Download,Printer} from 'lucide-react'

const support='https://www.samsung.com/sec/support/model/SL-X5230NR/'
const methods=['Smart Scan','SFTP · FTP']
const prepare=[
  ['기기 상태 확인','용지함에 A4 용지를 넣고 전원과 네트워크 케이블을 확인하세요. 오류가 없으면 원본 한 장을 복사해 용지가 정상적으로 나오는지 보세요.'],
  ['복합기 IP 확인','복합기 화면의 네트워크 정보 또는 네트워크 구성 보고서에서 IPv4 주소를 확인하세요. IP는 기기를 찾는 주소입니다. 주소를 고정해야 한다면 전산 담당자에게 예약을 요청하세요.'],
  ['PC 연결 확인','PC를 복합기와 통신할 수 있는 사내망에 연결하세요. PC에서 브라우저 주소창에 https:// 다음으로 복합기 IP를 입력해 해당 기기 화면인지 확인하세요. 인증서 경고가 나오면 담당자에게 확인하세요.']
]
const printSteps=[
  ['Windows 종류 확인','PC에서 설정 → 시스템 → 정보 → 시스템 종류를 확인하세요. 아래 설치 예시는 Windows 10·11 64비트용입니다.'],
  ['인쇄 프로그램 받기','삼성전자 자료실에서 모델명 SL-X5230NR을 확인하세요. 드라이버 탭에서 Universal Print Driver PCL6 중 Win11,10 64bit용 exe를 받으세요.'],
  ['프린터 추가','받은 설치 파일을 실행하고 네트워크 연결을 선택하세요. 검색된 기기의 IP가 앞에서 확인한 복합기 IP와 같은지 보고 설치하세요.'],
  ['시험 인쇄','Windows 검색에서 프린터 및 스캐너를 열고 설치한 프린터 → 프린터 속성 → 테스트 페이지 인쇄를 선택하세요. 방금 설치한 복합기에서 종이가 나오는지 확인하세요.']
]
const smart=[
  ['복합기에서 Smart Scan 확인','홈 화면에 Smart Scan 앱이 있는지 확인하세요. 없다면 설치 담당자가 삼성 자료실의 응용프로그램 → Scan Assistant (Smart Scan 복합기 설치용) 안내에 따라 먼저 기기에 설치해야 합니다.'],
  ['PC용 프로그램 설치','같은 자료실에서 Scan Assistant (Smart Scan PC 설치용)을 받으세요. 압축을 풀고 설치 프로그램을 실행해 설치 폴더를 정하세요. 바탕화면의 Smart Scan Download를 여세요.'],
  ['스캔함 등록','기본 탭의 장치 IP/Hostname에 복합기 IP를 입력하거나 검색해 선택하세요. 새 스캔함 이름과 숫자 PIN을 정하고 스캔함 등록을 누르세요. 이미 만든 스캔함은 기존 이름과 PIN을 사용하세요.'],
  ['저장할 폴더 선택','다운로드 폴더 옆의 … 버튼으로 사용할 폴더를 지정하세요. 사용자별 폴더를 만들어 두면 다른 사람의 문서와 섞이지 않습니다.'],
  ['첫 문서 내려받기','복합기에서 Smart Scan → 내 스캔함을 선택하세요. 원본 한 장을 넣고 PDF로 스캔한 뒤 PC에서 새 문서 다운로드를 누르세요. 지정한 폴더에서 파일을 여세요.'],
  ['자동 저장은 필요할 때만','설정 탭에서 자동 다운로드를 켜고 화면의 시간 단위에 맞춰 간격을 선택하세요. 5분 간격이라면 초 단위 화면에서는 300을 입력합니다. 프로그램을 켜 둔 채 새 스캔 파일이 들어오는지 확인하세요.']
]
const server=[
  ['수신할 PC 준비','회사에서 승인한 SFTP 서버 또는 FTP 수신 프로그램을 PC에 설치하세요. 저장 폴더를 정하고 해당 폴더에만 필요한 권한을 가진 전용 계정을 만드세요. 익명 인증은 끄세요.'],
  ['PC 주소와 포트 확인','수신 프로그램에서 내 PC IP와 실제 포트를 확인하세요. 기본 포트는 SFTP 22, FTP 21입니다. 수신 프로그램을 실행한 상태로 두세요.'],
  ['복합기 관리 화면 접속','PC 브라우저에서 복합기 IP로 접속해 승인된 관리자 계정으로 로그인하세요. 스캔/디지털 전송 → 스캔 후 네트워크 폴더로 전송 설정 → 빠른 설정 → 추가를 선택하세요.'],
  ['바로가기 이름 지정','빠른 설정 이름에 사용자가 알아보기 쉬운 이름을 넣고 다음을 누르세요. 공유 폴더 또는 FTP 폴더에 저장에서 추가를 선택하세요.'],
  ['PC로 보낼 경로 등록','FTP 서버에 저장에서 PC와 같은 전송 방식을 선택하세요. 서버 칸에 수신 PC IP를 입력하고 포트와 전용 계정 정보를 맞추세요. 경로를 묻는 경우 서버에서 허용한 상대 경로를 사용하세요. SFTP 항목이 없다면 담당자에게 지원 여부를 확인하세요.'],
  ['권한 확인과 시험 전송','이용 권한 확인을 눌러 성공 메시지를 확인한 뒤 다음을 눌러 저장을 마치세요. 복합기에서 빠른 설정 → 방금 만든 이름을 선택해 한 장을 스캔하고 PC 폴더에서 PDF를 여세요.']
]
const finish=[
  ['출력 품질 확인','실제 문서에서 필요한 컬러·흑백과 양면 옵션을 시험하세요. 사무실에서 구분하기 쉬운 프린터 이름으로 정리하세요.'],
  ['사용자에게 인계','사용자가 직접 한 장을 스캔하고 저장 폴더에서 파일을 열어 보도록 하세요. 프린터 이름과 저장 위치를 알려주고 관리 화면에서 로그아웃하세요.']
]

export default function Checklist(){
  const [method,choose]=useState(0)
  const [done,setDone]=useState({})
  const groups=[
    ['연결','복합기와 PC 연결',prepare],
    ['인쇄','프린터 드라이버 설치',printSteps],
    ['스캔'+method,'스캔 설정',method===0?smart:server],
    ['인계'+method,'최종 점검과 인계',finish]
  ]
  const keys=groups.flatMap(([id,,steps])=>steps.map((_,i)=>id+i))
  const count=keys.filter(key=>done[key]).length
  return <>
    <div className="meter">
      <div><strong aria-live="polite">{count===keys.length?'점검 완료':count+' / '+keys.length+' 항목 확인'}</strong>
        <button onClick={()=>window.print()}><Printer size={18}/>인쇄</button>
        <button disabled={!Object.keys(done).length} onClick={()=>setDone({})}>체크 초기화</button></div>
      <progress max={keys.length} value={count}/>
      <p>확인한 항목에 체크하세요. 새로고침하면 기록이 사라집니다. IP와 비밀번호는 이 페이지에 입력하지 않습니다.</p>
    </div>
    {groups.map(([id,title,steps],n)=><section key={id}>
      <h2>{n+1}. {title}</h2>
      {n===2&&<>
        <p>한 가지 방법을 선택하세요. 복합기에 스캔함이 있다면 Smart Scan을, 회사에서 수신 서버를 운영한다면 SFTP를 사용하세요.</p>
        <div className="pick">{methods.map((label,i)=><button key={label} aria-pressed={method===i} onClick={()=>choose(i)}>{label}</button>)}</div>
        <div className="address">{method===0?'PC가 복합기에서 파일을 가져옵니다. PC 프로그램에 복합기 IP를 입력하세요.':'복합기가 PC로 파일을 보냅니다. 복합기 서버 설정에 PC IP를 입력하세요. 암호화되는 SFTP를 우선 사용하세요. 일반 FTP는 문서와 로그인 정보가 암호화되지 않으므로 사내 승인 없이 사용하지 마세요.'}</div>
      </>}
      {(n===1||n===2)&&<a className="resource" target="_blank" rel="noreferrer" href={support}><Download size={19}/>{n===1?'삼성전자 드라이버 자료실':method===0?'삼성전자 Smart Scan 자료실':'삼성전자 매뉴얼 · FTP(sFTP) Quick Guide'}</a>}
      {steps.map(([name,body],i)=><label key={name}>
        <input type="checkbox" checked={!!done[id+i]} onChange={e=>setDone({...done,[id+i]:e.target.checked})}/>
        <span><strong>{name}</strong><span>{body}</span></span>
      </label>)}
      {n===1&&<details><summary>검색 결과에 프린터가 없을 때</summary><p>Windows의 프린터 및 스캐너에서 장치 추가 → 수동으로 추가 → IP 주소 또는 호스트 이름으로 프린터 추가를 고르세요. 복합기의 IP를 넣고 앞에서 설치한 삼성 PCL6 드라이버를 선택하세요. Windows 버전에 따라 메뉴 이름이 다를 수 있습니다.</p></details>}
    </section>)}
  </>
}
