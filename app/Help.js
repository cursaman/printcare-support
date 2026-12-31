'use client'
import {useState} from 'react'
import {Search, X, ChevronDown, ClipboardList, Copy, Check} from 'lucide-react'

const guides=[
  ['토너 부족과 토너 교체는 어떻게 다른가요?', '새 토너 준비 잔량 카트리지 소모품', '토너 부족이나 새 토너 준비 알림이 뜨면 화면에 표시된 색상과 복합기 모델명을 확인하고 교체품을 준비하세요. 인쇄가 잘 된다면 바로 교체할 필요는 없습니다. 교체 메시지가 뜨거나 인쇄가 흐려지면 해당 모델의 교체 방법을 확인하세요.',38654],
  ['글자가 연하거나 흐리게 인쇄돼요.', '흐림 인쇄 품질 흐린 출력 토너 절약 희미', '다른 문서도 한 장 인쇄해 보세요. 모두 흐리면 토너 잔량을 확인하고 인쇄 기본 설정에서 토너 절약 모드를 끈 뒤 다시 출력하세요. 복사본도 같은지 확인해 상담원에게 알려주세요.',37457],
  ['복사나 스캔에 세로줄이 생겨요.', '줄무늬 검은줄 얼룩 자동급지대 ADF', '같은 원본을 위쪽 급지대와 유리판에서 각각 복사하세요. 급지대에서만 줄이 생기면 옆의 좁은 유리 부분을, 유리판에서도 생기면 넓은 유리와 덮개 안쪽을 확인하세요. 부드러운 천으로 닦고 기기에 세정제를 직접 뿌리지 마세요. PC 인쇄에도 줄이 보이면 점검을 요청하세요.',38326],
  ['복사했는데 빈 종이만 나와요.', '백지 원본 방향 흰종이 빈페이지', '위쪽 급지대에 남은 문서를 빼고 글자가 있는 면이 아래로 향하도록 유리판에 원본 한 장을 놓으세요. 복사를 한 번 더 해 보고, PC에서 인쇄한 문서도 빈 종이로 나오는지 확인하세요.',38282],
  ['컬러 문서가 흑백으로 나와요.', '칼라 색상 컬러인쇄 회색조', '컬러 인쇄가 가능한 모델인지 먼저 확인하세요. 문서의 인쇄 화면에서 프린터 속성 또는 기본 설정을 열고 색상 모드를 컬러로 바꿔 한 장만 출력하세요. 선택 항목이 없으면 설치된 드라이버와 사내 컬러 인쇄 권한을 확인하세요.'],
  ['양면 인쇄가 거꾸로 나와요.', '뒷면 뒤집힘 긴면 짧은면 양면출력', '세로 문서를 책처럼 좌우로 넘기려면 긴 면 넘김을, 달력처럼 위로 넘기려면 짧은 면 넘김을 선택하세요. 가로 문서는 반대로 설정합니다. 처음 두 쪽만 인쇄해 방향을 확인하세요.'],
  ['스캔한 파일이 어디에 저장됐나요?', '저장위치 폴더 다운로드 PDF 스마트스캔 FTP', 'Smart Scan Download는 기본 탭의 다운로드 폴더를 확인하고 새 문서 다운로드를 누르세요. SFTP나 FTP는 수신 PC의 프로그램에서 지정한 저장 위치를 확인하세요. 파일을 날짜순으로 정렬하면 방금 받은 문서를 찾기 쉽습니다.','/setup'],
  ['새 PC에서 복합기를 어떻게 연결하나요?', '설치 컴퓨터 교체 드라이버 IP 프린터 추가', '복합기의 모델명과 네트워크 주소를 확인하세요. 사내망에 연결한 PC에서 해당 모델용 드라이버를 설치하고 테스트 페이지를 인쇄하세요. 스캔 프로그램과 저장 폴더는 새 PC에서 따로 설정합니다.','/setup']
]

const normalize=s=>s.toLowerCase().replace(/[^a-z가-힣0-9]/g,'').replaceAll('프린트','인쇄').replaceAll('출력','인쇄').replaceAll('안됨','안').replaceAll('안돼요','안').replaceAll('안되요','안')
const matches=(row,q)=>!!normalize(q)&&q.trim().split(/\s+/).every(word=>normalize(row.slice(0,3).join(' ')).includes(normalize(word)))

