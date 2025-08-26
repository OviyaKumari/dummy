import React from 'react'
import Child from './Child'

const Parent = () => 
{
    const logi ="GIVEYOURBEST";
  return (
    <div>
        <Child document={logi}/>
    </div>
  )
}
export default Parent