import React, { useState, useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom'; // <--- ENABLE NAVIGATION
import { Search, MapPin, Navigation, Menu, User, Layers, Info, Maximize, Minimize, X, ChevronRight, GraduationCap, ArrowLeft } from 'lucide-react';

const DEPARTMENTS = ["Civil Engineering", "Computer Science", "Mechanical Eng.", "Electronics", "Administration", "Exam Cell"];
const ROOMS_GROUND = [
  { id: 'g_toilet_l', name: 'Boys Toilet', type: 'toilet', x: 0, y: 350, w: 40, h: 150 },
  { id: 'g_canteen_ent', name: 'Canteen', type: 'entrance', x: 40, y: 350, w: 100, h: 150, labelColor: 'white' },
  { id: 'g_stair_l', name: 'Stairs', type: 'stairs', x: 160, y: 380, w: 60, h: 80 },
  { id: 'g_staff_civil', name: 'Staff Room / Civil', type: 'dept', x: 220, y: 350, w: 120, h: 150, tutor: 'HOD Civil' },
  { id: 'g_exam', name: 'Exam Cell', type: 'admin', x: 340, y: 350, w: 100, h: 150, tutor: 'Exam Controller' },
  { id: 'g_reception', name: 'Reception', type: 'main_entrance', x: 440, y: 350, w: 140, h: 150, labelColor: 'white' },
  { id: 'g_class2', name: 'Class 2', type: 'class', x: 580, y: 350, w: 100, h: 150, tutor: 'Mrs. Johnson' },
  { id: 'g_class1', name: 'Class 1', type: 'class', x: 680, y: 350, w: 100, h: 150, tutor: 'Mr. Smith' },
  { id: 'g_stair_r', name: 'Stairs', type: 'stairs', x: 780, y: 380, w: 60, h: 80 },
  { id: 'g_bus_ent', name: 'Bus Gate', type: 'entrance', x: 840, y: 350, w: 100, h: 150, labelColor: 'white' },
  { id: 'g_store', name: 'Store', type: 'facility', x: 940, y: 350, w: 30, h: 150, labelColor: 'white' },
  { id: 'g_toilet_r', name: 'Boys Toilet', type: 'toilet', x: 970, y: 380, w: 30, h: 120 },
  { id: 'g_class4', name: 'Class 4', type: 'class', x: 580, y: 150, w: 100, h: 130, tutor: 'Dr. Alan' },
  { id: 'g_class3', name: 'Class 3', type: 'class', x: 680, y: 150, w: 100, h: 130, tutor: 'Ms. Davis' },
];
const ROOMS_FIRST = [
  { id: 'f1_stair_l', name: 'Stairs', type: 'stairs', x: 160, y: 380, w: 60, h: 80 },
  { id: 'f1_lab1', name: 'Computer Lab 1', type: 'lab', x: 220, y: 350, w: 220, h: 150, tutor: 'Lab Assistant' },
  { id: 'f1_corridor', name: 'Corridor', type: 'corridor', x: 440, y: 350, w: 140, h: 150 },
  { id: 'f1_class5', name: 'Class 5', type: 'class', x: 580, y: 350, w: 100, h: 150, tutor: 'Prof. X' },
  { id: 'f1_class6', name: 'Class 6', type: 'class', x: 680, y: 350, w: 100, h: 150, tutor: 'Prof. Y' },
  { id: 'f1_stair_r', name: 'Stairs', type: 'stairs', x: 780, y: 380, w: 60, h: 80 },
];
const ROOMS_SECOND = [
  { id: 'f2_stair_l', name: 'Stairs', type: 'stairs', x: 160, y: 380, w: 60, h: 80 },
  { id: 'f2_library', name: 'Central Library', type: 'library', x: 220, y: 350, w: 360, h: 150, tutor: 'Librarian' },
  { id: 'f2_class7', name: 'Class 7', type: 'class', x: 580, y: 350, w: 100, h: 150, tutor: 'Mr. Z' },
  { id: 'f2_stair_r', name: 'Stairs', type: 'stairs', x: 780, y: 380, w: 60, h: 80 },
];
const ALL_ROOMS = [...ROOMS_GROUND, ...ROOMS_FIRST, ...ROOMS_SECOND];

const getTypeStyle = (type) => {
  switch (type) {
    case 'class': return { fill: '#60A5FA', stroke: '#2563EB' };
    case 'lab': return { fill: '#C084FC', stroke: '#9333EA' };
    case 'admin': return { fill: '#4ADE80', stroke: '#16A34A' };
    case 'dept': return { fill: '#FDE047', stroke: '#CA8A04' };
    case 'stairs': return { fill: '#F59E0B', stroke: '#B45309' };
    case 'toilet': return { fill: '#93C5FD', stroke: '#3B82F6' };
    case 'library': return { fill: '#2DD4BF', stroke: '#0D9488' };
    case 'entrance': return { fill: '#EF4444', stroke: '#B91C1C' };
    case 'main_entrance': return { fill: '#DC2626', stroke: '#991B1B' };
    case 'facility': return { fill: '#6366F1', stroke: '#4338CA' };
    case 'corridor': return { fill: '#E5E7EB', stroke: '#9CA3AF' };
    default: return { fill: '#CBD5E1', stroke: '#64748B' };
  }
};

const CampusMap = () => {
  const [currentFloor, setCurrentFloor] = useState(0); 
  const [startNodeId, setStartNodeId] = useState('g_reception');
  const [endNodeId, setEndNodeId] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [pathResult, setPathResult] = useState(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [isLegendOpen, setIsLegendOpen] = useState(true);
  
  const navigate = useNavigate(); // <--- ENABLE NAVIGATION

  const currentRooms = useMemo(() => {
    if (currentFloor === 0) return ROOMS_GROUND;
    if (currentFloor === 1) return ROOMS_FIRST;
    if (currentFloor === 2) return ROOMS_SECOND;
    return [];
  }, [currentFloor]);

  const searchResults = useMemo(() => {
    if (!searchQuery) return [];
    return ALL_ROOMS.filter(room => room.name.toLowerCase().includes(searchQuery.toLowerCase()) || (room.tutor && room.tutor.toLowerCase().includes(searchQuery.toLowerCase())));
  }, [searchQuery]);

  const calculatePath = () => {
    if (!startNodeId || !endNodeId) return;
    const startRoom = ALL_ROOMS.find(r => r.id === startNodeId);
    const endRoom = ALL_ROOMS.find(r => r.id === endNodeId);
    if (!startRoom || !endRoom) return;
    let steps = [];
    let pathPoints = [];
    const startFloor = startNodeId.startsWith('g_') ? 0 : startNodeId.startsWith('f1_') ? 1 : 2;
    const endFloor = endNodeId.startsWith('g_') ? 0 : endNodeId.startsWith('f1_') ? 1 : 2;
    const CORRIDOR_Y = 320;
    const getCenter = (room) => ({ x: room.x + room.w / 2, y: room.y + room.h / 2 });
    const getWaypoints = (start, end) => [
      { x: start.x, y: start.y }, { x: start.x, y: CORRIDOR_Y }, { x: end.x, y: CORRIDOR_Y }, { x: end.x, y: end.y }
    ];
    if (startFloor === endFloor) {
      pathPoints = getWaypoints(getCenter(startRoom), getCenter(endRoom));
      steps.push(`Walk from ${startRoom.name} to ${endRoom.name}.`);
    } else {
      const stairName = "Stairs (West)";
      const stairIdCurrent = startFloor === 0 ? 'g_stair_l' : startFloor === 1 ? 'f1_stair_l' : 'f2_stair_l';
      const stairIdDest = endFloor === 0 ? 'g_stair_l' : endFloor === 1 ? 'f1_stair_l' : 'f2_stair_l';
      const stairStartObj = ALL_ROOMS.find(r => r.id === stairIdCurrent);
      const stairEndObj = ALL_ROOMS.find(r => r.id === stairIdDest);
      if(currentFloor === startFloor) pathPoints = getWaypoints(getCenter(startRoom), getCenter(stairStartObj));
      else if (currentFloor === endFloor) pathPoints = getWaypoints(getCenter(stairEndObj), getCenter(endRoom));
      steps.push(`1. Walk from ${startRoom.name} to ${stairName}.`);
      steps.push(`2. Go to ${endFloor === 0 ? 'Ground' : endFloor === 1 ? '1st' : '2nd'} Floor.`);
      steps.push(`3. Walk from ${stairName} to ${endRoom.name}.`);
    }
    setPathResult({ pathPoints, steps, startFloor, endFloor });
  };

  useEffect(() => {
    if (startNodeId && endNodeId) calculatePath();
    else setPathResult(null);
  }, [startNodeId, endNodeId, currentFloor]);

  return (
    <div className="flex h-screen bg-gray-100 font-sans overflow-hidden">
      {/* BACK BUTTON */}
      <button onClick={() => navigate('/')} className="absolute top-4 right-4 md:right-20 z-50 bg-white text-indigo-600 px-4 py-2 rounded-lg shadow-md font-bold flex items-center gap-2 hover:bg-gray-50 border border-gray-200">
        <ArrowLeft size={18} /> Back to Portfolio
      </button>

      {/* MOBILE TOGGLE */}
      <button className="md:hidden absolute top-4 left-4 z-50 p-2 bg-indigo-600 text-white rounded-lg shadow-lg" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
        <Menu size={20} />
      </button>

      {/* SIDEBAR */}
      <div className={`fixed md:relative z-40 w-80 h-full bg-white shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} ${isFullScreen ? 'hidden' : ''}`}>
        <div className="p-6 bg-gradient-to-r from-indigo-700 to-indigo-600 text-white shadow-md">
          <div className="flex items-center justify-between"><h1 className="text-2xl font-bold flex items-center gap-2"><GraduationCap size={28} /> CampusNav</h1><button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-white/80 hover:text-white"><X size={20}/></button></div>
          <p className="text-indigo-100 text-sm mt-2 font-light">Interactive Campus Guide</p>
        </div>
        <div className="p-5 flex-1 overflow-y-auto custom-scrollbar">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-6 overflow-hidden">
            <div className="bg-gray-50 p-3 border-b border-gray-100"><h2 className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2"><Navigation size={14} /> Plan Your Route</h2></div>
            <div className="p-4 space-y-4">
              <div className="relative"><div className="absolute left-3 top-3 w-2 h-2 rounded-full bg-green-500 ring-4 ring-green-100"></div><select value={startNodeId} onChange={(e) => setStartNodeId(e.target.value)} className="w-full pl-8 p-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none cursor-pointer hover:bg-white"><option value="">Select Start Point</option>{ALL_ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}</select></div>
              <div className="flex justify-center -my-2 relative z-10"><div className="bg-gray-100 p-1 rounded-full text-gray-400">⬇</div></div>
              <div className="relative"><div className="absolute left-3 top-3 w-2 h-2 rounded-full bg-red-500 ring-4 ring-red-100"></div><select value={endNodeId} onChange={(e) => setEndNodeId(e.target.value)} className="w-full pl-8 p-2.5 text-sm bg-gray-50 border border-gray-200 rounded-lg outline-none cursor-pointer hover:bg-white"><option value="">Select Destination</option>{ALL_ROOMS.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}</select></div>
            </div>
          </div>
          {pathResult && (
            <div className="bg-indigo-50 rounded-xl p-4 border border-indigo-100 mb-6 shadow-sm">
              <h3 className="font-bold text-indigo-900 mb-3 flex items-center gap-2 text-sm"><Info size={16} /> Navigation Steps</h3>
              <div className="space-y-3">{pathResult.steps.map((step, idx) => (<div key={idx} className="flex gap-3 text-sm text-indigo-800 bg-white/60 p-2 rounded-lg"><span className="flex-shrink-0 w-5 h-5 bg-indigo-200 text-indigo-700 rounded-full flex items-center justify-center text-xs font-bold">{idx + 1}</span><span className="leading-tight">{step}</span></div>))}</div>
              {pathResult.startFloor !== pathResult.endFloor && (<div className="mt-3 text-xs bg-yellow-100 text-yellow-800 p-2 rounded-lg border border-yellow-200 flex items-center gap-2"><Layers size={14} /><span>Viewing: <strong>{currentFloor === 0 ? 'Ground' : currentFloor === 1 ? '1st' : '2nd'} Floor</strong></span></div>)}
            </div>
          )}
          <div><h3 className="font-bold text-gray-800 mb-3 text-sm uppercase tracking-wider px-2">Departments</h3><div className="space-y-1">{DEPARTMENTS.map((dept, i) => (<div key={i} className="group flex items-center gap-3 p-3 rounded-lg hover:bg-white hover:shadow-sm hover:border-gray-200 border border-transparent transition-all cursor-pointer"><div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-colors"><span className="text-xs font-bold">{dept[0]}</span></div><span className="text-sm text-gray-600 group-hover:text-gray-900 font-medium">{dept}</span></div>))}</div></div>
        </div>
      </div>

      {/* CANVAS AREA */}
      <div className="flex-1 flex flex-col relative bg-slate-100">
        <div className="absolute top-0 left-0 right-0 z-30 p-4 md:p-6 pointer-events-none">
          <div className="max-w-xl mx-auto pointer-events-auto shadow-xl rounded-full">
            <div className="relative group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><Search className="text-gray-400 group-focus-within:text-indigo-500 transition-colors" size={20} /></div>
              <input type="text" placeholder="Search class, lab, or professor..." className="block w-full pl-12 pr-4 py-3 bg-white/90 backdrop-blur-md border border-gray-200 rounded-full outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
              {searchResults.length > 0 && searchQuery && (
                <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 overflow-hidden max-h-60 overflow-y-auto">
                  {searchResults.map(res => (
                    <div key={res.id} className="p-3 hover:bg-indigo-50 cursor-pointer flex justify-between items-center border-b border-gray-50" onClick={() => { setEndNodeId(res.id); setSearchQuery(''); const floor = res.id.startsWith('f1') ? 1 : res.id.startsWith('f2') ? 2 : 0; setCurrentFloor(floor); }}>
                      <div><div className="font-semibold text-gray-800">{res.name}</div>{res.tutor && <div className="text-xs text-indigo-500 flex items-center gap-1"><User size={10}/> {res.tutor}</div>}</div><ChevronRight size={16} className="text-gray-300" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
        <div className={`absolute right-6 z-30 flex flex-col gap-3 transition-all duration-500 ease-out ${isFullScreen ? 'top-6' : 'top-24'}`}>
          <div className="bg-white/80 backdrop-blur-md p-2 rounded-2xl shadow-lg border border-white/50 flex flex-col gap-2">
            {[2, 1, 0].map(floor => (<button key={floor} onClick={() => setCurrentFloor(floor)} className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm transition-all duration-200 ${currentFloor === floor ? 'bg-indigo-600 text-white shadow-lg scale-105' : 'text-gray-500 hover:bg-indigo-50 hover:text-indigo-600'}`}>{floor === 0 ? 'G' : floor}</button>))}
            <div className="h-px bg-gray-200 my-1 mx-2"></div>
            <button onClick={() => setIsFullScreen(!isFullScreen)} className="w-10 h-10 rounded-xl flex items-center justify-center text-gray-500 hover:bg-gray-100 transition-colors">{isFullScreen ? <Minimize size={18} /> : <Maximize size={18} />}</button>
          </div>
        </div>
        <div className="absolute bottom-6 left-6 z-30">
          <div className={`bg-white/90 backdrop-blur-md shadow-lg border border-gray-200 rounded-2xl transition-all duration-300 overflow-hidden ${isLegendOpen ? 'w-48' : 'w-12 h-12 flex items-center justify-center cursor-pointer hover:bg-white'}`}>
             {isLegendOpen ? (<div className="p-4"><div className="flex justify-between items-center mb-3"><h4 className="font-bold text-gray-700 text-xs uppercase">Map Legend</h4><button onClick={() => setIsLegendOpen(false)} className="text-gray-400 hover:text-gray-600"><X size={14}/></button></div><div className="space-y-2 text-xs text-gray-600"><div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-blue-400"></div> Classrooms</div><div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-purple-400"></div> Labs</div><div className="flex items-center gap-2"><div className="w-3 h-3 rounded bg-amber-400"></div> Stairs/Staff</div></div></div>) : (<button onClick={() => setIsLegendOpen(true)} className="text-indigo-600"><Info size={24}/></button>)}
          </div>
        </div>
        <div className={`flex items-center justify-center transition-all duration-500 p-4 h-full ${isFullScreen ? 'bg-slate-100 p-0' : ''}`}>
          <div className="relative transition-all duration-500 ease-in-out shadow-2xl bg-white rounded-xl overflow-hidden" style={{ width: isFullScreen ? '100%' : '90%', height: isFullScreen ? '100%' : 'auto', aspectRatio: isFullScreen ? 'auto' : '2/1', maxWidth: isFullScreen ? 'none' : '1200px' }}>
            <svg viewBox="0 0 1000 500" className="w-full h-full bg-slate-50">
              <defs><filter id="shadow" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="3"/><feOffset dx="2" dy="4" result="offsetblur"/><feComponentTransfer><feFuncA type="linear" slope="0.3"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter><pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse"><path d="M 40 0 L 0 0 0 40" fill="none" stroke="#E2E8F0" strokeWidth="1"/></pattern></defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
              <line x1="0" y1="320" x2="1000" y2="320" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
              {currentRooms.map((room) => {
                const styles = getTypeStyle(room.type);
                const active = ALL_ROOMS.filter(r => r.name.toLowerCase().includes(searchQuery.toLowerCase())).some(r => r.id === room.id && searchQuery);
                const isStart = room.id === startNodeId;
                const isEnd = room.id === endNodeId;
                return (
                  <g key={room.id} onClick={() => setEndNodeId(room.id)} className="cursor-pointer group">
                    <rect x={room.x} y={room.y} width={room.w} height={room.h} fill={active ? '#F87171' : styles.fill} stroke={isStart || isEnd ? '#4F46E5' : styles.stroke} strokeWidth={isStart || isEnd ? 4 : 1} rx="6" filter="url(#shadow)" className="transition-all duration-300 group-hover:fill-opacity-80" />
                    <text x={room.x + room.w/2} y={room.y + room.h/2} textAnchor="middle" dominantBaseline="middle" className="font-sans font-bold pointer-events-none" fill={room.labelColor || '#1E293B'} style={{ fontSize: room.w < 50 ? '10px' : '12px' }}>{room.type === 'toilet' ? '🚹' : room.type === 'stairs' ? '⚡' : room.type === 'store' ? '📦' : room.w < 50 ? '' : room.name.includes('/') ? <><tspan x={room.x + room.w/2} dy="-0.6em">{room.name.split('/')[0]}</tspan><tspan x={room.x + room.w/2} dy="1.2em">{room.name.split('/')[1]}</tspan></> : room.name}</text>
                    {isStart && (<g transform={`translate(${room.x + room.w/2}, ${room.y + room.h/2})`}><circle r="20" fill="none" stroke="#4F46E5" strokeWidth="2" className="animate-ping" /><MapPin size={24} className="text-indigo-600 -translate-x-3 -translate-y-5" /></g>)}
                    {isEnd && (<g transform={`translate(${room.x + room.w/2}, ${room.y + room.h/2})`}><circle r="20" fill="none" stroke="#EF4444" strokeWidth="2" className="animate-ping" /><MapPin size={24} fill="#EF4444" className="text-red-600 -translate-x-3 -translate-y-5" /></g>)}
                  </g>
                );
              })}
              {pathResult && pathResult.pathPoints.length > 1 && (
                <><polyline points={pathResult.pathPoints.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke="#6366F1" strokeWidth="4" strokeDasharray="8,8" strokeLinecap="round" className="opacity-50" /><circle r="6" fill="#4F46E5"><animateMotion dur="2s" repeatCount="indefinite" path={`M ${pathResult.pathPoints.map(p => `${p.x},${p.y}`).join(' L ')}`} /></circle></>
              )}
            </svg>
            <div className="absolute bottom-4 right-4 text-xs font-mono text-gray-400 select-none">CAMPUS LAYOUT v2.0</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampusMap;