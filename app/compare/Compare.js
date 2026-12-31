'use client'
import {ModelLink} from '../DriverLink'
import {ChevronDown} from 'lucide-react'
import {useState} from 'react'

const data=[
  ['K5250NR','MX5급',25,1140,'유선 · NFC 태그','자동 양면 인쇄, USB', 1328500],
  ['K6300LX','MX6',30,1140,'무선 · 에어프린트','자동 급지, 스캔 4,800dpi',1592510],
  ['C2470ND','C 시리즈',24,250,'유선 · 에어프린트','자동 양면 인쇄, 스캔 4,800dpi',889990],
  ['X5230NR','MX5',23,1140,'유선 · 클라우드','자동 양면 인쇄, 스캔 600dpi',1711280],
  ['X5280NR','MX5',28,1140,'유선 · 클라우드','팩스 옵션 확인, 자동 양면 인쇄, 스캔 4,800dpi',1899040],
  ['X6250LX','MX6',25,1040,'유선 · 클라우드','자동 양면 인쇄, 스캔 600dpi',1842530],
  ['X6300LX','MX6',30,1140,'무선 · 클라우드','자동 양면 인쇄, 스캔 4,800dpi, USB',2086680]
].map(([id,series,speed,capacity,network,features,price])=>({
  id,series,speed,capacity,network,features,price,
  color:id.startsWith('K')?'흑백':'컬러',paper:id.startsWith('C')?'A4':'A3'
}))
const situations=[
  ['전체','모든 모델을 표시합니다.'],
  ['좁은 사무실','A4 문서만 인쇄한다면 소형 컬러 모델을 살펴보세요.',['C2470ND']],
  ['일반 사무실','유선으로 연결하는 A3 복합기 중 흑백과 컬러를 비교해 보세요.',['K5250NR','X5230NR']],
  ['스캔과 팩스','팩스를 자주 쓴다면 주문 전에 팩스 장치가 포함되는지 확인하세요.',['X5280NR']],
  ['대량 출력과 무선 연결','두 모델 모두 분당 30매입니다. 무선 연결은 설치 옵션을 확인하세요.',['K6300LX','X6300LX']]
]
function Filters({label,options,value,change}){
  return <div role="group" aria-label={label} className="filters"><b>{label}</b>
    {options.map(name=><button key={name} aria-pressed={value===name} onClick={()=>change(name)}>{name}</button>)}
  </div>
}
const format=n=>n.toLocaleString('ko-KR')
export default function Compare(){
  const [use,setUse]=useState('전체')
  const [color,setColor]=useState('전체')
  const [paper,setPaper]=useState('전체')
  const [sort,setSort]=useState('기본순')
  function preset(name){setUse(name);setColor('전체');setPaper('전체')}
  const [,hint,ids]=situations.find(([name])=>name===use)
  const rows=data.filter(m=>(!ids||ids.includes(m.id))&&(color==='전체'||m.color===color)&&(paper==='전체'||m.paper===paper))
  if(sort==='낮은 가격순')rows.sort((a,b)=>a.price-b.price)
  if(sort==='빠른 인쇄순')rows.sort((a,b)=>b.speed-a.speed)
  return <>
    <Pair/>
    <Questions/>
    <h2>조건에 맞는 복합기 찾기</h2>
    <div className="filterBox">
      <Filters label="사용 환경" value={use} change={preset} options={situations.map(s=>s[0])}/>
      <Filters label="출력 방식" value={color} change={v=>{setUse('전체');setColor(v)}} options={['전체','흑백','컬러']}/>
      <Filters label="최대 용지" value={paper} change={v=>{setUse('전체');setPaper(v)}} options={['전체','A4','A3']}/>
      <p aria-live="polite">{ids?hint:'A3 모델도 A4 문서를 인쇄할 수 있습니다. 컬러 모델은 흑백 인쇄도 가능합니다.'}</p>
    </div>
    <section>
      <div className="results"><h2 aria-live="polite">비교 결과 {rows.length}종</h2>
        <Filters label="정렬" value={sort} change={setSort} options={['기본순','낮은 가격순','빠른 인쇄순']}/>
      </div>
      <p className="note">속도는 1분 동안 인쇄하는 장수이고, 급지량은 한 번에 넣을 수 있는 종이 매수입니다. 가격은 안내서 기준이며 실시간 판매가가 아닙니다.</p>
      {!rows.length?<div className="empty"><p>안내서에는 A4 전용 흑백 모델이 없습니다. A4도 인쇄할 수 있는 A3 흑백 모델을 확인해 보세요.</p><button className="primary" onClick={()=>setPaper('A3')}>A3 흑백 모델 보기</button></div>:
      <table className="compare"><thead><tr>{['모델명','출력 방식','인쇄 속도','최대 용지 · 급지량','연결 · 주요 기능','참고 가격'].map(t=><th key={t} scope="col">{t}</th>)}</tr></thead>
        <tbody>{rows.map(m=><tr key={m.id}>
          <th scope="row">SL-{m.id}<small>{m.series}</small><ModelLink id={m.id} short/></th>
          <td data-label="출력 방식"><b className={m.color==='컬러'?'color':''}>{m.color}</b></td>
          <td data-label="인쇄 속도">분당 {m.speed}매</td>
          <td data-label="용지 · 급지량">{m.paper}{m.id==='X5280NR'?'*':''} · {format(m.capacity)}매</td>
          <td data-label="연결 · 기능"><div>{m.network}<small>{m.features} · {m.paper==='A4'?'512MB':'6GB'}</small></div></td>
          <td data-label="참고 가격">{format(m.price)}원</td>
        </tr>)}</tbody>
      </table>}
      {rows.some(m=>m.id==='X5280NR')&&<p className="note">* SL-X5280NR은 <a href="https://www.samsung.com/sec/business/digital-multifunction-printers/a3-color-dmfp-mx5-x5280/SL-X5280NR/" target="_blank" rel="noreferrer">삼성전자 공식 제품명</a>에 A3로 표시됩니다. 안내서에서 일부 가격 비교 자료의 A4 표기를 지적하므로 납품 전 최대 용지 크기를 다시 확인하세요.</p>}
    </section>
  </>
}

