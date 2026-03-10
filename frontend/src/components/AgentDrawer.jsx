export default function AgentDrawer({agent}){

  return(

    <div style={{
      background:"white",
      border:"1px solid #E5E7EB",
      borderRadius:"10px",
      padding:"20px",
      marginBottom:"20px",
      boxShadow:"0px 2px 4px rgba(0,0,0,0.05)"
    }}>

      <h3 style={{marginBottom:"10px"}}>{agent.name}</h3>

      <div>ID: {agent.id}</div>

    </div>

  )
}