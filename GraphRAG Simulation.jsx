import React, { useState, useMemo } from 'react';
import { Network, Building2, Trophy, Target, ArrowLeft, Zap, Globe, Share2, Database, Info, Layers, ChevronRight, Activity, Shield } from 'lucide-react';

/**
 * Multi-Club Brand Intelligence Graph
 * Architektur:
 * - Taxonomie (Violett): Strukturklassen / Sektoren
 * - Ontologie (Amber): Markenattribute / Werte-Logik
 * - Wissen (Teal): Konkrete Instanzen / Firmen
 */

const App = () => {
  const [selectedClub, setSelectedClub] = useState(null);
  const [selectedNode, setSelectedNode] = useState(null);
  const [hoveredElement, setHoveredElement] = useState(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const KNOWLEDGE_LAYERS = {
    TAXONOMY: { 
      label: 'Taxonomie', 
      color: '#8b5cf6', // Violett
      desc: 'Hierarchische Klassifizierung (Was ist es?)' 
    },
    ONTOLOGY: { 
      label: 'Ontologie', 
      color: '#f59e0b', // Amber
      desc: 'Semantische Definitionen (Wie ist es?)' 
    },
    KNOWLEDGE: { 
      label: 'Wissen', 
      color: '#0d9488', // Teal
      desc: 'Konkrete Instanzen (Wer ist es?)' 
    }
  };

  const clubsData = {
    hsv: {
      name: 'Hamburger SV',
      color: '#1d4ed8',
      tagline: 'Stolz & Hanseatische Exzellenz',
      description: 'Zentrale Entität im norddeutschen Sport-Ökosystem. Fokus auf Hanseatische Seriosität und globalen Handel.',
      nodes: [
        { id: 'root', label: 'HSV Core', type: 'TAXONOMY', layer: 0, details: 'Der Hamburger SV als Träger der regionalen Sport-Identität.' },
        { id: 'attr_1', label: 'Hanseatisch', type: 'ONTOLOGY', layer: 1, details: 'Ontologie: Definition von kaufmännischer Seriosität und hanseatischer Diskretion.' },
        { id: 'attr_2', label: 'Resilienz', type: 'ONTOLOGY', layer: 1, details: 'Ontologie: Die Fähigkeit der Marke, Krisen durch loyale Strukturen zu überdauern.' },
        { id: 'attr_3', label: 'Globalität', type: 'ONTOLOGY', layer: 1, details: 'Ontologie: Die Verbindung Hamburgs zur Welt (Hafen-DNA).' },
        { id: 'sec_1', label: 'Logistik', type: 'TAXONOMY', layer: 2, details: 'Taxonomie: Sektor-Klasse der maritimen Transportwirtschaft.' },
        { id: 'sec_2', label: 'Energy', type: 'TAXONOMY', layer: 2, details: 'Taxonomie: Klasse der Erneuerbaren Energien (Offshore/H2).' },
        { id: 'co_1', label: 'Hapag-Lloyd', type: 'KNOWLEDGE', layer: 3, details: 'Wissen: Reale Instanz einer globalen Linienreederei.' },
        { id: 'co_2', label: '1KOMMA5°', type: 'KNOWLEDGE', layer: 3, details: 'Wissen: Reale Instanz eines Hamburger CleanTech-Unicorns.' }
      ],
      edges: [
        { from: 'root', to: 'attr_1', reasoning: 'Der HSV ist historisch im hanseatischen Bürgertum verwurzelt; die Raute steht für kaufmännische Klarheit.' },
        { from: 'root', to: 'attr_2', reasoning: 'Wirtschaftliche Stabilität trotz sportlicher Herausforderungen beweist die hohe Marken-Resilienz.' },
        { from: 'attr_1', to: 'sec_1', reasoning: 'Hanseatische Werte wie Verlässlichkeit sind die Basis des Logistik-Clusters.' },
        { from: 'sec_1', to: 'co_1', reasoning: 'Hapag-Lloyd ist das globale Flaggschiff innerhalb der Hamburger Logistik-Taxonomie.' },
        { from: 'sec_2', to: 'co_2', reasoning: '1KOMMA5° nutzt die Hamburger Energie-Infrastruktur für innovatives Wachstum.' }
      ]
    },
    vfb: {
      name: 'VfB Stuttgart',
      color: '#e11d48',
      tagline: 'Furchtlos, Treu & Engineering',
      description: 'Kraftzentrum der Automobilindustrie. Fokus auf schwäbische Präzision und Innovationsmut.',
      nodes: [
        { id: 'root', label: 'VfB Core', type: 'TAXONOMY', layer: 0, details: 'Zentraler Repräsentant der High-Performance-Region Baden-Württemberg.' },
        { id: 'attr_1', label: 'Präzision', type: 'ONTOLOGY', layer: 1, details: 'Ontologie: Engineering-Mentalität – Exaktheit in Technik und Taktik.' },
        { id: 'attr_2', label: 'Mut', type: 'ONTOLOGY', layer: 1, details: 'Ontologie: Das "Junge Wilde"-Konzept – Vertrauen in Talent und Innovation.' },
        { id: 'sec_1', label: 'Automotive', type: 'TAXONOMY', layer: 2, details: 'Taxonomie: Weltweit führendes Industrie-Cluster im Südwesten.' },
        { id: 'co_1', label: 'Mercedes', type: 'KNOWLEDGE', layer: 3, details: 'Wissen: Reale Instanz des Automobil-Pioniers.' },
        { id: 'co_2', label: 'Porsche', type: 'KNOWLEDGE', layer: 3, details: 'Wissen: Instanz für sportliche Exzellenz und Speed.' }
      ],
      edges: [
        { from: 'root', to: 'attr_1', reasoning: 'Die Ausbildung im Nachwuchszentrum folgt den Präzisionsstandards der regionalen Industrie.' },
        { from: 'root', to: 'attr_2', reasoning: 'Furchtlosigkeit bedeutet hier, konsequent auf eigene Innovationen (Jugend) zu setzen.' },
        { from: 'attr_1', to: 'sec_1', reasoning: 'Engineering-Exzellenz ist der gemeinsame Nenner von Club-DNA und Automobilbau.' },
        { from: 'sec_1', to: 'co_1', reasoning: 'Mercedes-Benz ist die logische Anker-Instanz der regionalen Automotive-Taxonomie.' }
      ]
    },
    h96: {
      name: 'Hannover 96',
      color: '#16a34a',
      tagline: 'Niemals Allein & Mittelstand',
      description: 'Verlässlicher Partner in Niedersachsen. Fokus auf Kontinuität und regionalen Mittelstand.',
      nodes: [
        { id: 'root', label: 'H96 Core', type: 'TAXONOMY', layer: 0, details: 'Zentraler Sport-Hub mit hoher B2B-Dichte in Niedersachsen.' },
        { id: 'attr_1', label: 'Loyalität', type: 'ONTOLOGY', layer: 1, details: 'Ontologie: Gemeinschaftswert "Niemals Allein" als regionaler Bindefaktor.' },
        { id: 'attr_2', label: 'Vertrauen', type: 'ONTOLOGY', layer: 1, details: 'Ontologie: Handschlagqualität und langjährige regionale Beziehungen.' },
        { id: 'sec_1', label: 'Versicherung', type: 'TAXONOMY', layer: 2, details: 'Taxonomie: Einer der bedeutendsten Versicherungsstandorte weltweit.' },
        { id: 'co_1', label: 'TUI Group', type: 'KNOWLEDGE', layer: 3, details: 'Wissen: Globaler Tourismus-Player mit Sitz in Hannover.' },
        { id: 'co_2', label: 'VHV', type: 'KNOWLEDGE', layer: 3, details: 'Wissen: Reale Instanz für Sicherheit und Vorsorge.' }
      ],
      edges: [
        { from: 'root', to: 'attr_1', reasoning: 'Der Slogan ist ontologisch tief in der Fankultur und regionalen Wirtschaft verankert.' },
        { from: 'attr_2', to: 'sec_1', reasoning: 'Das Versicherungsgeschäft basiert essenziell auf dem Konzept des Vertrauens.' },
        { from: 'sec_1', to: 'co_2', reasoning: 'VHV verkörpert die Beständigkeit des Hannoveraner Finanzplatzes.' }
      ]
    }
  };

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const getPosition = (layer, index, total) => {
    const centerX = 400;
    const centerY = 350;
    const radii = [0, 130, 230, 330];
    const radius = radii[layer];
    if (layer === 0) return { x: centerX, y: centerY };
    const angle = (index * (2 * Math.PI / total)) - Math.PI / 2;
    return { x: centerX + Math.cos(angle) * radius, y: centerY + Math.sin(angle) * radius };
  };

  const currentClub = selectedClub ? clubsData[selectedClub] : null;

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 p-4 md:p-8 select-none overflow-x-hidden" onMouseMove={handleMouseMove}>
      
      {/* Dynamic Tooltip */}
      {hoveredElement && (
        <div 
          className="fixed z-[100] pointer-events-none transition-opacity duration-200 animate-in fade-in zoom-in-95"
          style={{ left: mousePos.x + 20, top: mousePos.y + 20 }}
        >
          <div className="bg-white/95 backdrop-blur-xl border border-slate-200 shadow-2xl rounded-2xl p-4 max-w-xs">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: hoveredElement.color || '#94a3b8' }} />
              <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">
                {hoveredElement.typeLabel || 'Zusammenhang / Warum?'}
              </span>
            </div>
            <h4 className="font-black text-slate-900 mb-2 leading-tight">
              {hoveredElement.label}
            </h4>
            <p className="text-xs text-slate-600 leading-relaxed font-medium">
              {hoveredElement.details || hoveredElement.reasoning}
            </p>
          </div>
        </div>
      )}

      {!selectedClub ? (
        // DASHBOARD START
        <div className="max-w-6xl mx-auto animate-in fade-in duration-700">
          <header className="mb-12 text-center">
            <h1 className="text-5xl font-black tracking-tighter mb-4 flex items-center justify-center gap-4 text-slate-900">
              <Database className="text-violet-600 w-12 h-12" />
              KNOWLEDGE DASHBOARD
            </h1>
            <p className="text-slate-500 max-w-2xl mx-auto font-semibold text-lg">
              Semantische Analyse von Markenattributen und Marktinstanzen.
            </p>
          </header>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {Object.entries(clubsData).map(([key, club]) => (
              <button 
                key={key}
                onClick={() => setSelectedClub(key)}
                className="group relative bg-white rounded-[2.5rem] p-10 shadow-2xl border border-slate-100 transition-all hover:-translate-y-2 hover:shadow-violet-200/50 text-left outline-none"
              >
                <div 
                  className="w-16 h-16 rounded-2xl mb-8 flex items-center justify-center text-white shadow-lg rotate-3 group-hover:rotate-0 transition-transform" 
                  style={{ backgroundColor: club.color }}
                >
                  <Trophy size={32} />
                </div>
                <h2 className="text-3xl font-black mb-2 tracking-tighter">{club.name}</h2>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-6">{club.tagline}</p>
                <div className="flex items-center text-sm font-black text-violet-600 group-hover:gap-3 transition-all uppercase">
                  Graph Analysieren <ChevronRight size={20} />
                </div>
              </button>
            ))}
          </div>
        </div>
      ) : (
        // GRAPH VIEW
        <div className="max-w-7xl mx-auto animate-in zoom-in-95 duration-500">
          <div className="flex items-center justify-between mb-8">
            <button 
              onClick={() => {setSelectedClub(null); setSelectedNode(null); setHoveredElement(null);}}
              className="flex items-center gap-2 text-sm font-black text-slate-400 hover:text-violet-600 transition-colors bg-white px-5 py-2.5 rounded-2xl shadow-sm border border-slate-100"
            >
              <ArrowLeft size={18} /> ZURÜCK
            </button>
            <div className="hidden md:flex gap-4 bg-white p-2 rounded-2xl shadow-sm border border-slate-100">
              {Object.entries(KNOWLEDGE_LAYERS).map(([key, layer]) => (
                <div key={key} className="flex items-center gap-2 px-3 py-1">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: layer.color }} />
                  <span className="text-[10px] font-black uppercase text-slate-500">{layer.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Details */}
            <div className="lg:col-span-1 space-y-6">
              <div className="bg-white rounded-[2.5rem] p-8 shadow-xl border border-slate-100 relative overflow-hidden">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-inner" style={{ backgroundColor: currentClub.color }}>
                    <Globe size={24} />
                  </div>
                  <h2 className="font-black text-2xl tracking-tighter">{currentClub.name}</h2>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed italic border-l-4 border-slate-100 pl-4 mb-8">
                  "{currentClub.description}"
                </p>
                <div className="space-y-3">
                  {Object.entries(KNOWLEDGE_LAYERS).map(([key, layer]) => (
                    <div key={key} className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                      <h4 className="text-[9px] font-black uppercase mb-1" style={{ color: layer.color }}>{layer.label}</h4>
                      <p className="text-[10px] text-slate-500 leading-tight">{layer.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {selectedNode ? (
                <div className="bg-slate-900 text-white rounded-[2.5rem] p-8 shadow-2xl animate-in slide-in-from-bottom-4">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="p-2 rounded-lg" style={{ backgroundColor: KNOWLEDGE_LAYERS[selectedNode.type]?.color || '#3b82f6' }}>
                      <Zap size={20} className="text-white" />
                    </div>
                    <h3 className="font-black text-xl uppercase tracking-tighter">{selectedNode.label}</h3>
                  </div>
                  <div className="w-full h-px bg-slate-800 my-4" />
                  <p className="text-sm text-slate-300 leading-relaxed mb-6">{selectedNode.details}</p>
                  <div className="flex items-center gap-2 text-[10px] font-bold text-slate-400 uppercase">
                    <Shield size={12} /> Validiertes Wissen
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-[2.5rem] p-8 border-2 border-dashed border-slate-200 text-center flex flex-col items-center justify-center min-h-[200px]">
                  <Target size={32} className="text-slate-200 mb-4" />
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-tight">Überfahre Linien oder Kreise für das "Warum"</p>
                </div>
              )}
            </div>

            {/* Visualizer Area */}
            <div className="lg:col-span-3 bg-white rounded-[3.5rem] shadow-2xl border border-slate-100 min-h-[750px] relative overflow-hidden flex items-center justify-center bg-[radial-gradient(#f1f5f9_1.5px,transparent_1.5px)] [background-size:32px_32px]">
              <svg width="800" height="700" viewBox="0 0 800 700">
                <defs>
                  <filter id="glow">
                    <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                    <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                  </filter>
                  <marker id="arrow" markerWidth="10" markerHeight="7" refX="28" refY="3.5" orient="auto">
                    <polygon points="0 0, 10 3.5, 0 7" fill="#94a3b8" />
                  </marker>
                </defs>

                {[130, 230, 330].map(r => (
                  <circle key={r} cx="400" cy="350" r={r} fill="none" stroke="#f1f5f9" strokeWidth="2" strokeDasharray={r === 130 ? "0" : "8 8"} />
                ))}

                {/* Edges with Reasoning-Hover */}
                {currentClub.edges.map((edge, i) => {
                  const nodeTo = currentClub.nodes.find(n => n.id === edge.to);
                  const nodeFrom = currentClub.nodes.find(n => n.id === edge.from);
                  if (!nodeTo || !nodeFrom) return null;

                  const p1 = nodeFrom.id === 'root' ? { x: 400, y: 350 } : getPosition(nodeFrom.layer, currentClub.nodes.filter(n => n.layer === nodeFrom.layer).indexOf(nodeFrom), currentClub.nodes.filter(n => n.layer === nodeFrom.layer).length);
                  const p2 = getPosition(nodeTo.layer, currentClub.nodes.filter(n => n.layer === nodeTo.layer).indexOf(nodeTo), currentClub.nodes.filter(n => n.layer === nodeTo.layer).length);
                  
                  return (
                    <g key={`edge-${i}`}>
                      {/* Interaction Bridge */}
                      <line 
                        x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} 
                        stroke="transparent" strokeWidth="15" 
                        className="cursor-help pointer-events-auto"
                        onMouseEnter={() => setHoveredElement({ 
                          label: `${nodeFrom.label} ↔ ${nodeTo.label}`, 
                          reasoning: edge.reasoning,
                          typeLabel: 'Semantische Begründung',
                          color: '#94a3b8'
                        })}
                        onMouseLeave={() => setHoveredElement(null)}
                      />
                      <line 
                        x1={p1.x} y1={p1.y} x2={p2.x} y2={p2.y} 
                        stroke={hoveredElement?.label === `${nodeFrom.label} ↔ ${nodeTo.label}` ? "#8b5cf6" : "#cbd5e1"} 
                        strokeWidth={nodeTo.layer === 1 ? "2.5" : "1.5"} 
                        markerEnd={nodeTo.layer < 3 ? "url(#arrow)" : ""} 
                        className="transition-colors duration-200 pointer-events-none"
                      />
                    </g>
                  );
                })}

                {/* Nodes with Fixed Transform Logic */}
                {currentClub.nodes.map((node, i) => {
                  const layerNodes = currentClub.nodes.filter(n => n.layer === node.layer);
                  const pos = getPosition(node.layer, layerNodes.indexOf(node), layerNodes.length);
                  const typeInfo = KNOWLEDGE_LAYERS[node.type];
                  
                  return (
                    <g 
                      key={node.id} 
                      className="cursor-pointer group outline-none" 
                      onClick={() => setSelectedNode(node)}
                      onMouseEnter={() => setHoveredElement({ 
                        ...node, 
                        typeLabel: typeInfo.label, 
                        color: typeInfo.color 
                      })}
                      onMouseLeave={() => setHoveredElement(null)}
                      style={{ transformOrigin: `${pos.x}px ${pos.y}px`, transition: 'transform 0.3s ease-out' }}
                    >
                      {/* Safety interaction circle (anti-jitter) */}
                      <circle cx={pos.x} cy={pos.y} r="60" fill="transparent" className="pointer-events-auto" />

                      {node.layer === 0 ? (
                        <circle cx={pos.x} cy={pos.y} r="55" fill={currentClub.color} filter="url(#glow)" className="transition-transform group-hover:scale-110 shadow-2xl" />
                      ) : node.type === 'TAXONOMY' ? (
                        <rect x={pos.x - 30} y={pos.y - 30} width="60" height="60" rx="12" fill={typeInfo.color} className="transition-transform group-hover:scale-110 shadow-xl" />
                      ) : (
                        <circle cx={pos.x} cy={pos.y} r={node.type === 'ONTOLOGY' ? 32 : 28} fill={typeInfo.color} 
                          className={`transition-transform group-hover:scale-110 shadow-xl ${node.type === 'KNOWLEDGE' ? 'border-4 border-slate-900' : 'border-4 border-white'}`} 
                        />
                      )}
                      
                      <text x={pos.x} y={pos.y + (node.layer === 0 ? 0 : 48)} textAnchor="middle" 
                        className={`font-black uppercase tracking-tighter pointer-events-none transition-transform group-hover:translate-y-1 ${node.layer === 0 ? 'fill-white text-xs' : 'fill-slate-700 text-[9px]'}`}
                      >
                        {node.label}
                      </text>
                      {node.layer === 0 && <Trophy x={pos.x - 12} y={pos.y - 35} size={24} className="text-white opacity-40 pointer-events-none" />}
                    </g>
                  );
                })}

                <text x="400" y="495" textAnchor="middle" className="text-[9px] font-black fill-slate-300 uppercase tracking-[0.4em]">Strukturelle Ebene</text>
                <text x="400" y="595" textAnchor="middle" className="text-[9px] font-black fill-slate-300 uppercase tracking-[0.4em]">Wissens Ebene</text>
              </svg>

              {/* Legend with Icons */}
              <div className="absolute top-10 right-10 flex flex-col gap-4 bg-white/95 backdrop-blur-2xl p-6 rounded-[2.5rem] shadow-2xl border border-slate-100">
                <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-2 flex items-center gap-2 italic">
                  <Activity size={14} /> Legende
                </h4>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-[#8b5cf6] rounded-md shadow-lg shadow-violet-500/30" />
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">Taxonomie: Sektoren</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-[#f59e0b] rounded-full shadow-lg shadow-amber-500/30 border-2 border-white" />
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">Ontologie: Werte</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 bg-[#0d9488] rounded-full shadow-lg shadow-teal-500/30 border-2 border-slate-900" />
                    <span className="text-[10px] font-bold text-slate-600 uppercase tracking-tighter">Wissen: Firmen</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;