const questions=[
  ['A4만 쓰는데 큰 복합기가 필요한가요?','작은 사무실에서 A4 문서만 인쇄한다면 SL-C2470ND부터 보세요. A3는 A4 두 장을 나란히 놓은 크기입니다. 도면이나 큰 표를 자주 뽑는다면 A3 모델이 편합니다.'],
  ['흑백과 컬러 중 어느 쪽이 경제적인가요?','계약서나 전표 위주라면 흑백 모델을 먼저 비교하세요. 제안서에 색이 필요하면 컬러 모델에서 평소 흑백 인쇄를 기본으로 쓸 수 있습니다. 월별 흑백·컬러 매수와 장당 단가를 따로 계산해야 실제 비용을 비교할 수 있습니다.'],
  ['분당 23매와 30매는 얼마나 차이 나나요?','100쪽을 한 번에 인쇄할 때 표시 속도로만 계산하면 약 4분 21초와 3분 20초입니다. 한두 장씩 뽑을 때는 첫 장이 나오는 시간도 중요합니다. 양면 인쇄, 예열, 문서 처리에 따라 더 걸릴 수 있습니다.'],
  ['노트북이나 휴대폰에서 무선 인쇄가 되나요?','안내서에서 무선으로 분류한 모델은 SL-K6300LX와 SL-X6300LX입니다. 무선 장치가 포함됐는지 확인하세요. 복합기가 유선이어도 사내 Wi-Fi에서 복합기와 통신할 수 있다면 노트북으로 인쇄할 수 있습니다. 휴대폰은 지원 앱과 AirPrint 호환 여부도 확인하세요.'],
  ['팩스와 양면 스캔이 기본으로 되나요?','SL-X5280NR은 안내서에 팩스가 표시돼 있습니다. 견적에 팩스 장치가 포함됐는지 확인하세요. 양면 인쇄와 양면 스캔은 다른 기능입니다. 양면 원본을 자동으로 읽어야 한다면 원고 급지 장치의 사양을 별도로 확인하세요.'],
  ['표에 나온 가격이 월 렌탈료인가요?','표의 금액은 안내서에 적힌 제품 참고가입니다. 임대 견적은 월 기본료, 포함 매수, 흑백·컬러 초과 단가, 약정 기간, 토너와 출장 수리 포함 여부를 같은 조건으로 비교하세요.'],
  ['모델 번호가 높으면 더 최신인가요?','번호만으로 출시 순서를 판단할 수 없습니다. 이 표에는 안내서의 7종만 담았습니다. 새 제품을 찾는다면 삼성전자 전체 목록과 판매처에서 출시 시기와 공급 여부를 확인하세요.']
]
function Questions(){
  return <section className="buyQuestions"><h2>복합기를 고를 때 자주 묻는 질문</h2>
    {questions.map(([q,a])=><details key={q}><summary>{q}<ChevronDown/></summary><p>{a}</p></details>)}
  </section>
}

