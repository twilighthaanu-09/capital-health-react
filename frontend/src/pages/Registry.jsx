
import AgentDrawer from "../components/AgentDrawer"

const agents=[
 {id:"AGT-1",name:"IT Helpdesk"},
 {id:"AGT-2",name:"Appointment Scheduler"}
]

export default function Registry(){
 return(
  <div>
   <h2>Agent Registry</h2>
   {agents.map(a=><AgentDrawer key={a.id} agent={a}/>)}
  </div>
 )
}
