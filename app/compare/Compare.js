'use client'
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
          <th scope="row">SL-{m.id}<small>{m.series}</small>{m.id==='X5230NR'&&<a href="/#learn">사용법 보기</a>}</th>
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
