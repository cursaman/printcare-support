'use client'
import DriverLink from './DriverLink'
import {useRef,useState} from 'react'
import {Printer,PhoneCall,Headset,MonitorUp,ShieldCheck,ScanLine,Network,FileWarning,Download,ChevronDown,X,Copy,MousePointer2,MessageCircleMore,Check} from 'lucide-react'

const portal='https://helpu.kr/'
const guide='https://helpu.co.kr/how/simple.html'
const issues=[
 [Printer,'인쇄가 안 돼요','보낸 문서가 안 나올 때',['복합기 화면에서 용지와 토너, 오류 메시지를 확인하세요.','Windows 설정에서 프린터 및 스캐너를 검색하고 사용 중인 복합기를 선택하세요.','인쇄 대기열을 열어 멈춘 본인 작업을 취소하고, 올바른 프린터를 선택해 한 장만 다시 인쇄하세요.']],
 [ScanLine,'스캔이 안 돼요','파일이 저장되지 않을 때',['원본을 올리고 복사 한 장이 되는지 확인하세요.','PC 스캔은 스캔 프로그램에서 해당 복합기가 선택됐는지 확인하세요.','폴더 전송은 대상 PC가 켜져 있는지, 저장 폴더가 이동했는지 확인하세요. 오류 문구를 상담원에게 알려주세요.']],
 [Network,'PC에서 안 보여요','복합기 연결 확인',['PC가 회사 네트워크에 연결되어 있는지 확인하세요.','복합기의 네트워크 케이블이 빠져 있지 않은지 살펴보세요.','다른 PC에서도 인쇄가 안 되는지 확인하고 상담원에게 알려주세요. IP 주소는 기기의 네트워크 주소입니다. 위치를 모르면 상담원에게 화면에 보이는 메뉴를 읽어 주세요.']],
 [FileWarning,'용지가 걸렸어요','종이가 들어가지 않을 때',['복합기 화면에 표시된 걸림 위치와 안내 그림을 확인하세요.','뜨거운 부분은 만지지 마세요. 용지가 쉽게 빠지지 않으면 작업을 멈추고 담당자에게 요청하세요.','덮개와 용지함을 닫은 후에도 메시지가 남으면 오류 코드를 상담원에게 알려주세요.']]
]
const receiving=['복합기를 사용하는 PC에서 개인 문서를 닫고 아래 버튼으로 헬프유를 여세요.','직접 전화한 상담원이 알려 준 인증번호 6자리를 헬프유 접속 화면에 입력하세요.','안내에 따라 고객용 프로그램을 실행하면 상담원이 화면을 보고 PC를 제어할 수 있습니다. 상담 후 연결이 종료됐는지 확인하세요.']
const giving=['헬프유 상담원 프로그램을 실행하고 배정받은 상담원 계정으로 로그인하세요.','대기 목록에서 인증번호 6자리를 확인하세요. 고객에게 helpu.kr 주소와 인증번호를 안내하세요.','고객의 동의를 확인한 뒤 원격지원을 시작하세요. 테스트가 끝나면 원격지원 창을 닫고 연결 종료를 확인하세요.']
const place='덮개를 열고 글자가 아래로 향하게 종이를 유리판 모서리의 표시선에 맞춘 뒤 덮개를 닫으세요.'
const faxModes=[
 ['보내기',[
   ['원본을 놓으세요','한 장은 글자가 아래로 향하게 유리판에 놓으세요. 여러 장은 클립을 빼고 기기 위쪽 급지대의 방향 그림에 맞춰 넣으세요.'],
   ['받는 번호를 확인하세요','복합기에서 팩스를 선택하고 상대방의 팩스 번호를 입력하세요. 사무실 외선 번호가 필요하면 먼저 누르세요. 전송 전 번호를 다시 확인하세요.'],
   ['시작을 누르세요','시작 또는 흑백 시작을 누르세요. 유리판을 사용하면 화면에 따라 다음 장을 추가하거나 완료하세요. 작업 기록이나 송신 결과 보고서에서 성공 여부를 확인하세요.']
 ],'통화 중이면 자동 재시도 여부를 확인하고, 중복 전송을 피하려면 결과를 본 뒤 다시 보내세요.'],
 ['자동으로 받기',[
   ['회선을 확인하세요','팩스 전용 번호를 사용하는지 확인하세요. 전화와 번호를 함께 쓴다면 자동 응답이 음성 통화에 영향을 줄 수 있습니다.'],
   ['팩스 모드를 고르세요','팩스 설정에서 수신 또는 수신 모드를 찾아 팩스나 자동 수신을 선택하고 저장하세요. 모델마다 메뉴 이름이 다릅니다.'],
   ['한 장 받아 보세요','용지와 토너를 확인한 뒤 상대방에게 시험 문서를 요청하세요. 벨이 울린 뒤 자동으로 수신되는지 확인하세요.']
 ],'수신 기록은 있지만 종이가 나오지 않으면 용지 오류나 보안 수신 설정을 확인하세요.'],
 ['전화로 받기',[
   ['전화 모드를 고르세요','전화와 팩스를 같은 번호로 쓰고 수동 수신을 지원한다면 팩스 설정에서 수신 모드를 전화로 선택하세요.'],
   ['전화를 받으세요','벨이 울리면 복합기에 연결된 전화기의 수화기를 드세요. 삐 소리가 반복되거나 상대방이 팩스를 보낸다고 하면 다음 단계로 진행하세요.'],
   ['수신을 시작하세요','복합기에서 시작 또는 흑백 시작을 누르세요. 송신과 수신 중 선택하라는 안내가 나오면 수신을 고르세요. 수신이 시작되면 수화기를 내려놓으세요.']
 ],'전화를 먼저 끊으면 팩스가 들어오지 않을 수 있습니다. 수신이 시작됐는지 화면을 확인하세요.']
]
const tasks=[
 [Printer,'인쇄','PC 문서를 종이로',[['파일을 여세요','Windows에서 인쇄할 문서를 열고 Ctrl과 P를 함께 누르세요.'],['복합기를 선택하세요','프린터 목록에서 사용하는 복합기를 고르세요. 사무실에서 정한 이름으로 보일 수도 있습니다.'],['한 장만 출력해 보세요','페이지에 1을 입력하고, 인쇄 매수도 1로 맞춘 뒤 인쇄를 누르세요.']],'목록에 복합기가 없으면 아래에서 인쇄 프로그램을 확인하세요.',0],
 [Copy,'복사','종이 한 장을 한 부 더',[['원본을 올리세요',place],['복사를 선택하세요','복합기 화면에서 복사를 누르고 매수를 1로 맞추세요. 컬러 또는 흑백을 선택하세요.'],['시작을 누르세요','출력된 종이를 확인하고 유리판에 둔 원본도 챙기세요.']],'빈 종이가 나왔다면 원본의 글자가 유리판 쪽을 향하는지 확인하세요.',6],
 [ScanLine,'스캔','종이를 PDF 파일로',[['원본을 올리세요',place],['PC에서 스캔 프로그램을 여세요','설치된 스캔 프로그램에서 복합기를 고르고 원본 위치를 평판 또는 유리면으로 설정하세요.'],['PDF로 저장하세요','스캔을 누르고 결과를 확인하세요. 저장할 때 PDF를 선택하고 찾기 쉬운 폴더에 저장하세요.']],'프로그램이 없다면 아래 삼성전자 자료실에서 스캔 프로그램을 확인하세요.',1],
 [PhoneCall,'팩스','문서 보내고 받기']
]
function Beginner({show}){
 const [index,select]=useState(0)
 const [fax,setFax]=useState(0)
 const isFax=tasks[index][1]==='팩스'
 const helpId=fax===0?"fax-send":"fax-receive"
 const [,,description,standardSteps,standardTip,issue]=tasks[index]
 const [,steps,tip]=isFax?faxModes[fax]:[null,standardSteps,standardTip]
 return <section id="learn"><h2>무엇을 하고 싶으세요?</h2>
 <div className="choices" role="group" aria-label="복합기 작업 선택">{tasks.map(([Icon,name,sub],i)=><button key={name} aria-pressed={index===i} aria-controls="steps" onClick={()=>select(i)}><Icon/><span><strong>{name}</strong><span>{sub}</span></span></button>)}</div>
 <div id="steps" aria-live="polite" aria-label={description}>
 {isFax&&<div className="faxOptions">
 <p><b>전화선 팩스 사용 전</b>　팩스 장치가 설치된 모델에서 외부 전화선은 LINE에, 함께 쓸 전화기는 EXT에 연결하세요. 팩스 메뉴가 없으면 모델과 설치 옵션을 확인하세요.</p>
 <div role="group" aria-label="팩스 사용 방법">{faxModes.map(([label],i)=><button key={label} aria-pressed={fax===i} onClick={()=>setFax(i)}>{label}</button>)}</div>
 </div>}
 <ol>{steps.map(([name,body])=><li key={name}><strong>{name}</strong><p>{body}</p></li>)}</ol>
 {isFax&&<div className="faxSource"><a href={fax===0?'https://www.samsungsvc.co.kr/solution/25484':'https://www.samsungsvc.co.kr/solution/38590'} target="_blank" rel="noreferrer">{fax===0?'삼성전자서비스 · 팩스 설치와 송신 예시':'삼성전자서비스 · 수신 모드 안내'}</a></div>}
 <div className="tip"><p>{tip}</p>{isFax?<a href={"#"+helpId} onClick={()=>{document.getElementById(helpId).open=true}}>팩스 문제 해결</a>:<button onClick={()=>show(issue)}>잘 안 될 때</button>}</div>
 </div>
 </section>
}
const copyHelp=['유리판에 원본을 놓았다면 복합기 맨 위에 종이를 여러 장 넣는 곳이 비어 있는지 확인하세요.','용지함에 종이가 있는지 확인하고 복합기 화면에서 복사를 다시 선택하세요.','한 장만 다시 복사해 보세요. 여전히 안 되면 화면의 오류 문구를 상담원에게 알려주세요.']
const faq=[
 ['팩스 메뉴가 안 보여요.','모델에 따라 별도 팩스 장치가 필요합니다. 제품 라벨의 모델명으로 삼성전자 설명서를 찾고, 납품 담당자에게 팩스 장치가 설치됐는지 확인하세요.'],
 ['팩스를 보냈는데 상대방이 못 받았대요.','작업 기록에서 수신 번호와 전송 결과를 확인하세요. 통화 중이나 응답 없음이면 상대방의 수신 상태와 외선 번호를 확인하세요. 전송 성공이면 상대방에게 수신 기록을 확인해 달라고 하세요.'],
 ['팩스가 안 들어와요.','벽에서 오는 전화선이 EXT가 아닌 LINE에 연결됐는지 확인하세요. 자동으로 받으려면 수신 모드가 팩스인지 확인하세요. 용지와 토너, 보안 수신 설정을 점검하고 오류 문구를 상담원에게 알려주세요.'],
 ['종이가 여러 장이면 어떻게 넣나요?','스테이플과 클립을 빼고 종이를 가지런히 정리하세요. 복합기 맨 위의 자동 원고 급지 장치에 글자가 위로 보이게 놓고 양쪽 가이드를 종이 폭에 맞추세요. 기기에 표시된 방향 그림도 확인하세요.'],
 ['드라이버가 무엇인가요?','PC가 복합기에 인쇄나 스캔을 요청할 수 있게 해 주는 프로그램입니다. 이미 잘 작동한다면 다시 설치할 필요가 없습니다.'],
 ['원격지원 전에 무엇을 준비해야 하나요?','복합기를 사용하는 PC의 인터넷 연결을 확인하세요. 개인정보가 보이는 창을 닫고 상담원에게 인증번호 6자리를 받으세요.'],
 ['인증번호가 맞지 않으면 어떻게 하나요?','헬프유 화면에서 숫자 6자리를 다시 확인하세요. 계속 연결되지 않으면 통화 중인 상담원에게 새 인증번호를 요청하세요.'],
 ['회사 PC에서 설치가 차단돼요.','사내 전산 담당자에게 원격지원 프로그램 사용이 허용되는지 확인하세요. 설치가 어려우면 복합기 오류 문구를 전화로 알려주세요.'],
 ['원격지원은 어떻게 종료하나요?','상담원에게 원격지원 창을 닫아 달라고 요청하고 PC에서 연결이 종료됐는지 확인하세요.']
]
export default function Home(){
 const dialog=useRef(null)
 const [mode,setMode]=useState(0)
 const [copy,setCopy]=useState('')
 function show(i){ setCopy('');setMode(i);dialog.current.showModal() }
 async function share(){
   const address=portal
   try{await navigator.clipboard.writeText(address);setCopy('주소 복사 완료')}catch{setCopy(address)}
 }
 return <>
 <header><div className="wrap bar">
 <a href="#" className="logo"><i><Printer/></i>베스트시스템</a>
 <nav><a href="/setup">납품 후 설정</a><a href="#learn">사용법</a><a href="/compare">복합기 비교</a><a href="#help">문제 해결</a><a href="#files">다운로드</a></nav>
 <button className="agent" onClick={()=>show(5)}><Headset/>상담원용</button>
 </div></header>
 <main className="wrap">
 <section id="remote">
 <div className="intro"><span className="badge">삼성 복합기 기술지원</span>
 <h1>복합기 사용 안내</h1>
 <p>처음이라면 아래에서 인쇄, 복사, 스캔, 팩스 중 하나를 고르세요. <br/>상담원과 통화 중이라면 PC에서 원격지원을 시작하세요.</p>
 <button className="primary" onClick={()=>show(4)}><MonitorUp/>원격지원 시작하기</button>
 <small><ShieldCheck/>신뢰하는 상담원의 인증번호만 입력하세요.</small></div>
 <div className="art"><img src="/printer.svg" alt=""/><i className="bubble"><MessageCircleMore/></i><i className="cursor"><MousePointer2/></i></div>
 </section>
 <a className="lineup setupLink" href="/setup"><Download/><div><strong>새 복합기를 설치하셨나요?</strong><span>PC 연결부터 프린터 드라이버 설치, 스캔 폴더 설정까지 순서대로 확인하세요.</span></div><b>납품 후 설정 시작</b></a>
 <Beginner show={show}/>
 <section id="help"><h2>어떤 문제가 있으신가요?</h2>
 <div className="grid">{issues.map(([Icon,title,sub],i)=><button key={title} onClick={()=>show(i)}><i><Icon/></i><strong>{title}</strong><span>{sub}</span></button>)}</div></section>
 <a className="lineup" href="/compare"><Printer/><div><strong>우리 사무실에는 어떤 복합기가 맞을까요?</strong><span>두 모델을 골라 가격과 인쇄 속도, 용지 크기를 비교해 보세요.</span></div><b>7종 비교하기</b></a>
 <section id="files"><h2>삼성 복합기 다운로드 자료실</h2>
 <DriverLink/>
 </section>
 <section id="faq"><h2>자주 묻는 질문</h2>{faq.map(([q,a],i)=><details id={["fax-help","fax-send","fax-receive"][i]} key={q}><summary>{q}<ChevronDown/></summary><p>{a}</p></details>)}</section>
 </main>
 <footer>프린트케어는 삼성전자와 별도로 운영되는 복합기 기술지원 페이지입니다.</footer>
 <dialog ref={dialog} aria-labelledby="title"><button className="close" aria-label="닫기" onClick={()=>dialog.current.close()}><X/></button>
 <h2 id="title">{mode===4?'헬프유 원격지원 받기':mode===5?'헬프유 상담원 안내':mode===6?'복사가 안 될 때':issues[mode][1]}</h2>
 <ol>{(mode===4?receiving:mode===5?giving:mode===6?copyHelp:issues[mode][3]).map(s=><li key={s}>{s}</li>)}</ol>
 {mode===5&&<button className="copy" onClick={share}>{copy?<Check/>:<Copy/>}{copy||'헬프유 고객 접속 주소 복사'}</button>}
 {mode<4||mode===6?<button className="primary" onClick={()=>show(4)}>원격지원 안내 보기</button>:<a className="primary" target="_blank" rel="noreferrer" href={mode===5?guide:portal}>{mode===5?"헬프유 상담원 이용 가이드":"헬프유 인증번호 입력하기"}</a>}
 </dialog></>
}
