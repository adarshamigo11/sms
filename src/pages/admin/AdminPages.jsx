import { PageHeader, GlassCard, PrimaryBtn, StatCard, SectionTitle, Badge } from '../../components/ui';
import { TEACHERS, CLASSES, EXAMS, EXAM_RESULTS, HOMEWORK, LEAVE_REQUESTS, BOOKS, TRANSPORT_ROUTES, HOSTEL_ROOMS, INVENTORY, NOTICES, AUDIT_LOGS } from '../../data/mockData';
import { useState } from 'react';

// ─── TEACHERS ───────────────────────────────────────────────────────────────
export function Teachers() {
  return (
    <div className="space-y-5">
      <PageHeader title="Teachers & Staff" subtitle={`${TEACHERS.length} staff members`}
        actions={<PrimaryBtn>➕ Add Staff</PrimaryBtn>}/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Teachers" value="15" icon="👩‍🏫" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Admin Staff" value="5" icon="👔" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Support Staff" value="8" icon="🔧" gradient="from-purple-500 to-violet-500"/>
        <StatCard title="On Leave Today" value="2" icon="🌴" gradient="from-amber-500 to-orange-500"/>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TEACHERS.map((t,i)=>(
          <div key={t.id} className={`glass p-5 animate-fade-in delay-${i*100}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg" style={{background:'linear-gradient(135deg,#10b981,#059669)'}}>{t.name.charAt(0)}</div>
              <div>
                <p className="text-white font-semibold text-sm">{t.name}</p>
                <p className="text-slate-400 text-xs">{t.employeeId}</p>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs"><span className="text-slate-500">Subject</span><span className="text-slate-300">{t.subject}</span></div>
              <div className="flex justify-between text-xs"><span className="text-slate-500">Classes</span><span className="text-slate-300">{t.class}</span></div>
              <div className="flex justify-between text-xs"><span className="text-slate-500">Joined</span><span className="text-slate-300">{t.joiningDate}</span></div>
            </div>
            <div className="mt-3 flex justify-between items-center">
              <Badge type="green">{t.status}</Badge>
              <button className="text-blue-400 hover:text-blue-300 text-xs">View Profile →</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── CLASSES ────────────────────────────────────────────────────────────────
export function Classes() {
  return (
    <div className="space-y-5">
      <PageHeader title="Classes & Sections" subtitle="Manage class structure and assignments"
        actions={<PrimaryBtn>➕ Add Class</PrimaryBtn>}/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Classes" value="10" icon="🏫" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Total Sections" value="20" icon="📂" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Avg Class Size" value="20" icon="👥" gradient="from-purple-500 to-violet-500"/>
        <StatCard title="Total Students" value="200" icon="🎓" gradient="from-amber-500 to-orange-500"/>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {CLASSES.map((c,i)=>(
          <div key={c.id} className={`glass p-5 animate-fade-in delay-${i*100}`}>
            <div className="flex justify-between items-start mb-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg" style={{background:'linear-gradient(135deg,#3b82f6,#06b6d4)'}}>{c.name.replace('Class ','')}</div>
              <Badge type="blue">{c.sections.length} sections</Badge>
            </div>
            <p className="text-white font-semibold mb-1">{c.name}</p>
            <p className="text-slate-400 text-xs mb-3">Class Teacher: {c.classTeacher}</p>
            <div className="flex gap-2">
              {c.sections.map(s=>(
                <span key={s} className="badge badge-purple">Section {s}</span>
              ))}
            </div>
            <div className="mt-3 text-xs text-slate-400">{c.students} students enrolled</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── TIMETABLE ──────────────────────────────────────────────────────────────
export function Timetable() {
  const days = ['Monday','Tuesday','Wednesday','Thursday','Friday'];
  const periods = ['P1\n8:00','P2\n9:00','P3\n10:00','Break','P5\n11:30','P6\n12:30','P7\n1:30'];
  const subjects = {
    Monday:    ['Mathematics','English','Science','—','Hindi','Social Sci.','Computer'],
    Tuesday:   ['Science','Mathematics','English','—','Art','Hindi','Mathematics'],
    Wednesday: ['English','Social Sci.','Mathematics','—','Science','PE','Hindi'],
    Thursday:  ['Hindi','Science','Social Sci.','—','Mathematics','English','Library'],
    Friday:    ['Computer','Hindi','Mathematics','—','English','Science','Social Sci.'],
  };
  const subjectColors = {'Mathematics':'from-blue-500 to-cyan-500','Science':'from-emerald-500 to-teal-500','English':'from-purple-500 to-violet-500','Hindi':'from-amber-500 to-orange-500','Social Sci.':'from-pink-500 to-rose-500','Computer':'from-indigo-500 to-blue-500','Art':'from-red-500 to-orange-500','PE':'from-green-500 to-emerald-500','Library':'from-yellow-500 to-amber-500','—':'from-slate-600 to-slate-700'};

  return (
    <div className="space-y-5">
      <PageHeader title="Timetable" subtitle="Class 8A - Weekly Schedule"
        actions={<><PrimaryBtn small>Auto Generate</PrimaryBtn><PrimaryBtn small>Export PDF</PrimaryBtn></>}/>
      <GlassCard noHover padding="p-4" className="overflow-x-auto">
        <table className="w-full" style={{minWidth:'700px'}}>
          <thead>
            <tr>
              <th className="text-xs text-slate-500 font-medium p-2 text-left w-20">Period</th>
              {days.map(d=><th key={d} className="text-xs font-semibold text-slate-300 p-2 text-center">{d}</th>)}
            </tr>
          </thead>
          <tbody>
            {periods.map((p,pi)=>(
              <tr key={pi}>
                <td className="p-1.5">
                  <div className="text-[10px] text-slate-400 whitespace-pre-line text-center">{p}</div>
                </td>
                {days.map(d=>(
                  <td key={d} className="p-1.5">
                    {subjects[d][pi]==='—'
                      ? <div className="rounded-lg p-2 text-center text-xs text-slate-600 font-medium" style={{background:'rgba(51,65,85,0.3)'}}>BREAK</div>
                      : <div className={`rounded-lg p-2 text-center text-xs text-white font-medium bg-gradient-to-br ${subjectColors[subjects[d][pi]]||'from-slate-600 to-slate-700'}`} style={{opacity:0.85}}>
                          {subjects[d][pi]}
                        </div>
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

// ─── HOMEWORK ────────────────────────────────────────────────────────────────
export function Homework() {
  const [open,setOpen]=useState(false);
  const STATUS_COLOR={active:'blue',due_today:'yellow',overdue:'red'};
  return (
    <div className="space-y-5">
      <PageHeader title="Homework & Assignments" subtitle="Manage and track assignments"
        actions={<PrimaryBtn onClick={()=>setOpen(true)}>➕ Create Assignment</PrimaryBtn>}/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Active" value={HOMEWORK.filter(h=>h.status==='active').length} icon="📝" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Due Today" value={HOMEWORK.filter(h=>h.status==='due_today').length} icon="⏰" gradient="from-amber-500 to-orange-500"/>
        <StatCard title="Overdue" value={HOMEWORK.filter(h=>h.status==='overdue').length} changeType="down" icon="🚨" gradient="from-red-500 to-rose-500"/>
        <StatCard title="Completed" value="12" change="this month" icon="✅" gradient="from-emerald-500 to-teal-500"/>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {HOMEWORK.map((h,i)=>(
          <div key={h.id} className={`glass p-5 animate-fade-in delay-${i*100}`}>
            <div className="flex justify-between items-start mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" style={{background:'linear-gradient(135deg,#8b5cf6,#6d28d9)'}}>{h.subject.charAt(0)}</div>
                <div>
                  <p className="text-white text-sm font-semibold">{h.title}</p>
                  <p className="text-slate-400 text-xs">{h.subject} · {h.class}</p>
                </div>
              </div>
              <Badge type={STATUS_COLOR[h.status]}>{h.status.replace('_',' ')}</Badge>
            </div>
            <div className="flex justify-between text-xs mb-2">
              <span className="text-slate-500">Assigned by: {h.assignedBy}</span>
              <span className="text-slate-400">Due: {h.dueDate}</span>
            </div>
            <div>
              <div className="flex justify-between text-xs mb-1">
                <span className="text-slate-400">Submissions</span>
                <span className="text-white">{h.submissions}/{h.total}</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{width:`${Math.round(h.submissions/h.total*100)}%`,background:'linear-gradient(135deg,#3b82f6,#06b6d4)'}}/>
              </div>
            </div>
            <div className="flex gap-2 mt-3">
              <button className="text-blue-400 hover:text-blue-300 text-xs">View Submissions</button>
              <button className="text-slate-400 hover:text-white text-xs ml-auto">Grade All</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── EXAMS ────────────────────────────────────────────────────────────────
export function Exams() {
  const STATUS_COLOR={upcoming:'blue',completed:'green',ongoing:'yellow'};
  return (
    <div className="space-y-5">
      <PageHeader title="Exams & Results" subtitle="Manage exam schedules and result entry"
        actions={<PrimaryBtn>➕ Create Exam</PrimaryBtn>}/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Upcoming" value={EXAMS.filter(e=>e.status==='upcoming').length} icon="📅" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Completed" value={EXAMS.filter(e=>e.status==='completed').length} icon="✅" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Results Published" value="1" icon="📊" gradient="from-purple-500 to-violet-500"/>
        <StatCard title="Avg Score" value="82.8%" icon="🏆" gradient="from-amber-500 to-orange-500"/>
      </div>
      <div className="glass-static overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Exam Name</th><th>Type</th><th>Start Date</th><th>End Date</th><th>Classes</th><th>Status</th><th>Actions</th></tr></thead>
            <tbody>
              {EXAMS.map(e=>(
                <tr key={e.id}>
                  <td className="text-white font-medium">{e.name}</td>
                  <td><Badge type="purple">{e.type}</Badge></td>
                  <td className="text-slate-400">{e.startDate}</td>
                  <td className="text-slate-400">{e.endDate}</td>
                  <td className="text-slate-300">{e.classes}</td>
                  <td><Badge type={STATUS_COLOR[e.status]}>{e.status}</Badge></td>
                  <td><div className="flex gap-1"><PrimaryBtn small>View</PrimaryBtn><PrimaryBtn small>Results</PrimaryBtn></div></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <GlassCard noHover>
        <SectionTitle>Final Exam 2025 — Class 8A Results</SectionTitle>
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Subject</th><th>Max Marks</th><th>Obtained</th><th>Grade</th><th>Teacher</th></tr></thead>
            <tbody>
              {EXAM_RESULTS.map(r=>(
                <tr key={r.subject}>
                  <td className="text-white font-medium">{r.subject}</td>
                  <td>{r.maxMarks}</td>
                  <td><span className="text-emerald-400 font-semibold">{r.obtained}</span></td>
                  <td><Badge type={r.obtained>=90?'green':r.obtained>=75?'yellow':'red'}>{r.grade}</Badge></td>
                  <td className="text-slate-400">{r.teacher}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  );
}

// ─── TRANSPORT ────────────────────────────────────────────────────────────
export function Transport() {
  return (
    <div className="space-y-5">
      <PageHeader title="Transport Management" subtitle="Routes, vehicles and student allocation"
        actions={<PrimaryBtn>➕ Add Route</PrimaryBtn>}/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Active Routes" value={TRANSPORT_ROUTES.length} icon="🚌" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Total Vehicles" value="5" icon="🚍" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Students on Bus" value="84" icon="👥" gradient="from-purple-500 to-violet-500"/>
        <StatCard title="Drivers" value="5" icon="👨‍💼" gradient="from-amber-500 to-orange-500"/>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {TRANSPORT_ROUTES.map((r,i)=>(
          <div key={r.id} className={`glass p-5 animate-fade-in delay-${i*100}`}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-12 h-12 rounded-xl flex items-center justify-center text-3xl" style={{background:'rgba(59,130,246,0.15)'}}>🚌</div>
              <div>
                <p className="text-white font-semibold text-sm">{r.name}</p>
                <p className="text-slate-400 text-xs">{r.vehicle}</p>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs"><span className="text-slate-500">Driver</span><span className="text-slate-300">{r.driver}</span></div>
              <div className="flex justify-between text-xs"><span className="text-slate-500">Stops</span><span className="text-slate-300">{r.stops}</span></div>
              <div className="flex justify-between text-xs"><span className="text-slate-500">Students</span><span className="text-slate-300">{r.students}</span></div>
              <div className="flex justify-between text-xs"><span className="text-slate-500">Shift</span><span className="text-slate-300">{r.shift}</span></div>
            </div>
            <div className="flex gap-2 mt-3">
              <button className="glass px-3 py-1.5 text-xs text-slate-300 hover:text-white rounded-lg">View Students</button>
              <button className="glass px-3 py-1.5 text-xs text-slate-300 hover:text-white rounded-lg">Edit Route</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── HOSTEL ────────────────────────────────────────────────────────────────
export function Hostel() {
  const STATUS_COLOR={full:'red',available:'green'};
  return (
    <div className="space-y-5">
      <PageHeader title="Hostel Management" subtitle="Rooms, allocations and mess management"
        actions={<PrimaryBtn>➕ Add Room</PrimaryBtn>}/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Rooms" value={HOSTEL_ROOMS.length} icon="🏠" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Occupied Beds" value={HOSTEL_ROOMS.reduce((s,r)=>s+r.occupied,0)} icon="🛏️" gradient="from-purple-500 to-violet-500"/>
        <StatCard title="Available Beds" value={HOSTEL_ROOMS.reduce((s,r)=>s+(r.capacity-r.occupied),0)} icon="✅" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Occupancy" value="78%" icon="📊" gradient="from-amber-500 to-orange-500"/>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {HOSTEL_ROOMS.map((r,i)=>(
          <div key={r.id} className={`glass p-5 animate-fade-in delay-${i*100}`}>
            <div className="flex justify-between items-start mb-3">
              <div>
                <p className="text-white font-semibold">Room {r.roomNo}</p>
                <p className="text-slate-400 text-xs">{r.building} · Floor {r.floor}</p>
              </div>
              <Badge type={STATUS_COLOR[r.status]}>{r.status}</Badge>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="p-2 rounded-lg" style={{background:'rgba(30,41,59,0.5)'}}>
                <p className="text-slate-500">Type</p><p className="text-white font-medium mt-0.5">{r.type}</p>
              </div>
              <div className="p-2 rounded-lg" style={{background:'rgba(30,41,59,0.5)'}}>
                <p className="text-slate-500">Occupancy</p><p className="text-white font-medium mt-0.5">{r.occupied}/{r.capacity}</p>
              </div>
            </div>
            <div className="mt-3 progress-bar">
              <div className="progress-fill" style={{width:`${r.occupied/r.capacity*100}%`,background:r.status==='full'?'linear-gradient(135deg,#ef4444,#dc2626)':'linear-gradient(135deg,#10b981,#059669)'}}/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── LIBRARY ────────────────────────────────────────────────────────────────
export function Library() {
  return (
    <div className="space-y-5">
      <PageHeader title="Library Management" subtitle="Books, issues and returns"
        actions={<><PrimaryBtn>➕ Add Book</PrimaryBtn><PrimaryBtn>📤 Issue Book</PrimaryBtn></>}/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Books" value={BOOKS.reduce((s,b)=>s+b.total,0)} icon="📚" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Issued" value={BOOKS.reduce((s,b)=>s+(b.total-b.available),0)} icon="📤" gradient="from-purple-500 to-violet-500"/>
        <StatCard title="Available" value={BOOKS.reduce((s,b)=>s+b.available,0)} icon="✅" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Overdue" value="3" changeType="down" icon="⏰" gradient="from-red-500 to-rose-500"/>
      </div>
      <div className="glass-static overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Title</th><th>Author</th><th>ISBN</th><th>Category</th><th>Available</th><th>Rack</th><th>Actions</th></tr></thead>
            <tbody>
              {BOOKS.map(b=>(
                <tr key={b.id}>
                  <td className="text-white font-medium">{b.title}</td>
                  <td className="text-slate-400">{b.author}</td>
                  <td className="text-slate-500 text-xs">{b.isbn}</td>
                  <td><Badge type="blue">{b.category}</Badge></td>
                  <td>
                    <span className={b.available===0?'text-red-400 font-semibold':'text-emerald-400 font-semibold'}>{b.available}</span>
                    <span className="text-slate-500 text-xs"> / {b.total}</span>
                  </td>
                  <td><span className="badge badge-purple">{b.rack}</span></td>
                  <td><PrimaryBtn small>Issue</PrimaryBtn></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── INVENTORY ────────────────────────────────────────────────────────────
export function Inventory() {
  return (
    <div className="space-y-5">
      <PageHeader title="Inventory Management" subtitle="Assets, stock and purchase orders"
        actions={<PrimaryBtn>➕ Add Item</PrimaryBtn>}/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Items" value={INVENTORY.length} icon="📦" gradient="from-blue-500 to-cyan-500"/>
        <StatCard title="Total Value" value="₹18.5L" icon="💰" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Low Stock" value="2" changeType="down" icon="⚠️" gradient="from-amber-500 to-orange-500"/>
        <StatCard title="Categories" value="8" icon="🗂️" gradient="from-purple-500 to-violet-500"/>
      </div>
      <div className="glass-static overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Item Name</th><th>Category</th><th>Quantity</th><th>Unit Price</th><th>Total Value</th><th>Vendor</th><th>Purchase Date</th></tr></thead>
            <tbody>
              {INVENTORY.map(item=>(
                <tr key={item.id}>
                  <td className="text-white font-medium">{item.name}</td>
                  <td><Badge type="blue">{item.category}</Badge></td>
                  <td className="text-slate-300">{item.quantity}</td>
                  <td className="text-slate-300">₹{item.unitPrice.toLocaleString()}</td>
                  <td className="text-emerald-400 font-medium">₹{(item.quantity*item.unitPrice).toLocaleString()}</td>
                  <td className="text-slate-400">{item.vendor}</td>
                  <td className="text-slate-400">{item.purchaseDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── LEAVES ────────────────────────────────────────────────────────────────
export function Leaves() {
  const STATUS_COLOR={pending:'yellow',approved:'green',rejected:'red'};
  return (
    <div className="space-y-5">
      <PageHeader title="Leave Management" subtitle="Staff and student leave requests"
        actions={<PrimaryBtn>➕ Apply Leave</PrimaryBtn>}/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Pending" value={LEAVE_REQUESTS.filter(l=>l.status==='pending').length} icon="⏳" gradient="from-amber-500 to-orange-500"/>
        <StatCard title="Approved" value={LEAVE_REQUESTS.filter(l=>l.status==='approved').length} icon="✅" gradient="from-emerald-500 to-teal-500"/>
        <StatCard title="Rejected" value="1" icon="❌" gradient="from-red-500 to-rose-500"/>
        <StatCard title="This Month" value={LEAVE_REQUESTS.length} icon="📅" gradient="from-blue-500 to-cyan-500"/>
      </div>
      <div className="glass-static overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Name</th><th>Role</th><th>Leave Type</th><th>From</th><th>To</th><th>Days</th><th>Reason</th><th>Status</th><th>Action</th></tr></thead>
            <tbody>
              {LEAVE_REQUESTS.map(l=>(
                <tr key={l.id}>
                  <td className="text-white font-medium">{l.name}</td>
                  <td><Badge type="blue">{l.role}</Badge></td>
                  <td className="text-slate-300">{l.type}</td>
                  <td className="text-slate-400">{l.from}</td>
                  <td className="text-slate-400">{l.to}</td>
                  <td className="text-slate-300">{l.days}</td>
                  <td className="text-slate-400 text-xs max-w-xs truncate">{l.reason}</td>
                  <td><Badge type={STATUS_COLOR[l.status]}>{l.status}</Badge></td>
                  <td>
                    {l.status==='pending'&&<div className="flex gap-1"><button className="badge badge-green cursor-pointer hover:opacity-80">✓ Approve</button><button className="badge badge-red cursor-pointer hover:opacity-80">✗ Reject</button></div>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ─── COMMUNICATION ────────────────────────────────────────────────────────
export function Communication() {
  const [msg,setMsg]=useState('');
  return (
    <div className="space-y-5">
      <PageHeader title="Communication" subtitle="Internal messages and broadcast announcements"/>
      <div className="grid lg:grid-cols-3 gap-4">
        <GlassCard noHover className="lg:col-span-1">
          <SectionTitle>Conversations</SectionTitle>
          <div className="space-y-2">
            {[{name:'Priya Verma',msg:'Regarding homework submission...',time:'2m',unread:2},{name:'Amit Joshi',msg:'Lab report update',time:'15m',unread:0},{name:'All Teachers',msg:'Staff meeting tomorrow',time:'1h',unread:5}].map((c,i)=>(
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-800/30 cursor-pointer transition-all">
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0" style={{background:'linear-gradient(135deg,#3b82f6,#06b6d4)'}}>{c.name.charAt(0)}</div>
                <div className="flex-1 min-w-0">
                  <p className="text-white text-xs font-medium">{c.name}</p>
                  <p className="text-slate-500 text-[10px] truncate">{c.msg}</p>
                </div>
                <div className="text-right">
                  <p className="text-slate-500 text-[10px]">{c.time}</p>
                  {c.unread>0&&<span className="badge badge-blue">{c.unread}</span>}
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard noHover className="lg:col-span-2">
          <SectionTitle>Broadcast Announcement</SectionTitle>
          <div className="space-y-3">
            <div><label className="text-xs text-slate-400 block mb-1">Title</label><input placeholder="Announcement title"/></div>
            <div><label className="text-xs text-slate-400 block mb-1">Send To</label>
              <select><option>All</option><option>Students</option><option>Parents</option><option>Teachers</option></select>
            </div>
            <div><label className="text-xs text-slate-400 block mb-1">Message</label><textarea rows={4} value={msg} onChange={e=>setMsg(e.target.value)} placeholder="Type your announcement here..."/></div>
            <div className="flex gap-2">
              <PrimaryBtn>📢 Send Announcement</PrimaryBtn>
              <PrimaryBtn>💬 Send Message</PrimaryBtn>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── EVENTS ────────────────────────────────────────────────────────────────
export function Events() {
  const PRIORITY_COLOR={high:'red',medium:'yellow',low:'blue'};
  return (
    <div className="space-y-5">
      <PageHeader title="Events & Notice Board" subtitle="Create and manage school notices and events"
        actions={<PrimaryBtn>➕ Create Event</PrimaryBtn>}/>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {NOTICES.map((n,i)=>(
          <div key={n.id} className={`glass p-5 animate-fade-in delay-${i*100}`}>
            <div className="flex justify-between items-start mb-2">
              <div className="flex items-center gap-2">
                <span className="text-2xl">📢</span>
                <div>
                  <p className="text-white font-semibold text-sm">{n.title}</p>
                  <p className="text-slate-500 text-xs">{n.date} · For: {n.target}</p>
                </div>
              </div>
              <Badge type={PRIORITY_COLOR[n.priority]}>{n.priority}</Badge>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">{n.content}</p>
            <div className="flex gap-2 mt-3">
              <button className="text-blue-400 hover:text-blue-300 text-xs">Edit</button>
              <button className="text-red-400 hover:text-red-300 text-xs ml-2">Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── CERTIFICATES ─────────────────────────────────────────────────────────
export function Certificates() {
  return (
    <div className="space-y-5">
      <PageHeader title="Certificates & ID Cards" subtitle="Generate transfer, bonafide and character certificates"/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[{title:'Transfer Certificate',icon:'📄',count:5,color:'from-blue-500 to-cyan-500'},{title:'Bonafide Certificate',icon:'🏅',count:12,color:'from-emerald-500 to-teal-500'},{title:'Character Certificate',icon:'⭐',count:8,color:'from-purple-500 to-violet-500'},{title:'ID Cards',icon:'🪪',count:200,color:'from-amber-500 to-orange-500'}].map((c,i)=>(
          <div key={i} className={`glass p-5 text-center cursor-pointer animate-fade-in delay-${i*100}`}>
            <span className="text-4xl mb-3 block">{c.icon}</span>
            <p className="text-white font-semibold text-sm">{c.title}</p>
            <p className="text-slate-400 text-xs mt-1">{c.count} generated</p>
            <PrimaryBtn small>Generate</PrimaryBtn>
          </div>
        ))}
      </div>
      <GlassCard noHover>
        <SectionTitle>Recent Certificates</SectionTitle>
        <table className="data-table">
          <thead><tr><th>Student</th><th>Certificate Type</th><th>Serial No</th><th>Generated On</th><th>Action</th></tr></thead>
          <tbody>
            {[{s:'Aarav Gupta',t:'Bonafide',sn:'BC-2026-001',d:'2026-04-25'},{s:'Sneha Patel',t:'Transfer',sn:'TC-2026-001',d:'2026-04-20'}].map((r,i)=>(
              <tr key={i}>
                <td className="text-white font-medium">{r.s}</td>
                <td><Badge type="blue">{r.t}</Badge></td>
                <td className="text-slate-400 text-xs">{r.sn}</td>
                <td className="text-slate-400">{r.d}</td>
                <td><PrimaryBtn small>Download PDF</PrimaryBtn></td>
              </tr>
            ))}
          </tbody>
        </table>
      </GlassCard>
    </div>
  );
}

// ─── REPORTS ──────────────────────────────────────────────────────────────
export function Reports() {
  return (
    <div className="space-y-5">
      <PageHeader title="Reports Dashboard" subtitle="Analytics, charts and exportable reports"/>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[{title:'Attendance Report',icon:'📋',color:'from-blue-500 to-cyan-500'},{title:'Fee Collection',icon:'💰',color:'from-emerald-500 to-teal-500'},{title:'Exam Results',icon:'📊',color:'from-purple-500 to-violet-500'},{title:'Demographics',icon:'👥',color:'from-amber-500 to-orange-500'}].map((r,i)=>(
          <div key={i} className={`glass p-5 cursor-pointer text-center animate-fade-in delay-${i*100}`}>
            <span className="text-3xl mb-2 block">{r.icon}</span>
            <p className="text-white font-medium text-sm">{r.title}</p>
            <div className="flex gap-1 mt-2 justify-center">
              <PrimaryBtn small>PDF</PrimaryBtn>
              <PrimaryBtn small>Excel</PrimaryBtn>
            </div>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <GlassCard noHover>
          <SectionTitle>Top Performing Students</SectionTitle>
          <div className="space-y-2">
            {[{name:'Ananya Singh',class:'10A',score:'94.2%',rank:1},{name:'Aarav Gupta',class:'8A',score:'82.8%',rank:2},{name:'Riya Sharma',class:'9B',score:'80.1%',rank:3}].map((s,i)=>(
              <div key={i} className="flex items-center gap-3 p-3 rounded-xl" style={{background:'rgba(30,41,59,0.4)'}}>
                <span className="text-lg font-bold" style={{color:i===0?'#f59e0b':i===1?'#94a3b8':'#cd7f32'}}>#{s.rank}</span>
                <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-xs font-bold" style={{background:'linear-gradient(135deg,#3b82f6,#06b6d4)'}}>{s.name.charAt(0)}</div>
                <div className="flex-1"><p className="text-white text-sm">{s.name}</p><p className="text-slate-500 text-xs">Class {s.class}</p></div>
                <span className="text-emerald-400 font-bold text-sm">{s.score}</span>
              </div>
            ))}
          </div>
        </GlassCard>
        <GlassCard noHover>
          <SectionTitle>Fee Collection Summary</SectionTitle>
          <div className="space-y-2">
            {[{label:'April Collected',value:'₹3,20,000',pct:80,color:'#10b981'},{label:'April Pending',value:'₹41,000',pct:10,color:'#f59e0b'},{label:'Total Overdue',value:'₹14,000',pct:4,color:'#ef4444'}].map(f=>(
              <div key={f.label}>
                <div className="flex justify-between text-xs mb-1"><span className="text-slate-400">{f.label}</span><span className="font-medium" style={{color:f.color}}>{f.value}</span></div>
                <div className="progress-bar"><div className="progress-fill" style={{width:`${f.pct}%`,background:f.color}}/></div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

// ─── SETTINGS ─────────────────────────────────────────────────────────────
export function Settings() {
  return (
    <div className="space-y-5">
      <PageHeader title="Settings & Master Data" subtitle="Configure school settings and dropdown masters"/>
      <div className="grid lg:grid-cols-2 gap-6">
        <GlassCard noHover>
          <SectionTitle>School Information</SectionTitle>
          <div className="space-y-3">
            {[{l:'School Name',v:'NEXTWAY Academy'},{l:'School Code',v:'NWA001'},{l:'Board',v:'CBSE'},{l:'City',v:'Indore'},{l:'Phone',v:'+91 731 400 0000'},{l:'Email',v:'info@nextway.edu.in'}].map(f=>(
              <div key={f.l}><label className="text-xs text-slate-400 block mb-1">{f.l}</label><input defaultValue={f.v}/></div>
            ))}
            <PrimaryBtn>Save Changes</PrimaryBtn>
          </div>
        </GlassCard>
        <div className="space-y-4">
          <GlassCard noHover>
            <SectionTitle>Master Data</SectionTitle>
            <div className="grid grid-cols-2 gap-2">
              {['Designations','Departments','Fee Heads','Leave Types','Categories','Subjects','Grading Scale','Academic Year'].map(m=>(
                <button key={m} className="glass p-3 text-left hover:bg-slate-700/30 transition-all">
                  <p className="text-slate-300 text-xs font-medium">{m}</p>
                </button>
              ))}
            </div>
          </GlassCard>
          <GlassCard noHover>
            <SectionTitle>Current Academic Year</SectionTitle>
            <div className="p-4 rounded-xl" style={{background:'rgba(59,130,246,0.1)',border:'1px solid rgba(59,130,246,0.2)'}}>
              <p className="text-white font-semibold">2025-26</p>
              <p className="text-slate-400 text-xs mt-1">Apr 1, 2025 — Mar 31, 2026</p>
              <span className="badge badge-green mt-2 inline-block">Current</span>
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}

// ─── AUDIT LOGS ───────────────────────────────────────────────────────────
export function AuditLogs() {
  const ACTION_COLOR={UPDATE:'yellow',CREATE:'green',DELETE:'red',LOGIN:'blue'};
  return (
    <div className="space-y-5">
      <PageHeader title="Audit Logs" subtitle="Immutable trail of all system actions"/>
      <div className="glass-static p-4 flex gap-3 flex-wrap">
        <select style={{width:'auto',paddingTop:'0.5rem',paddingBottom:'0.5rem'}}><option>All Actions</option><option>CREATE</option><option>UPDATE</option><option>DELETE</option><option>LOGIN</option></select>
        <select style={{width:'auto',paddingTop:'0.5rem',paddingBottom:'0.5rem'}}><option>All Users</option></select>
        <input type="date" style={{width:'auto',paddingTop:'0.5rem',paddingBottom:'0.5rem'}}/>
      </div>
      <div className="glass-static overflow-hidden">
        <div className="overflow-x-auto">
          <table className="data-table">
            <thead><tr><th>Timestamp</th><th>User</th><th>Action</th><th>Entity</th><th>Detail</th><th>IP Address</th></tr></thead>
            <tbody>
              {AUDIT_LOGS.map(l=>(
                <tr key={l.id}>
                  <td className="text-slate-400 text-xs">{l.time}</td>
                  <td className="text-white font-medium text-sm">{l.user}</td>
                  <td><Badge type={ACTION_COLOR[l.action]}>{l.action}</Badge></td>
                  <td><span className="badge badge-purple">{l.entity}</span></td>
                  <td className="text-slate-400 text-xs max-w-xs">{l.detail}</td>
                  <td className="text-slate-500 text-xs font-mono">{l.ip}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
