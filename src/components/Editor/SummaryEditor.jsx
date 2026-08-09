import React from "react";
export default function SummaryEditor({data, update}) { return <label><span>Professional summary</span><textarea rows={8} value={data?.summary||""} onChange={e=>update(d=>({...d,summary:e.target.value}))}/></label>; }
