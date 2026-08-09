import React from "react";
export default function ResumePreview({Component,data,accent="#0f766e",scale=1}) { if(!Component) return null; return <div className="resume-preview" style={{width:794*scale,height:1123*scale,overflow:"hidden"}}><div style={{width:794,height:1123,transform:`scale(${scale})`,transformOrigin:"top left"}}><Component data={data} accent={accent}/></div></div>; }