function Pair(){
  const [chosen,setChosen]=useState(['X5230NR','X5280NR'])
  const pair=chosen.map(id=>data.find(m=>m.id===id))
  const [a,b]=pair
  const fast=a.speed>b.speed?a:b
  const cheap=a.price<b.price?a:b
  const rows=[
    ['출력',m=>m.color],['최대 용지',m=>m.paper+(m.id==='X5280NR'?'*':'')],
    ['인쇄 속도',m=>'분당 '+m.speed+'매'],['급지량',m=>format(m.capacity)+'매'],
    ['연결',m=>m.network],['참고가',m=>format(m.price)+'원'],
    ['공식 자료',m=><ModelLink id={m.id} short/>]
  ]
  return <section className="pair">
    <h2>두 모델 비교하기</h2>
    <div className="pairBox">
      <div className="pickModels">{pair.map((m,i)=><label key={i}>
        <span>{i===0?'첫 번째 모델':'두 번째 모델'}</span>
        <select value={m.id} onChange={e=>setChosen(chosen.map((id,j)=>i===j?e.target.value:id))}>
          {data.map(option=><option key={option.id} value={option.id} disabled={option.id===chosen[1-i]}>SL-{option.id}</option>)}
        </select><ChevronDown aria-hidden="true"/>
      </label>)}</div>
      <div className="delta" aria-live="polite">
        <p><b>SL-{cheap.id}</b>의 참고가가 <b>{format(Math.abs(a.price-b.price))}원</b> 낮습니다.</p>
        <p>{a.speed===b.speed?'두 모델의 인쇄 속도는 같습니다.':<>SL-{fast.id}가 분당 <b>{Math.abs(a.speed-b.speed)}매</b> 더 빠릅니다.</>}</p>
      </div>
      <table aria-label="선택한 두 모델의 사양 비교"><thead><tr><th scope="col">항목</th>{pair.map(m=><th key={m.id} scope="col">SL-{m.id}</th>)}</tr></thead>
        <tbody>{rows.map(([name,value])=><tr key={name}><th scope="row">{name}</th>{pair.map(m=><td key={m.id}>{value(m)}</td>)}</tr>)}</tbody>
      </table>
    </div>
    <p className="note">안내서 기준 제품 참고가이며 월 렌탈료와 실제 판매가는 별도입니다. 무선 연결은 설치 옵션을 확인하세요.{chosen.includes('X5280NR')?' * SL-X5280NR은 삼성전자 제품명 기준 A3이며 납품 전에 확인이 필요합니다.':''}</p>
  </section>
}
