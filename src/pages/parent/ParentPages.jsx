import { useState } from 'react';
import { PageHeader, StatCard, GlassCard, SectionTitle, Badge, PrimaryBtn } from '../../components/ui';
import { STUDENTS, FEE_INVOICES, HOMEWORK, EXAM_RESULTS, NOTICES, ATTENDANCE_DATA } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

// ─── PARENT DASHBOARD ────────────────────────────────────────────────────
export function ParentDashboard() {
  const { user } = useAuth();
  const child = STUDENTS[0];
  return (
    <div className="space-y-5">
      <PageHeader title={`Hello, ${user.name.split(' ')[0]} 👨‍👩‍👧`} subtitle="Tracking Aarav Gupta · Class 8A"/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Attendance" value="92%" change="+2% this month" icon="📋" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Last Result" value="82.8%" change="Final Exam 2025" icon="📊" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Fee Status" value="Paid ✅" change="April 2026" icon="💰" gradient="from-purple-500 to-violet-500"/>
        <StatCard title="Pending HW" value="2" changeType="down" icon="📝" gradient="from-amber-500 to-orange-500"/>
      </div>

      <div className="grid lg:grid-cols-3 gap-4">
        {/* Child Info Card */}
        <GlassCard noHover>
          <SectionTitle>Child Profile</SectionTitle>
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white text-2xl font-bold flex-shrink-0"
              style={{background:'linear-gradient(135deg,#3b82f6,#06b6d4)'}}>A</div>
            <div>
              <p className="text-white font-semibold text-lg">{child.name}</p>
              <p className="text-slate-400 text-sm">{child.admissionNo}</p>
              <Badge type="blue">Class 8A · Roll 01</Badge>
            </div>
          </div>
          <div className="space-y-2">
            {[{l:'School',v:'NEXTWAY Academy'},{l:'Board',v:'CBSE'},{l:'Session',v:'2025-26'},{l:'Class Teacher',v:'Priya Verma'}].map(f=>(
              <div key={f.l} className="flex justify-between text-sm">
                <span className="text-slate-500">{f.l}</span>
                <span className="text-slate-300">{f.v}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Attendance Trend */}
        <GlassCard noHover className="lg:col-span-2">
          <SectionTitle>Weekly Attendance Trend</SectionTitle>
          <ResponsiveContainer width="100%" height={160}>
            <LineChart data={ATTENDANCE_DATA}>
              <XAxis dataKey="day" stroke="#475569" tick={{fill:'#94a3b8',fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis domain={[80,100]} stroke="#475569" tick={{fill:'#94a3b8',fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{background:'#1e293b',border:'1px solid rgba(148,163,184,0.1)',borderRadius:8,fontSize:11}}/>
              <Line type="monotone" dataKey="percentage" stroke="#10b981" strokeWidth={2.5} dot={{fill:'#10b981',r:4}} activeDot={{r:6}}/>
            </LineChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Notices & Homework */}
      <div className="grid lg:grid-cols-2 gap-4">
        <GlassCard noHover>
          <SectionTitle>Recent Notices</SectionTitle>
          <div className="space-y-2">
            {NOTICES.map((n,i)=>(
              <div key={i} className="p-3 rounded-xl hover:bg-slate-800/30 cursor-pointer transition-all" style={{background:'rgba(30,41,59,0.4)'}}>
                <div className="flex justify-between items-start mb-1">
                  <p className="text-white text-xs font-medium">{n.title}</p>
                  <Badge type={n.priority==='high'?'red':'blue'}>{n.priority}</Badge>
                </div>
                <p className="text-slate-500 text-[10px]">{n.date}</p>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard noHover>
          <SectionTitle>Child's Pending Homework</SectionTitle>
          <div className="space-y-2">
            {HOMEWORK.slice(0,3).map((h,i)=>(
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{background:'rgba(30,41,59,0.4)'}}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                  style={{background:'linear-gradient(135deg,#8b5cf6,#6d28d9)'}}>{h.subject.charAt(0)}</div>
                <div className="flex-1">
                  <p className="text-white text-xs font-medium truncate">{h.title}</p>
                  <p className="text-slate-500 text-[10px]">{h.subject} · Due: {h.dueDate}</p>
                </div>
                <Badge type={h.status==='overdue'?'red':h.status==='due_today'?'yellow':'blue'}>{h.status.replace('_',' ')}</Badge>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── PARENT CHILDREN ─────────────────────────────────────────────────────
export function ParentChildren() {
  const child = STUDENTS[0];
  return (
    <div className="space-y-5">
      <PageHeader title="My Children" subtitle="Detailed profile and academic record"/>
      <div className="grid lg:grid-cols-3 gap-4">
        <GlassCard noHover>
          <div className="flex flex-col items-center text-center mb-4">
            <div className="w-20 h-20 rounded-2xl flex items-center justify-center text-white text-3xl font-bold mb-3"
              style={{background:'linear-gradient(135deg,#3b82f6,#06b6d4)'}}>A</div>
            <p className="text-white font-bold text-xl">{child.name}</p>
            <p className="text-slate-400 text-sm">{child.admissionNo}</p>
            <Badge type="blue">Class 8A</Badge>
          </div>
          <div className="space-y-2.5">
            {[{l:'Roll No',v:'01'},{l:'Date of Birth',v:child.dob},{l:'Gender',v:child.gender},{l:'Blood Group',v:'B+'},{l:'Phone',v:child.phone}].map(f=>(
              <div key={f.l} className="flex justify-between text-sm p-2 rounded-lg" style={{background:'rgba(30,41,59,0.4)'}}>
                <span className="text-slate-500">{f.l}</span>
                <span className="text-slate-200">{f.v}</span>
              </div>
            ))}
          </div>
        </GlassCard>
        <div className="lg:col-span-2 space-y-4">
          <GlassCard noHover>
            <SectionTitle>Academic Summary</SectionTitle>
            <div className="grid grid-cols-2 gap-3">
              {[{l:'Overall Attendance',v:'92%',color:'#10b981'},{l:'Last Exam Score',v:'82.8%',color:'#3b82f6'},{l:'Class Rank',v:'#4 / 48',color:'#f59e0b'},{l:'Grade',v:'A',color:'#8b5cf6'}].map(s=>(
                <div key={s.l} className="p-4 rounded-xl text-center" style={{background:'rgba(30,41,59,0.5)'}}>
                  <p className="text-2xl font-bold font-poppins" style={{color:s.color}}>{s.v}</p>
                  <p className="text-slate-400 text-xs mt-1">{s.l}</p>
                </div>
              ))}
            </div>
          </GlassCard>
          <GlassCard noHover>
            <SectionTitle>Subject Performance</SectionTitle>
            <div className="space-y-2.5">
              {EXAM_RESULTS.map((r,i)=>(
                <div key={i} className="flex items-center gap-3">
                  <span className="text-slate-300 text-xs w-32 flex-shrink-0">{r.subject}</span>
                  <div className="flex-1 progress-bar">
                    <div className="progress-fill" style={{width:`${r.obtained}%`,background:r.obtained>=90?'linear-gradient(135deg,#10b981,#059669)':r.obtained>=80?'linear-gradient(135deg,#3b82f6,#06b6d4)':'linear-gradient(135deg,#f59e0b,#d97706)'}}/>
                  </div>
                  <span className="text-white font-bold text-sm w-8">{r.obtained}</span>
                  <Badge type={r.obtained>=90?'green':'blue'}>{r.grade}</Badge>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

// ─── PARENT FEES ──────────────────────────────────────────────────────────
export function ParentFees() {
  const myFee = FEE_INVOICES[0];
  return (
    <div className="space-y-5">
      <PageHeader title="Fee Details" subtitle="Aarav Gupta · Class 8A"/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Annual Fees" value="₹60,000" icon="💰" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Paid This Term" value="₹15,000" change="Q1 cleared" icon="✅" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Next Due" value="₹15,000" change="Due July 10" icon="📅" gradient="from-amber-500 to-orange-500"/>
        <StatCard title="Balance" value="₹0" change="No current dues" icon="🎉" gradient="from-purple-500 to-violet-500"/>
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <GlassCard noHover>
          <SectionTitle>Current Invoice — April 2026</SectionTitle>
          <div className="space-y-2 mb-4">
            {[{l:'Tuition Fee',a:'₹10,000',s:'paid'},{l:'Laboratory Fee',a:'₹2,000',s:'paid'},{l:'Transport Fee',a:'₹3,000',s:'paid'}].map((f,i)=>(
              <div key={i} className="flex justify-between items-center p-3 rounded-xl" style={{background:'rgba(30,41,59,0.4)'}}>
                <span className="text-slate-300 text-sm">{f.l}</span>
                <div className="flex items-center gap-2">
                  <span className="text-white font-medium">{f.a}</span>
                  <Badge type="green">{f.s}</Badge>
                </div>
              </div>
            ))}
            <div className="flex justify-between items-center p-3 rounded-xl border" style={{background:'rgba(16,185,129,0.07)',borderColor:'rgba(16,185,129,0.2)'}}>
              <span className="text-white font-semibold">Total</span>
              <span className="text-emerald-400 font-bold text-lg">₹15,000</span>
            </div>
          </div>
          <PrimaryBtn>📥 Download Receipt</PrimaryBtn>
        </GlassCard>
        <GlassCard noHover>
          <SectionTitle>Payment History</SectionTitle>
          <div className="space-y-2">
            {[{term:'Q1 April 2026',amount:'₹15,000',method:'UPI',date:'Apr 5, 2026',status:'paid'},{term:'Q4 Jan 2026',amount:'₹15,000',method:'Bank Transfer',date:'Jan 8, 2026',status:'paid'},{term:'Q3 Oct 2025',amount:'₹15,000',method:'Cheque',date:'Oct 3, 2025',status:'paid'}].map((p,i)=>(
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800/30 transition-all" style={{background:'rgba(30,41,59,0.4)'}}>
                <div className="w-9 h-9 rounded-lg flex items-center justify-center text-xl flex-shrink-0" style={{background:'rgba(16,185,129,0.15)'}}>✅</div>
                <div className="flex-1">
                  <p className="text-white text-xs font-medium">{p.term}</p>
                  <p className="text-slate-500 text-[10px]">{p.date} · {p.method}</p>
                </div>
                <span className="text-emerald-400 font-bold text-sm">{p.amount}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── PARENT ATTENDANCE ────────────────────────────────────────────────────
export function ParentAttendance() {
  const days = Array.from({length:28},(_,i)=>({day:i+1,status:Math.random()>0.1?Math.random()>0.05?'present':'late':'absent'}));
  const STATUS_COLOR={present:'#10b981',absent:'#ef4444',late:'#f59e0b'};
  return (
    <div className="space-y-5">
      <PageHeader title="Attendance" subtitle="Aarav Gupta · Class 8A"/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Overall %" value="92%" change="Above required 75%" icon="✅" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Days Present" value="184" icon="📅" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Days Absent" value="16" changeType="down" icon="❌" gradient="from-red-500 to-rose-500"/>
        <StatCard title="Late Arrivals" value="4" icon="⏰" gradient="from-amber-500 to-orange-500"/>
      </div>
      <GlassCard noHover>
        <SectionTitle>April 2026 — Attendance Calendar</SectionTitle>
        <div className="grid grid-cols-7 gap-1.5 mb-2">
          {['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=><div key={d} className="text-center text-[10px] text-slate-500 font-medium">{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-1.5">
          {Array.from({length:4},(_,i)=><div key={`e${i}`}/>)}
          {days.map((d,i)=>(
            <div key={i} className="aspect-square rounded-lg flex items-center justify-center text-xs font-medium"
              style={{background:`${STATUS_COLOR[d.status]}20`,border:`1px solid ${STATUS_COLOR[d.status]}40`,color:STATUS_COLOR[d.status]}}>
              {d.day}
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-4 flex-wrap">
          {[{l:'Present',c:'#10b981'},{l:'Absent',c:'#ef4444'},{l:'Late',c:'#f59e0b'}].map(l=>(
            <div key={l.l} className="flex items-center gap-1.5"><div className="w-3 h-3 rounded" style={{background:l.c}}/><span className="text-xs text-slate-400">{l.l}</span></div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

// ─── PARENT RESULTS ───────────────────────────────────────────────────────
export function ParentResults() {
  return (
    <div className="space-y-5">
      <PageHeader title="Results" subtitle="Aarav Gupta · Academic Performance"/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Avg Score" value="82.8%" change="+3% improvement" icon="📊" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Best Subject" value="Science" change="92/100" icon="🏆" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Class Rank" value="#4" change="out of 48" icon="🥇" gradient="from-amber-500 to-orange-500"/>
        <StatCard title="Grade" value="A" change="Distinction" icon="⭐" gradient="from-purple-500 to-violet-500"/>
      </div>
      <GlassCard noHover>
        <SectionTitle>Final Exam 2025 — Detailed Results</SectionTitle>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Subject</th><th>Max Marks</th><th>Obtained</th><th>Percentage</th><th>Grade</th><th>Remarks</th></tr></thead>
            <tbody>
              {EXAM_RESULTS.map((r,i)=>(
                <tr key={i}>
                  <td className="text-white font-medium">{r.subject}</td>
                  <td>{r.maxMarks}</td>
                  <td><span className="text-emerald-400 font-bold">{r.obtained}</span></td>
                  <td>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{width:`${r.obtained}%`,background:r.obtained>=90?'#10b981':r.obtained>=80?'#3b82f6':'#f59e0b'}}/>
                      </div>
                      <span className="text-xs text-slate-400">{r.obtained}%</span>
                    </div>
                  </td>
                  <td><Badge type={r.obtained>=90?'green':r.obtained>=80?'blue':'yellow'}>{r.grade}</Badge></td>
                  <td className="text-slate-400 text-xs">{r.obtained>=90?'Excellent':r.obtained>=80?'Very Good':'Good'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 p-4 rounded-xl flex items-center justify-between" style={{background:'rgba(59,130,246,0.08)',border:'1px solid rgba(59,130,246,0.15)'}}>
          <div>
            <p className="text-white font-semibold">Overall Performance</p>
            <p className="text-slate-400 text-xs mt-0.5">Total: 414 / 500 · Grade A · Rank #4</p>
          </div>
          <PrimaryBtn>📥 Download Report Card</PrimaryBtn>
        </div>
      </GlassCard>
    </div>
  );
}

// ─── PARENT COMMUNICATION ─────────────────────────────────────────────────
export function ParentCommunication() {
  const [msg,setMsg]=useState('');
  return (
    <div className="space-y-5">
      <PageHeader title="Messages" subtitle="Communicate with teachers and school admin"/>
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="space-y-2">
          <div className="glass-static p-4">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Conversations</p>
            {[{name:'Priya Verma',role:'Math Teacher',msg:'Aarav did great this week!',time:'2m',unread:1},{name:'School Admin',role:'Administration',msg:'PTM scheduled for May 3',time:'1h',unread:2},{name:'Amit Joshi',role:'Science Teacher',msg:'Homework submission pending',time:'2h',unread:0}].map((c,i)=>(
              <div key={i} className={`flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all mb-1 ${i===0?'bg-blue-500/10 border border-blue-500/20':'hover:bg-slate-800/30'}`}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0"
                  style={{background:'linear-gradient(135deg,#3b82f6,#06b6d4)'}}>{c.name.charAt(0)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs font-medium">{c.name}</p>
                  <p className="text-slate-500 text-[10px] truncate">{c.msg}</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-slate-600 text-[10px]">{c.time}</p>
                  {c.unread>0&&<span className="badge badge-blue">{c.unread}</span>}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2 glass-static flex flex-col overflow-hidden" style={{height:'480px'}}>
          <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-700/40 flex-shrink-0">
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold" style={{background:'linear-gradient(135deg,#10b981,#059669)'}}>P</div>
            <div><p className="text-white text-sm font-medium">Priya Verma</p><p className="text-slate-500 text-[10px]">Mathematics Teacher · Class 8A</p></div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {[{role:'teacher',msg:"Good afternoon! I wanted to let you know that Aarav has been doing exceptionally well in class lately. His problem-solving skills have improved significantly.",time:'2:30 PM'},{role:'parent',msg:"Thank you so much for the update, Ms. Verma! We've been practicing at home regularly. Is there anything specific we should focus on?",time:'2:45 PM'},{role:'teacher',msg:"That's wonderful! I'd suggest focusing on Chapter 6 (Trigonometry) as it will be covered in the Unit Test next month.",time:'2:47 PM'}].map((m,i)=>(
              <div key={i} className={`flex ${m.role==='parent'?'justify-end':'justify-start'} gap-2`}>
                {m.role==='teacher'&&<div className="w-7 h-7 rounded-full flex-shrink-0 self-end flex items-center justify-center text-white text-xs font-bold" style={{background:'linear-gradient(135deg,#10b981,#059669)'}}>P</div>}
                <div className={m.role==='parent'?'chat-bubble-user':'chat-bubble-ai'}>
                  {m.msg}<p className="text-[10px] mt-1 opacity-60">{m.time}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="p-4 border-t border-slate-700/40 flex gap-2 flex-shrink-0">
            <input value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Type a message..." style={{flex:1,paddingTop:'0.5rem',paddingBottom:'0.5rem'}}/>
            <button className="px-4 rounded-xl text-white font-medium" style={{background:'linear-gradient(135deg,#3b82f6,#06b6d4)',flexShrink:0}}>Send</button>
          </div>
        </div>
      </div>
    </div>
  );
}
