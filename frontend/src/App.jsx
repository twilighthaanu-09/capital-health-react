import React, { useState } from "react";

import Registry from "./pages/Registry";
import SkillsLibrary from "./pages/SkillsLibrary";
import KnowledgeBase from "./pages/KnowledgeBase";
import RunbooksPage from "./pages/RunbooksPage";
import Analytics from "./pages/Analytics";
import PlatformSettings from "./pages/PlatformSettings";

export default function App() {

  const [page, setPage] = useState("registry");

  const renderPage = () => {
    switch(page){
      case "registry":
        return <Registry/>
      case "skills":
        return <SkillsLibrary/>
      case "kb":
        return <KnowledgeBase/>
      case "runbooks":
        return <RunbooksPage/>
      case "analytics":
        return <Analytics/>
      case "settings":
        return <PlatformSettings/>
      default:
        return <Registry/>
    }
  }

  return (

    <div style={{display:"flex",height:"100vh",fontFamily:"Arial"}}>

      {/* Sidebar */}

      <div style={{
        width:"260px",
        background:"#111827",
        color:"white",
        padding:"20px"
      }}>

        <h2>Capital Health</h2>

        <div style={{marginTop:"30px"}}>

          <div onClick={()=>setPage("registry")} style={{padding:"10px",cursor:"pointer"}}>
            Agent Registry
          </div>

          <div onClick={()=>setPage("skills")} style={{padding:"10px",cursor:"pointer"}}>
            Skills Library
          </div>

          <div onClick={()=>setPage("kb")} style={{padding:"10px",cursor:"pointer"}}>
            Knowledge Base
          </div>

          <div onClick={()=>setPage("runbooks")} style={{padding:"10px",cursor:"pointer"}}>
            Runbooks
          </div>

          <div onClick={()=>setPage("analytics")} style={{padding:"10px",cursor:"pointer"}}>
            Analytics
          </div>

          <div onClick={()=>setPage("settings")} style={{padding:"10px",cursor:"pointer"}}>
            Platform Settings
          </div>

        </div>

      </div>


      {/* Main Content */}

      <div style={{
        flex:1,
        background:"#F9FAFB",
        padding:"40px",
        overflow:"auto"
      }}>

        {renderPage()}

      </div>

    </div>
  )
}