function Note({symptom,setSymptom,status,setStatus}){
  const [model,setModel]=useState('')
  const [error,setError]=useState('')
  const summary=['복합기 모델  '+(model.trim()||'미확인'),'문의 내용  '+symptom.trim(),'화면 문구  '+(error.trim()||'없음')].join('\n')
  async function copy(){
    try{await navigator.clipboard.writeText(summary);setStatus('복사 완료')}
    catch{setStatus('직접 복사')}
  }
  return <div className="callNote" onInput={()=>setStatus('')}>
    <p>전화할 때 읽거나 복사해 사용하세요. 이 페이지는 내용을 저장하거나 전송하지 않습니다. 비밀번호와 원격 인증번호는 적지 마세요.</p>
    <label>모델명<input value={model} onChange={e=>setModel(e.target.value)} maxLength={45} placeholder="복합기 라벨의 모델명"/></label>
    <label>문의 내용<textarea value={symptom} onChange={e=>setSymptom(e.target.value)} maxLength={320} rows={2} placeholder="어떤 작업 중에 문제가 생겼나요?"/></label>
    <label>오류 코드 또는 화면 문구<input value={error} onChange={e=>setError(e.target.value)} maxLength={120} placeholder="표시된 내용이 있으면 입력하세요"/></label>
    <div><button className="primary" disabled={!symptom.trim()} onClick={copy}>{status==='복사 완료'?<Check/>:<Copy/>}{status==='복사 완료'?status:'상담 내용 복사'}</button>
      <button onClick={()=>{setModel('');setSymptom('');setError('');setStatus('')}}>내용 지우기</button></div>
    {status==='직접 복사'&&<label>아래 내용을 선택해 직접 복사하세요.<textarea readOnly rows={5} onFocus={e=>e.target.select()} value={summary}/></label>}
  </div>
}

export default function Help({issues,faq,show}){
  const [query,setQuery]=useState('')
  const [topic,setTopic]=useState('')
  const [status,setStatus]=useState('')
  const searching=!!query.trim()
  const rows=searching?[...guides,...issues.map(([,q,keywords,steps])=>[q,keywords,steps.join(' ')]),...faq.map(([q,a])=>[q,'',a])].filter(row=>matches(row,query)):guides
  return <section id="help">
    <h2>어떤 문제가 있으신가요?</h2>
    <div className="findIssue"><Search/><input aria-label="증상 검색" placeholder="토너, 세로줄, 스캔 폴더 등으로 검색" value={query} onChange={e=>setQuery(e.target.value)} maxLength={70}/>{query&&<button aria-label="검색어 지우기" onClick={()=>setQuery('')}><X/></button>}</div>
    {!searching?<div className="grid">{issues.map(([Icon,title,sub],i)=><button key={title} onClick={()=>show(i)}><i><Icon/></i><strong>{title}</strong><span>{sub}</span></button>)}</div>:<p className="resultCount" role="status">{rows.length?'검색 결과 '+rows.length+'건':'일치하는 안내가 없습니다. 짧은 단어로 검색하거나 아래에서 상담 내용을 정리해 주세요.'}</p>}
    {rows.map(([q,,a,link])=><details className="answer" key={q}>
      <summary>{q}<ChevronDown/></summary><p>{a}</p>
      <div>{typeof link==='number'?<a href={'https://www.samsungsvc.co.kr/solution/'+link} target="_blank" rel="noreferrer">삼성전자서비스 안내</a>:link&&<a href={link}>설정 방법 보기</a>}
      <a href="#call" onClick={()=>{setStatus('');setTopic(previous=>previous.includes(q)?previous:[previous,q].filter(Boolean).join(' / ').slice(0,320));document.getElementById('call').open=true}}>이 증상으로 상담 준비</a></div>
    </details>)}
    <details id="call"><summary><ClipboardList/>전화 상담 내용 정리하기<ChevronDown/></summary>
      <Note symptom={topic} setSymptom={setTopic} status={status} setStatus={setStatus}/>
    </details>
  </section>
}
