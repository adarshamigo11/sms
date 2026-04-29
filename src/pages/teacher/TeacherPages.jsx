import { useState } from 'react';
import { PageHeader, StatCard, GlassCard, SectionTitle, Badge, PrimaryBtn } from '../../components/ui';
import { STUDENTS, HOMEWORK, TIMETABLE } from '../../data/mockData';
import { useAuth } from '../../context/AuthContext';

// ─── TEACHER DASHBOARD ────────────────────────────────────────────────────
export function TeacherDashboard() {
  const { user } = useAuth();
  return (
    <div className="space-y-5">
      <PageHeader title={`Hello, ${user.name} 👋`} subtitle="Class 8A Math & 9B Math · Today's overview"/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="My Classes" value="4" icon="🏫" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Students" value="96" icon="🎓" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Today's Periods" value="6" icon="📅" gradient="from-purple-500 to-violet-500"/>
        <StatCard title="Pending Grading" value="3" changeType="down" icon="📝" gradient="from-amber-500 to-orange-500"/>
      </div>
      <div className="grid lg:grid-cols-2 gap-4">
        <GlassCard noHover>
          <SectionTitle>Today's Classes</SectionTitle>
          <div className="space-y-2">
            {[{time:'8:00 AM',class:'Class 8A',subject:'Mathematics',room:'Room 12',status:'upcoming'},{time:'10:00 AM',class:'Class 9B',subject:'Mathematics',room:'Room 8',status:'upcoming'},{time:'12:30 PM',class:'Class 7A',subject:'Mathematics',room:'Room 5',status:'done'}].map((c,i)=>(
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{background:'rgba(30,41,59,0.4)'}}>
                <div className="text-right w-16 flex-shrink-0">
                  <p className="text-white text-xs font-semibold">{c.time}</p>
                </div>
                <div className="w-px h-8 bg-slate-700"/>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">{c.class} — {c.subject}</p>
                  <p className="text-slate-500 text-xs">{c.room}</p>
                </div>
                <Badge type={c.status==='upcoming'?'blue':'green'}>{c.status}</Badge>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard noHover>
          <SectionTitle>Pending Tasks</SectionTitle>
          <div className="space-y-2">
            {[{title:'Grade Class 8A Homework',subject:'Chapter 5 Exercise',due:'Today',urgent:true},{title:'Enter Unit Test marks',subject:'Class 9B Mathematics',due:'Apr 30',urgent:false},{title:'Submit attendance report',subject:'Week of Apr 21',due:'Today',urgent:true}].map((t,i)=>(
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl" style={{background:t.urgent?'rgba(239,68,68,0.07)':'rgba(30,41,59,0.4)'}}>
                <span className="text-lg mt-0.5">{t.urgent?'🔴':'🟡'}</span>
                <div className="flex-1">
                  <p className="text-white text-sm font-medium">{t.title}</p>
                  <p className="text-slate-500 text-xs">{t.subject} · Due: {t.due}</p>
                </div>
                <PrimaryBtn small>Do</PrimaryBtn>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── TEACHER CLASSES ──────────────────────────────────────────────────────
export function TeacherClasses() {
  const [selectedClass, setSelectedClass] = useState('Class 8A');
  return (
    <div className="space-y-5">
      <PageHeader title="My Classes" subtitle="Students in your assigned classes"/>
      <div className="flex gap-2 flex-wrap">
        {['Class 8A','Class 9B','Class 7A','Class 10A'].map(c=>(
          <button key={c} onClick={()=>setSelectedClass(c)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${selectedClass===c?'text-white':'text-slate-400 glass'}`}
            style={selectedClass===c?{background:'linear-gradient(135deg,#10b981,#059669)'}:{}}>
            {c}
          </button>
        ))}
      </div>
      <div className="glass-static overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Student</th><th>Roll No</th><th>Attendance %</th><th>Last Result</th><th>Homework Status</th></tr></thead>
            <tbody>
              {STUDENTS.filter(s=>s.class==='Class 8'&&s.section==='A').concat(STUDENTS.slice(0,4)).map((s,i)=>(
                <tr key={i}>
                  <td>
                    <div className="flex items-center gap-2"><div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{background:'linear-gradient(135deg,#10b981,#059669)'}}>{s.name.charAt(0)}</div><span className="text-white text-sm">{s.name}</span></div>
                  </td>
                  <td className="text-slate-400">{s.rollNo}</td>
                  <td><div className="flex items-center gap-2"><div className="w-16 h-1.5 bg-slate-700 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{width:`${s.attendance}%`,background:s.attendance>=90?'#10b981':s.attendance>=75?'#f59e0b':'#ef4444'}}/></div><span className="text-xs text-slate-400">{s.attendance}%</span></div></td>
                  <td><span className="text-emerald-400 font-medium">{70+Math.floor(Math.random()*25)}%</span></td>
                  <td><Badge type={Math.random()>0.3?'green':'yellow'}>{Math.random()>0.3?'Submitted':'Pending'}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── TEACHER ATTENDANCE ───────────────────────────────────────────────────
export function TeacherAttendance() {
  return (
    <div className="space-y-5">
      <PageHeader title="Mark Attendance" subtitle="Record today's class attendance"/>
      <GlassCard noHover padding="p-4">
        <div className="flex flex-wrap gap-3 items-end">
          <div><label className="text-xs text-slate-400 block mb-1">Date</label><input type="date" defaultValue={new Date().toISOString().split('T')[0]} style={{width:'auto',paddingTop:'0.4rem',paddingBottom:'0.4rem'}}/></div>
          <div><label className="text-xs text-slate-400 block mb-1">Class & Section</label><select style={{width:'auto',paddingTop:'0.4rem',paddingBottom:'0.4rem'}}><option>Class 8A</option><option>Class 9B</option></select></div>
          <div><label className="text-xs text-slate-400 block mb-1">Period</label><select style={{width:'auto',paddingTop:'0.4rem',paddingBottom:'0.4rem'}}><option>Period 1</option><option>Period 2</option><option>Period 3</option></select></div>
          <PrimaryBtn>💾 Submit</PrimaryBtn>
        </div>
      </GlassCard>
      <GlassCard noHover padding="p-0" className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>#</th><th>Student</th><th>Status</th></tr></thead>
            <tbody>
              {STUDENTS.slice(0,8).map((s,i)=>(
                <tr key={s.id}>
                  <td className="text-slate-500">{i+1}</td>
                  <td><div className="flex items-center gap-2"><div className="w-7 h-7 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{background:'linear-gradient(135deg,#10b981,#059669)'}}>{s.name.charAt(0)}</div><span className="text-white text-sm">{s.name}</span></div></td>
                  <td>
                    <div className="flex gap-1">
                      {['present','absent','late'].map(st=>(
                        <button key={st} className={`px-3 py-1 rounded-lg text-xs font-medium capitalize ${st==='present'?'text-white':'text-slate-500 glass'}`}
                          style={st==='present'?{background:'rgba(16,185,129,0.25)',border:'1px solid #10b981',color:'#34d399'}:{}}>
                          {st}
                        </button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}

// ─── TEACHER HOMEWORK ─────────────────────────────────────────────────────
export function TeacherHomework() {
  return (
    <div className="space-y-5">
      <PageHeader title="Homework" subtitle="Create and grade assignments for your classes"
        actions={<PrimaryBtn>➕ Create Assignment</PrimaryBtn>}/>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {HOMEWORK.map((h,i)=>(
          <div key={h.id} className={`glass p-5 animate-fade-in delay-${i*100}`}>
            <p className="text-white font-semibold text-sm mb-1">{h.title}</p>
            <p className="text-slate-400 text-xs mb-3">{h.subject} · {h.class} · Due: {h.dueDate}</p>
            <div className="mb-2">
              <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">Submitted</span><span className="text-white">{h.submissions}/{h.total}</span></div>
              <div className="progress-bar"><div className="progress-fill" style={{width:`${Math.round(h.submissions/h.total*100)}%`,background:'linear-gradient(135deg,#10b981,#059669)'}}/></div>
            </div>
            <div className="flex gap-2">
              <PrimaryBtn small>📋 View</PrimaryBtn>
              <PrimaryBtn small>✏️ Grade</PrimaryBtn>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── TEACHER RESULTS ENTRY ────────────────────────────────────────────────
export function TeacherResults() {
  return (
    <div className="space-y-5">
      <PageHeader title="Results Entry" subtitle="Enter marks for your assigned exams"/>
      <GlassCard noHover padding="p-4">
        <div className="flex flex-wrap gap-3">
          <div><label className="text-xs text-slate-400 block mb-1">Exam</label><select style={{width:'auto',paddingTop:'0.4rem',paddingBottom:'0.4rem'}}><option>Final Exam 2025</option><option>Unit Test 1</option></select></div>
          <div><label className="text-xs text-slate-400 block mb-1">Subject</label><select style={{width:'auto',paddingTop:'0.4rem',paddingBottom:'0.4rem'}}><option>Mathematics</option></select></div>
          <div><label className="text-xs text-slate-400 block mb-1">Class</label><select style={{width:'auto',paddingTop:'0.4rem',paddingBottom:'0.4rem'}}><option>Class 8A</option><option>Class 9B</option></select></div>
        </div>
      </GlassCard>
      <div className="glass-static overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Roll</th><th>Student Name</th><th>Max Marks (100)</th><th>Marks Obtained</th><th>Grade</th><th>Remarks</th></tr></thead>
            <tbody>
              {STUDENTS.slice(0,6).map((s,i)=>(
                <tr key={i}>
                  <td className="text-slate-400">{i+1}</td>
                  <td className="text-white font-medium">{s.name}</td>
                  <td className="text-slate-400">100</td>
                  <td><input type="number" min="0" max="100" defaultValue={Math.floor(60+Math.random()*40)} style={{width:'70px',padding:'0.25rem 0.5rem',fontSize:'0.8rem'}}/></td>
                  <td><Badge type="green">A</Badge></td>
                  <td><input placeholder="Optional remarks" style={{padding:'0.25rem 0.5rem',fontSize:'0.75rem',width:'150px'}}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="flex gap-2 justify-end">
        <PrimaryBtn>💾 Save Marks</PrimaryBtn>
      </div>
    </div>
  );
}

// ─── TEACHER TIMETABLE ────────────────────────────────────────────────────
export function TeacherTimetable() {
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday'];
  const schedule = {
    Monday:['Class 8A - Math','—','Class 9B - Math','BREAK','—','Class 7A - Math','—'],
    Tuesday:['—','Class 10A - Math','—','BREAK','Class 8A - Math','—','Class 9B - Math'],
    Wednesday:['Class 9B - Math','—','Class 8A - Math','BREAK','Class 10A - Math','—','—'],
    Thursday:['—','Class 7A - Math','—','BREAK','Class 9B - Math','Class 8A - Math','—'],
    Friday:['Class 10A - Math','—','—','BREAK','Class 7A - Math','—','Class 8A - Math'],
  };
  return (
    <div className="space-y-5">
      <PageHeader title="My Timetable" subtitle="Weekly class schedule"/>
      <GlassCard noHover className="overflow-x-auto" padding="p-4">
        <table className="w-full" style={{minWidth:'600px'}}>
          <thead><tr><th className="text-xs text-slate-500 p-2 text-left">Period</th>{days.map(d=><th key={d} className="text-xs font-semibold text-slate-300 p-2 text-center">{d}</th>)}</tr></thead>
          <tbody>
            {['P1 8:00','P2 9:00','P3 10:00','Break','P5 11:30','P6 12:30','P7 1:30'].map((p,pi)=>(
              <tr key={pi}><td className="p-2 text-[10px] text-slate-500">{p}</td>
                {days.map(d=>(
                  <td key={d} className="p-1.5">
                    {schedule[d][pi]==='BREAK'
                      ?<div className="rounded-lg p-2 text-center text-xs text-slate-600" style={{background:'rgba(51,65,85,0.3)'}}>BREAK</div>
                      :schedule[d][pi]==='—'
                      ?<div className="rounded-lg p-2 text-center text-xs text-slate-600">—</div>
                      :<div className="rounded-lg p-2 text-center text-xs text-white font-medium" style={{background:'linear-gradient(135deg,rgba(16,185,129,0.3),rgba(5,150,105,0.3))',border:'1px solid rgba(16,185,129,0.2)'}}>{schedule[d][pi]}</div>
                    }
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
}

// ─── TEACHER LEAVES ───────────────────────────────────────────────────────
export function TeacherLeaves() {
  return (
    <div className="space-y-5">
      <PageHeader title="Leave Requests" subtitle="Apply and track your leave requests"
        actions={<PrimaryBtn>➕ Apply Leave</PrimaryBtn>}/>
      <div className="grid grid-cols-3 gap-4">
        {[{l:'Casual Leave',avail:6,total:12},{l:'Medical Leave',avail:8,total:10},{l:'Emergency',avail:3,total:3}].map(lb=>(
          <div key={lb.l} className="glass p-4 text-center">
            <p className="text-2xl font-bold text-white font-poppins">{lb.avail}</p>
            <p className="text-slate-400 text-xs mt-0.5">{lb.l}</p>
            <p className="text-slate-600 text-[10px]">{lb.avail}/{lb.total} remaining</p>
          </div>
        ))}
      </div>
      <GlassCard noHover>
        <SectionTitle>My Leave History</SectionTitle>
        <div className="space-y-2">
          {[{type:'Medical Leave',from:'2026-03-10',to:'2026-03-12',days:3,status:'approved'},{type:'Casual Leave',from:'2026-02-14',to:'2026-02-14',days:1,status:'approved'},{type:'Emergency',from:'2026-05-03',to:'2026-05-05',days:3,status:'pending'}].map((l,i)=>(
            <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{background:'rgba(30,41,59,0.4)'}}>
              <div className="flex-1"><p className="text-white text-sm font-medium">{l.type}</p><p className="text-slate-500 text-xs">{l.from} → {l.to} ({l.days} days)</p></div>
              <Badge type={l.status==='approved'?'green':'yellow'}>{l.status}</Badge>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}
