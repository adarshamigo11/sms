import { useState, useRef, useEffect } from 'react';
import { PageHeader, StatCard, GlassCard, SectionTitle, Badge, PrimaryBtn } from '../../components/ui';
import { EXAM_RESULTS, HOMEWORK, TIMETABLE, FEE_INVOICES, NOTICES } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid, PolarAngleAxis } from 'recharts';

// ─── STUDENT DASHBOARD ────────────────────────────────────────────────────
export function StudentDashboard() {
  const { user } = useAuth();
  return (
    <div className="space-y-5">
      <PageHeader title={`Hey, ${user.name.split(' ')[0]}! 🎓`} subtitle="Class 8A · Roll No. 01 · Academic Year 2025-26"/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Attendance" value="92%" change="+2% this month" icon="📋" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Last Exam" value="82.8%" change="Final Exam 2025" icon="📊" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Pending HW" value="2" changeType="down" icon="📝" gradient="from-amber-500 to-orange-500"/>
        <StatCard title="Fee Status" value="Paid ✅" icon="💰" gradient="from-purple-500 to-violet-500"/>
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <GlassCard noHover className="lg:col-span-2">
          <SectionTitle>Recent Results — Final Exam 2025</SectionTitle>
          <div className="space-y-2.5">
            {EXAM_RESULTS.map((r,i)=>(
              <div key={i} className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{background:'linear-gradient(135deg,#3b82f6,#06b6d4)'}}>{r.subject.charAt(0)}</div>
                <div className="flex-1">
                  <div className="flex justify-between mb-0.5"><span className="text-white text-xs font-medium">{r.subject}</span><span className="text-white text-xs font-bold">{r.obtained}/{r.maxMarks}</span></div>
                  <div className="progress-bar"><div className="progress-fill" style={{width:`${r.obtained}%`,background:r.obtained>=90?'linear-gradient(135deg,#10b981,#059669)':r.obtained>=75?'linear-gradient(135deg,#3b82f6,#06b6d4)':'linear-gradient(135deg,#f59e0b,#d97706)'}}/></div>
                </div>
                <Badge type={r.obtained>=90?'green':r.obtained>=75?'blue':'yellow'}>{r.grade}</Badge>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard noHover>
          <SectionTitle>Today's Schedule</SectionTitle>
          <div className="space-y-2">
            {['Mathematics','English','Science','Break','Hindi','Social Sci.'].map((s,i)=>(
              <div key={i} className={`flex items-center gap-2 p-2 rounded-lg ${s==='Break'?'opacity-40':''}`} style={{background:'rgba(30,41,59,0.4)'}}>
                <div className="text-xs text-slate-500 w-14 flex-shrink-0">{['8:00','9:00','10:00','11:00','11:30','12:30'][i]}</div>
                <div className="w-px h-4 bg-slate-700"/>
                <span className={`text-xs font-medium ${s==='Break'?'text-slate-500':'text-slate-300'}`}>{s}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <GlassCard noHover>
          <SectionTitle>Pending Homework</SectionTitle>
          <div className="space-y-2">
            {HOMEWORK.filter(h=>h.status!=='overdue').slice(0,3).map((h,i)=>(
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{background:'rgba(30,41,59,0.4)'}}>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{background:'linear-gradient(135deg,#8b5cf6,#6d28d9)'}}>{h.subject.charAt(0)}</div>
                <div className="flex-1"><p className="text-white text-xs font-medium">{h.title}</p><p className="text-slate-500 text-[10px]">{h.subject} · Due: {h.dueDate}</p></div>
                <PrimaryBtn small>Submit</PrimaryBtn>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard noHover>
          <SectionTitle>Recent Notices</SectionTitle>
          <div className="space-y-2">
            {NOTICES.map((n,i)=>(
              <div key={i} className="p-3 rounded-xl" style={{background:'rgba(30,41,59,0.4)'}}>
                <div className="flex justify-between"><p className="text-white text-xs font-medium">{n.title}</p><Badge type={n.priority==='high'?'red':'blue'}>{n.priority}</Badge></div>
                <p className="text-slate-500 text-[10px] mt-0.5">{n.date}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── STUDENT ATTENDANCE ───────────────────────────────────────────────────
export function StudentAttendance() {
  const months = ['Apr 2026'];
  const days = Array.from({length:28},(_, i)=>({day:i+1,status:Math.random()>0.1?Math.random()>0.05?'present':'late':'absent'}));
  const STATUS_COLOR={present:'#10b981',absent:'#ef4444',late:'#f59e0b',holiday:'#475569',sunday:'#334155'};
  return (
    <div className="space-y-5">
      <PageHeader title="My Attendance" subtitle="Class 8A · Academic Year 2025-26"/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Overall %" value="92%" change="Above required 75%" icon="✅" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Days Present" value="184" change="out of 200 school days" icon="📅" gradient="from-blue-500 to-cyan-500"/>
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
            <div key={i} className="aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-all hover:scale-110 cursor-pointer"
              style={{background:`${STATUS_COLOR[d.status]}20`,border:`1px solid ${STATUS_COLOR[d.status]}40`,color:STATUS_COLOR[d.status]}}>
              {d.day}
            </div>
          ))}
        </div>
        <div className="flex gap-4 mt-4 flex-wrap">
          {[{label:'Present',color:'#10b981'},{label:'Absent',color:'#ef4444'},{label:'Late',color:'#f59e0b'}].map(l=>(
            <div key={l.label} className="flex items-center gap-1.5"><div className="w-3 h-3 rounded" style={{background:l.color}}/><span className="text-xs text-slate-400">{l.label}</span></div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

// ─── STUDENT RESULTS ──────────────────────────────────────────────────────
export function StudentResults() {
  const radarData = EXAM_RESULTS.map(r=>({subject:r.subject.replace(' Science','Sci.'),score:r.obtained}));
  return (
    <div className="space-y-5">
      <PageHeader title="My Results" subtitle="Academic performance across all exams"/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Average Score" value="82.8%" change="+3% improvement" icon="📊" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Best Subject" value="Science" change="92/100" icon="🏆" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Class Rank" value="#4" change="out of 48 students" icon="🥇" gradient="from-amber-500 to-orange-500"/>
        <StatCard title="Grade" value="A" change="Distinction level" icon="⭐" gradient="from-purple-500 to-violet-500"/>
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <GlassCard noHover className="lg:col-span-2">
          <SectionTitle>Final Exam 2025 — Subject-wise Marks</SectionTitle>
          <div className="space-y-3">
            {EXAM_RESULTS.map((r,i)=>(
              <div key={i} className="flex items-center gap-3">
                <span className="text-white text-xs w-28 flex-shrink-0">{r.subject}</span>
                <div className="flex-1 progress-bar">
                  <div className="progress-fill" style={{width:`${r.obtained}%`,background:r.obtained>=90?'linear-gradient(135deg,#10b981,#059669)':r.obtained>=80?'linear-gradient(135deg,#3b82f6,#06b6d4)':'linear-gradient(135deg,#f59e0b,#d97706)'}}/>
                </div>
                <span className="text-white font-bold text-sm w-12 text-right">{r.obtained}</span>
                <Badge type={r.obtained>=90?'green':r.obtained>=80?'blue':'yellow'}>{r.grade}</Badge>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard noHover>
          <SectionTitle>Performance Radar</SectionTitle>
          <ResponsiveContainer width="100%" height={200}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(148,163,184,0.1)"/>
              <PolarAngleAxis dataKey="subject" tick={{fill:'#64748b',fontSize:9}}/>
              <Radar name="Score" dataKey="score" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2}/>
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── STUDENT FEES ─────────────────────────────────────────────────────────
export function StudentFees() {
  const myFees = FEE_INVOICES[0];
  return (
    <div className="space-y-5">
      <PageHeader title="My Fees" subtitle="Fee invoices and payment history"/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Fees" value="₹15,000" icon="💰" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Paid" value="₹15,000" change="All paid" icon="✅" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Balance" value="₹0" change="No dues" icon="🎉" gradient="from-purple-500 to-violet-500"/>
        <StatCard title="Next Due" value="July 2026" icon="📅" gradient="from-amber-500 to-orange-500"/>
      </div>
      <GlassCard noHover>
        <SectionTitle>Invoice Details — April 2026</SectionTitle>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="space-y-2">
            {[{label:'Tuition Fee',amount:'₹10,000',status:'paid'},{label:'Lab Fee',amount:'₹2,000',status:'paid'},{label:'Transport Fee',amount:'₹3,000',status:'paid'}].map((f,i)=>(
              <div key={i} className="flex justify-between items-center p-3 rounded-xl" style={{background:'rgba(30,41,59,0.4)'}}>
                <span className="text-slate-300 text-sm">{f.label}</span>
                <div className="flex items-center gap-2"><span className="text-white font-medium">{f.amount}</span><Badge type="green">{f.status}</Badge></div>
              </div>
            ))}
            <div className="flex justify-between items-center p-3 rounded-xl border" style={{background:'rgba(16,185,129,0.07)',borderColor:'rgba(16,185,129,0.2)'}}>
              <span className="text-white font-semibold">Total</span><span className="text-emerald-400 font-bold text-lg">₹15,000</span>
            </div>
          </div>
          <div>
            <div className="p-4 rounded-xl" style={{background:'rgba(16,185,129,0.1)',border:'1px solid rgba(16,185,129,0.2)'}}>
              <p className="text-emerald-400 text-lg font-bold mb-1">✅ All Clear</p>
              <p className="text-slate-300 text-sm">No pending dues for this term</p>
              <p className="text-slate-500 text-xs mt-2">Paid on: April 5, 2026 · via UPI</p>
              <PrimaryBtn>📥 Download Receipt</PrimaryBtn>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}

// ─── STUDENT HOMEWORK ─────────────────────────────────────────────────────
export function StudentHomework() {
  const STATUS_COLOR={active:'blue',due_today:'yellow',overdue:'red'};
  return (
    <div className="space-y-5">
      <PageHeader title="Homework" subtitle="Your assignments and submissions"/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Pending" value="2" icon="📝" gradient="from-amber-500 to-orange-500"/>
        <StatCard title="Submitted" value="8" icon="✅" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Graded" value="6" icon="⭐" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Overdue" value="1" changeType="down" icon="🚨" gradient="from-red-500 to-rose-500"/>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {HOMEWORK.map((h,i)=>(
          <div key={h.id} className={`glass p-5 animate-fade-in delay-${i*100}`}>
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm" style={{background:'linear-gradient(135deg,#8b5cf6,#6d28d9)'}}>{h.subject.charAt(0)}</div>
                <div><p className="text-white font-semibold text-sm">{h.title}</p><p className="text-slate-400 text-xs">{h.subject}</p></div>
              </div>
              <Badge type={STATUS_COLOR[h.status]}>{h.status.replace('_',' ')}</Badge>
            </div>
            <p className="text-slate-500 text-xs mb-3">Assigned by: {h.assignedBy} · Due: {h.dueDate}</p>
            <div className="flex gap-2">
              <PrimaryBtn small>📤 Submit</PrimaryBtn>
              <button className="glass px-3 py-1.5 text-xs text-slate-300 hover:text-white rounded-lg">View</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── STUDENT TIMETABLE ────────────────────────────────────────────────────
export function StudentTimetable() {
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday'];
  const schedule = TIMETABLE['Class 8A'];
  const subjectColors={'Mathematics':'from-blue-500 to-cyan-500','English':'from-emerald-500 to-teal-500','Science':'from-purple-500 to-violet-500','Hindi':'from-amber-500 to-orange-500','Social Science':'from-pink-500 to-rose-500','Computer':'from-indigo-500 to-blue-500','Art':'from-red-400 to-orange-400','PE':'from-green-500 to-emerald-500','Library':'from-yellow-400 to-amber-400'};
  return (
    <div className="space-y-5">
      <PageHeader title="My Timetable" subtitle="Class 8A · Weekly Schedule"/>
      <GlassCard noHover className="overflow-x-auto" padding="p-4">
        <table className="w-full" style={{minWidth:'650px'}}>
          <thead><tr><th className="text-xs text-slate-500 p-2 text-left">Period</th>{days.map(d=><th key={d} className="text-xs font-semibold text-slate-300 p-2 text-center">{d}</th>)}</tr></thead>
          <tbody>
            {['P1 8:00','P2 9:00','P3 10:00','Break','P5 11:30','P6 12:30','P7 1:30'].map((p,pi)=>(
              <tr key={pi}><td className="p-2 text-[10px] text-slate-500 whitespace-nowrap">{p}</td>
                {days.map(d=>{
                  const sub=schedule[d][pi];
                  return <td key={d} className="p-1">
                    {sub==='Break'?<div className="rounded-lg p-2 text-center text-[10px] text-slate-600" style={{background:'rgba(51,65,85,0.3)'}}>BREAK</div>
                    :<div className={`rounded-lg p-2 text-center text-[10px] text-white font-medium bg-gradient-to-br ${subjectColors[sub]||'from-slate-600 to-slate-700'}`} style={{opacity:0.85}}>{sub}</div>}
                  </td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
}

// ─── AI DOUBT SOLVER ──────────────────────────────────────────────────────
const SUBJECTS = ['Mathematics','Science','English','Hindi','Social Science','Computer Science'];

const AI_DEMO_RESPONSES = {
  default: `Great question! Let me explain this step by step.

**Understanding the concept:**

This is a fundamental topic that builds on what you've learned earlier. Here's how to approach it:

1. **First**, identify the key elements in the problem
2. **Then**, apply the relevant formula or concept
3. **Finally**, verify your answer makes logical sense

**Example approach:**
If we take a simple case, we can see the pattern clearly. The key insight here is to break complex problems into smaller, manageable parts.

**Remember:** Practice similar problems to reinforce this concept. Would you like me to give you a practice problem?`,

  mathematics: `**Solution:**

Let me solve this step by step 📐

**Given information:**
- We need to find the unknown value
- Using the standard formula

**Step 1:** Set up the equation
$$ax^2 + bx + c = 0$$

**Step 2:** Apply the quadratic formula
$$x = \\frac{-b \\pm \\sqrt{b^2-4ac}}{2a}$$

**Step 3:** Substitute values and calculate

**Result:** The solution is x = 3 or x = -2 ✅

**Tip:** Always check your answers by substituting back into the original equation!`,

  science: `**Scientific Explanation 🔬**

This is a fascinating concept in science! Let me break it down:

**The Process:**
Photosynthesis occurs in the chloroplasts of plant cells. The overall reaction is:

6CO₂ + 6H₂O + Light Energy → C₆H₁₂O₆ + 6O₂

**Key stages:**
1. **Light Reactions** (Thylakoid membrane) — Capture light energy
2. **Calvin Cycle** (Stroma) — Convert CO₂ to glucose

**Why it matters:** Photosynthesis is the foundation of almost all food chains on Earth 🌱

Do you want me to explain any specific stage in more detail?`,
};

export function AiDoubtSolver() {
  const [messages, setMessages] = useState([
    { role: 'ai', content: `Hello! 👋 I'm your AI Doubt Solver powered by Claude.\n\nI'm here to help you understand any topic from your classes. Just select your subject and ask away! Whether it's a math problem, a science concept, history question, or anything else — I'll explain it clearly step by step. 🎓` }
  ]);
  const [input, setInput] = useState('');
  const [subject, setSubject] = useState('Mathematics');
  const [loading, setLoading] = useState(false);
  const [savedDoubts, setSavedDoubts] = useState([]);
  const [tab, setTab] = useState('chat');
  const chatRef = useRef(null);

  useEffect(() => {
    if (chatRef.current) chatRef.current.scrollTop = chatRef.current.scrollHeight;
  }, [messages, loading]);

  const handleSend = () => {
    if (!input.trim() || loading) return;
    const q = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: q }]);
    setLoading(true);
    setTimeout(() => {
      const resp = subject === 'Mathematics' ? AI_DEMO_RESPONSES.mathematics : subject === 'Science' ? AI_DEMO_RESPONSES.science : AI_DEMO_RESPONSES.default;
      setMessages(prev => [...prev, { role: 'ai', content: resp }]);
      setLoading(false);
    }, 1500);
  };

  const saveDoubt = (msg, idx) => {
    setSavedDoubts(prev => [...prev, { id: Date.now(), question: messages[idx-1]?.content || 'Question', answer: msg.content, subject, savedAt: new Date().toLocaleDateString() }]);
  };

  return (
    <div className="space-y-4 h-full">
      <PageHeader title="AI Doubt Solver 🤖" subtitle="Ask any academic question — powered by AI"/>

      {/* Tab */}
      <div className="flex gap-2">
        {[{k:'chat',l:'💬 Ask a Doubt'},{k:'saved',l:`📚 Doubt Bank (${savedDoubts.length})`}].map(t=>(
          <button key={t.k} onClick={()=>setTab(t.k)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${tab===t.k?'text-white':'text-slate-400 glass'}`}
            style={tab===t.k?{background:'linear-gradient(135deg,#3b82f6,#06b6d4)'}:{}}>
            {t.l}
          </button>
        ))}
      </div>

      {tab === 'chat' ? (
        <div className="grid lg:grid-cols-4 gap-4" style={{height:'calc(100vh - 280px)',minHeight:'480px'}}>
          {/* Chat */}
          <div className="lg:col-span-3 flex flex-col glass-static overflow-hidden">
            {/* Subject bar */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-700/40 flex-shrink-0">
              <span className="text-xs text-slate-400">Subject:</span>
              <div className="flex gap-1.5 flex-wrap">
                {SUBJECTS.map(s=>(
                  <button key={s} onClick={()=>setSubject(s)}
                    className={`px-2.5 py-1 rounded-lg text-[11px] font-medium transition-all ${subject===s?'text-white':'text-slate-500 hover:text-slate-300'}`}
                    style={subject===s?{background:'linear-gradient(135deg,#3b82f6,#06b6d4)'}:{}}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Messages */}
            <div ref={chatRef} className="flex-1 overflow-y-auto p-4 space-y-4">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} gap-2 animate-slide-in-up`}>
                  {msg.role === 'ai' && (
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 self-end" style={{background:'linear-gradient(135deg,#3b82f6,#06b6d4)'}}>🤖</div>
                  )}
                  <div className={`${msg.role === 'user' ? 'chat-bubble-user' : 'chat-bubble-ai'} relative group`}
                    style={{whiteSpace:'pre-wrap'}}>
                    {msg.content}
                    {msg.role === 'ai' && i > 0 && (
                      <button onClick={() => saveDoubt(msg, i)}
                        className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity text-xs text-slate-400 hover:text-yellow-400 px-1.5 py-0.5 rounded"
                        title="Save to Doubt Bank">
                        🔖
                      </button>
                    )}
                  </div>
                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0 self-end font-bold text-white" style={{background:'linear-gradient(135deg,#8b5cf6,#6d28d9)'}}>A</div>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex justify-start gap-2">
                  <div className="w-8 h-8 rounded-full flex items-center justify-center text-sm flex-shrink-0" style={{background:'linear-gradient(135deg,#3b82f6,#06b6d4)'}}>🤖</div>
                  <div className="chat-bubble-ai flex items-center gap-1.5">
                    <div className="typing-dot"/><div className="typing-dot"/><div className="typing-dot"/>
                  </div>
                </div>
              )}
            </div>

            {/* Input */}
            <div className="p-4 border-t border-slate-700/40 flex-shrink-0">
              <div className="flex gap-2">
                <input value={input} onChange={e=>setInput(e.target.value)} onKeyDown={e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();handleSend();}}}
                  placeholder={`Ask a ${subject} doubt...`}
                  style={{flex:1,paddingTop:'0.625rem',paddingBottom:'0.625rem'}}/>
                <button onClick={handleSend} disabled={!input.trim()||loading}
                  className="px-4 rounded-xl text-white font-medium disabled:opacity-40"
                  style={{background:'linear-gradient(135deg,#3b82f6,#06b6d4)',flexShrink:0}}>
                  Send ➤
                </button>
              </div>
              <p className="text-slate-600 text-[10px] mt-1.5">Press Enter to send · Hover AI replies to save them 🔖</p>
            </div>
          </div>

          {/* Suggestions panel */}
          <div className="space-y-3">
            <GlassCard noHover padding="p-4">
              <SectionTitle>Quick Questions</SectionTitle>
              <div className="space-y-1.5">
                {[
                  `What is the quadratic formula?`,
                  `Explain photosynthesis`,
                  `What is Newton's 3rd law?`,
                  `Difference between simile and metaphor`,
                  `What is the water cycle?`,
                ].map((q,i)=>(
                  <button key={i} onClick={()=>setInput(q)}
                    className="w-full text-left p-2 rounded-lg text-xs text-slate-400 hover:text-white hover:bg-slate-700/40 transition-all">
                    💡 {q}
                  </button>
                ))}
              </div>
            </GlassCard>
            <GlassCard noHover padding="p-4">
              <SectionTitle>AI Provider</SectionTitle>
              <div className="p-3 rounded-xl text-center" style={{background:'rgba(59,130,246,0.1)',border:'1px solid rgba(59,130,246,0.2)'}}>
                <p className="text-2xl mb-1">🤖</p>
                <p className="text-white text-xs font-semibold">Claude (Anthropic)</p>
                <p className="text-slate-500 text-[10px]">Powered by claude-sonnet-4-5</p>
              </div>
            </GlassCard>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {savedDoubts.length === 0 ? (
            <GlassCard noHover>
              <div className="text-center py-12">
                <p className="text-4xl mb-3">📚</p>
                <p className="text-white font-semibold">Doubt Bank is empty</p>
                <p className="text-slate-400 text-sm mt-1">Hover over any AI answer and click 🔖 to save it here for revision</p>
              </div>
            </GlassCard>
          ) : (
            savedDoubts.map((d,i)=>(
              <div key={d.id} className="glass p-5">
                <div className="flex justify-between items-start mb-2">
                  <div><Badge type="blue">{d.subject}</Badge><span className="text-slate-500 text-xs ml-2">{d.savedAt}</span></div>
                  <button onClick={()=>setSavedDoubts(prev=>prev.filter(x=>x.id!==d.id))} className="text-red-400 hover:text-red-300 text-xs">Remove</button>
                </div>
                <p className="text-slate-300 text-sm font-medium mb-2">Q: {d.question}</p>
                <p className="text-slate-400 text-sm line-clamp-3" style={{WebkitLineClamp:3,overflow:'hidden',display:'-webkit-box',WebkitBoxOrient:'vertical'}}>{d.answer}</p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
