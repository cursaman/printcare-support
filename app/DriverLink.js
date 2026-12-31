import {Search} from 'lucide-react'

const models=['K5250NR','K6300LX','C2470ND','X5230NR','X5280NR','X6250LX','X6300LX']

export function ModelLink({id,short=false}){
  return <a href={`https://www.samsung.com/sec/support/model/SL-${id}/`} target="_blank" rel="noopener noreferrer" aria-label={`SL-${id} 드라이버 및 설명서, 삼성전자 새 창`}>{short?'드라이버·설명서':'SL-'+id}</a>
}

export default function DriverLink({showList=true}){
  return <><a className="lineup driverLink" href="https://www.samsungsvc.co.kr/download" target="_blank" rel="noopener noreferrer">
    <Search aria-hidden="true"/>
    <div>
      <strong>삼성 공식 드라이버 다운로드</strong>
      <span>복합기 라벨의 모델명을 검색하고, 내 PC 운영체제에 맞는 드라이버를 선택하세요.</span>
    </div>
    <b>모델명으로 찾기</b>
  </a>
  {showList&&<details className="modelList">
    <summary>모델별 드라이버와 설명서 바로가기</summary>
    {['흑백','컬러'].map((type,i)=><div key={type}><strong>{type}</strong>
      {models.filter(id=>i?!id.startsWith('K'):id.startsWith('K')).map(id=><ModelLink key={id} id={id}/>)}
    </div>)}
  </details>}
  </>
}
