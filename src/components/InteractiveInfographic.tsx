import React, { useMemo, useState, useRef, useEffect, useCallback } from 'react';
import {
  ChevronRight,
  ChevronDown,
  ZoomIn,
  ZoomOut,
  Maximize2,
  RotateCcw,
  Search,
  GitBranch,
  AlertTriangle,
  FileText,
  ArrowUpRight,
  Layers,
  X,
} from 'lucide-react';
import { TAX_NODES, CATEGORY_META, TaxNode } from '../data/taxKnowledgeGraph';

interface InteractiveInfographicProps {
  focusNodeId?: string | null;
  onClearFocus?: () => void;
}

interface PositionedNode {
  node: TaxNode;
  x: number;
  y: number;
  depth: number;
  parentId: string | null;
}

interface Edge {
  fromId: string;
  toId: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  color: string;
  isHighlighted: boolean;
}

const NODE_WIDTH = 256;
const NODE_HEIGHT = 86;
const H_GAP = 84;
const V_GAP = 18;

// Build parent lookup once so we can auto-expand path to any searched or cross-linked node
function buildParentMap(): Record<string, string | null> {
  const map: Record<string, string | null> = { root_1040: null };
  Object.values(TAX_NODES).forEach((parent) => {
    parent.childrenIds.forEach((cid) => {
      map[cid] = parent.id;
    });
  });
  return map;
}

const PARENT_MAP = buildParentMap();

function getAncestorChain(nodeId: string): string[] {
  const chain: string[] = [];
  let curr: string | null | undefined = nodeId;
  while (curr) {
    chain.unshift(curr);
    curr = PARENT_MAP[curr];
  }
  return chain;
}

export const InteractiveInfographic: React.FC<InteractiveInfographicProps> = ({
  focusNodeId,
  onClearFocus,
}) => {
  // Start with root_1040 expanded so the 5 main branches are visible immediately
  const [expandedIds, setExpandedIds] = useState<Set<string>>(
    () => new Set(['root_1040', 'hub_filing_status'])
  );
  const [selectedId, setSelectedId] = useState<string>('hub_filing_status');
  const [searchQuery, setSearchQuery] = useState('');
  const [zoom, setZoom] = useState(0.92);
  const [pan, setPan] = useState({ x: 36, y: 36 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number; panX: number; panY: number } | null>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const [mobileInspectorOpen, setMobileInspectorOpen] = useState(false);

  const jumpToNode = useCallback((targetId: string) => {
    if (!TAX_NODES[targetId]) return;
    const ancestors = getAncestorChain(targetId);
    setExpandedIds((prev) => {
      const next = new Set(prev);
      ancestors.forEach((aid) => {
        if (TAX_NODES[aid]?.childrenIds.length) {
          next.add(aid);
        }
      });
      if (TAX_NODES[targetId].childrenIds.length > 0) {
        next.add(targetId);
      }
      return next;
    });
    setSelectedId(targetId);
    setSearchQuery('');
  }, []);

  useEffect(() => {
    if (focusNodeId && TAX_NODES[focusNodeId]) {
      jumpToNode(focusNodeId);
      onClearFocus?.();
    }
  }, [focusNodeId, jumpToNode, onClearFocus]);

  // Compute non-overlapping tree layout from expandedIds
  const { positionedNodes, edges, canvasBounds } = useMemo(() => {
    const nodes: PositionedNode[] = [];
    const edgeList: Edge[] = [];

    const subtreeHeightCache: Record<string, number> = {};

    function measureHeight(nodeId: string): number {
      const node = TAX_NODES[nodeId];
      if (!node) return NODE_HEIGHT;
      const isExpanded = expandedIds.has(nodeId);
      const visibleChildren = isExpanded
        ? node.childrenIds.filter((cid) => Boolean(TAX_NODES[cid]))
        : [];

      if (visibleChildren.length === 0) {
        subtreeHeightCache[nodeId] = NODE_HEIGHT;
        return NODE_HEIGHT;
      }

      const childrenSum = visibleChildren.reduce(
        (sum, cid, idx) => sum + measureHeight(cid) + (idx > 0 ? V_GAP : 0),
        0
      );
      const h = Math.max(NODE_HEIGHT, childrenSum);
      subtreeHeightCache[nodeId] = h;
      return h;
    }

    measureHeight('root_1040');

    const selectedChain = new Set(getAncestorChain(selectedId));

    function placeNode(nodeId: string, depth: number, topY: number, parentId: string | null) {
      const node = TAX_NODES[nodeId];
      if (!node) return;
      const totalH = subtreeHeightCache[nodeId] || NODE_HEIGHT;
      const x = depth * (NODE_WIDTH + H_GAP);
      const y = topY + (totalH - NODE_HEIGHT) / 2;

      nodes.push({ node, x, y, depth, parentId });

      if (parentId) {
        const parentPos = nodes.find((n) => n.node.id === parentId);
        if (parentPos) {
          const catColor = CATEGORY_META[node.category].accentHex;
          edgeList.push({
            fromId: parentId,
            toId: nodeId,
            x1: parentPos.x + NODE_WIDTH,
            y1: parentPos.y + NODE_HEIGHT / 2,
            x2: x,
            y2: y + NODE_HEIGHT / 2,
            color: catColor,
            isHighlighted: selectedChain.has(nodeId) && selectedChain.has(parentId),
          });
        }
      }

      if (expandedIds.has(nodeId)) {
        const visibleChildren = node.childrenIds.filter((cid) => Boolean(TAX_NODES[cid]));
        let cursorY = topY;
        visibleChildren.forEach((cid) => {
          const childH = subtreeHeightCache[cid] || NODE_HEIGHT;
          placeNode(cid, depth + 1, cursorY, nodeId);
          cursorY += childH + V_GAP;
        });
      }
    }

    placeNode('root_1040', 0, 0, null);

    let maxX = 800;
    let maxY = 500;
    nodes.forEach((n) => {
      maxX = Math.max(maxX, n.x + NODE_WIDTH + 120);
      maxY = Math.max(maxY, n.y + NODE_HEIGHT + 120);
    });

    return {
      positionedNodes: nodes,
      edges: edgeList,
      canvasBounds: { width: maxX, height: maxY },
    };
  }, [expandedIds, selectedId]);

  // Center on newly jumped node when selectedId changes via search/crosslink
  const centerOnNode = useCallback(
    (nodeId: string) => {
      const pos = positionedNodes.find((n) => n.node.id === nodeId);
      const container = canvasRef.current;
      if (!pos || !container) return;
      const rect = container.getBoundingClientRect();
      const targetPanX = rect.width * 0.42 - (pos.x + NODE_WIDTH / 2) * zoom;
      const targetPanY = rect.height * 0.48 - (pos.y + NODE_HEIGHT / 2) * zoom;
      setPan({
        x: Math.min(80, targetPanX),
        y: targetPanY,
      });
    },
    [positionedNodes, zoom]
  );

  const handleNodeClick = (node: TaxNode) => {
    setSelectedId(node.id);
    if (node.childrenIds.length > 0) {
      setExpandedIds((prev) => {
        const next = new Set(prev);
        if (next.has(node.id)) {
          // Collapse only if already selected, otherwise keep open & inspect
          if (selectedId === node.id && node.id !== 'root_1040') {
            next.delete(node.id);
          }
        } else {
          next.add(node.id);
        }
        return next;
      });
    }
    if (window.innerWidth < 1024) {
      setMobileInspectorOpen(true);
    }
  };

  const handleToggleExpandOnly = (e: React.MouseEvent, nodeId: string) => {
    e.stopPropagation();
    setExpandedIds((prev) => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }
      return next;
    });
  };

  const handleExpandAll = () => {
    const allWithChildren = Object.values(TAX_NODES)
      .filter((n) => n.childrenIds.length > 0)
      .map((n) => n.id);
    setExpandedIds(new Set(allWithChildren));
    setZoom(0.68);
    setPan({ x: 24, y: 24 });
  };

  const handleResetTree = () => {
    setExpandedIds(new Set(['root_1040', 'hub_filing_status']));
    setSelectedId('hub_filing_status');
    setZoom(0.92);
    setPan({ x: 36, y: 36 });
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button[data-node-card="true"]')) return;
    setIsDragging(true);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging || !dragStartRef.current) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setPan({
      x: dragStartRef.current.panX + dx,
      y: dragStartRef.current.panY + dy,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    dragStartRef.current = null;
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return Object.values(TAX_NODES)
      .filter(
        (n) =>
          n.titleEn.toLowerCase().includes(q) ||
          n.titleBn.toLowerCase().includes(q) ||
          n.summaryBn.toLowerCase().includes(q) ||
          n.irsRef.toLowerCase().includes(q) ||
          n.shortMetric.toLowerCase().includes(q)
      )
      .slice(0, 8);
  }, [searchQuery]);

  const selectedNode = TAX_NODES[selectedId] || TAX_NODES.root_1040;
  const selectedMeta = CATEGORY_META[selectedNode.category];
  const breadcrumbs = useMemo(() => getAncestorChain(selectedId), [selectedId]);

  // Visible cross-link arcs on canvas from selectedNode to any currently visible cross-linked node
  const visibleCrossEdges = useMemo(() => {
    const posMap = new Map(positionedNodes.map((p) => [p.node.id, p]));
    const source = posMap.get(selectedId);
    if (!source) return [];
    return selectedNode.crossLinks
      .map((cl) => {
        const target = posMap.get(cl.targetId);
        if (!target) return null;
        return {
          key: `${selectedId}->${cl.targetId}`,
          x1: source.x + NODE_WIDTH / 2,
          y1: source.y + NODE_HEIGHT,
          x2: target.x + NODE_WIDTH / 2,
          y2: target.y,
          label: cl.label,
        };
      })
      .filter((item): item is NonNullable<typeof item> => item !== null);
  }, [positionedNodes, selectedId, selectedNode.crossLinks]);

  const totalNodesCount = Object.keys(TAX_NODES).length;

  return (
    <div className="flex flex-col h-[calc(100vh-65px)] min-h-[680px] bg-slate-50">
      {/* Workspace Control Toolbar */}
      <div className="bg-white border-b border-slate-200 px-4 lg:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
        {/* Breadcrumb Path */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 overflow-x-auto max-w-full lg:max-w-[52%]">
          <GitBranch className="w-3.5 h-3.5 text-slate-400 shrink-0" />
          {breadcrumbs.map((bid, idx) => {
            const bNode = TAX_NODES[bid];
            if (!bNode) return null;
            const isLast = idx === breadcrumbs.length - 1;
            return (
              <React.Fragment key={bid}>
                {idx > 0 && <ChevronRight className="w-3.5 h-3.5 text-slate-300 shrink-0" />}
                <button
                  type="button"
                  onClick={() => {
                    jumpToNode(bid);
                    setTimeout(() => centerOnNode(bid), 40);
                  }}
                  className={`whitespace-nowrap shrink-0 transition-colors rounded px-1.5 py-0.5 ${
                    isLast
                      ? 'font-semibold text-blue-700 bg-blue-50'
                      : 'hover:text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {bNode.titleEn.replace(/^\d+\.\s*/, '')}
                </button>
              </React.Fragment>
            );
          })}
        </div>

        {/* Search + Tree Controls */}
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search rule (e.g. 8332, NRA, MFS, HOH)..."
              className="w-56 sm:w-64 pl-8 pr-7 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
                aria-label="Clear search"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
            {searchResults.length > 0 && (
              <div className="absolute right-0 mt-1.5 w-80 bg-white border border-slate-200 rounded-xl shadow-lg z-40 py-1.5 max-h-80 overflow-y-auto">
                {searchResults.map((res) => (
                  <button
                    key={res.id}
                    type="button"
                    onClick={() => {
                      jumpToNode(res.id);
                      setTimeout(() => centerOnNode(res.id), 60);
                    }}
                    className="w-full text-left px-3 py-2 hover:bg-slate-50 border-b border-slate-100 last:border-0"
                  >
                    <div className="text-xs font-semibold text-slate-900">{res.titleEn}</div>
                    <div className="text-[11px] text-slate-500 mt-0.5 truncate">{res.titleBn}</div>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center border border-slate-200 rounded-lg bg-white overflow-hidden">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.45, +(z - 0.12).toFixed(2)))}
              className="p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              title="Zoom out"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="px-2 text-xs font-mono-tabular text-slate-600 border-x border-slate-200 select-none">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.35, +(z + 0.12).toFixed(2)))}
              className="p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              title="Zoom in"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleExpandAll}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            Expand All ({totalNodesCount})
          </button>

          <button
            type="button"
            onClick={handleResetTree}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Split Stage: Interactive Canvas (Left) + Rule Inspector (Right) */}
      <div className="flex-1 flex overflow-hidden relative">
        {/* Left Interactive Mind-Map Canvas */}
        <div
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          className={`flex-1 relative overflow-hidden canvas-dot-grid select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Floating Guide Legend inside canvas */}
          <div className="absolute top-3 left-3 z-20 bg-white/95 backdrop-blur-sm border border-slate-200 rounded-lg px-3 py-2 text-xs text-slate-600 shadow-xs max-w-md pointer-events-none">
            <span className="font-semibold text-slate-900">ক্লিক করে বিস্তার করুন:</span> যেকোনো নোডে ক্লিক করলে তার সাথে যুক্ত পরবর্তী নিয়ম, ব্যতিক্রম ও ফাঁদগুলো ডানে বের হয়ে আসবে। ড্র্যাগ করে ক্যানভাস সরান।
          </div>

          {/* Mobile toggle to open inspector */}
          <button
            type="button"
            onClick={() => setMobileInspectorOpen(true)}
            className="lg:hidden absolute bottom-4 right-4 z-30 px-4 py-2.5 bg-blue-700 text-white text-xs font-semibold rounded-lg shadow-lg flex items-center gap-2"
          >
            <Layers className="w-4 h-4" />
            Inspect Selected Rule
          </button>

          {/* Transformed Graph Stage */}
          <div
            style={{
              transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
              transformOrigin: '0 0',
              width: canvasBounds.width,
              height: canvasBounds.height,
            }}
            className="relative transition-transform duration-75 ease-out"
          >
            {/* SVG Edges */}
            <svg
              width={canvasBounds.width}
              height={canvasBounds.height}
              className="absolute inset-0 pointer-events-none"
            >
              {/* Hierarchical Tree Connectors */}
              {edges.map((edge) => {
                const midX = (edge.x1 + edge.x2) / 2;
                const d = `M ${edge.x1} ${edge.y1} C ${midX} ${edge.y1}, ${midX} ${edge.y2}, ${edge.x2} ${edge.y2}`;
                return (
                  <path
                    key={`${edge.fromId}-${edge.toId}`}
                    d={d}
                    fill="none"
                    stroke={edge.isHighlighted ? edge.color : '#CBD5E1'}
                    strokeWidth={edge.isHighlighted ? 2.5 : 1.75}
                    className="transition-colors duration-150"
                  />
                );
              })}

              {/* Cross-Domain Dependency Arcs for Selected Node */}
              {visibleCrossEdges.map((ce) => {
                const curveOffset = Math.max(60, Math.abs(ce.x2 - ce.x1) * 0.25);
                const d = `M ${ce.x1} ${ce.y1} C ${ce.x1} ${ce.y1 + curveOffset}, ${ce.x2} ${ce.y2 - curveOffset}, ${ce.x2} ${ce.y2}`;
                return (
                  <g key={ce.key}>
                    <path
                      d={d}
                      fill="none"
                      stroke="#4F46E5"
                      strokeWidth={2}
                      className="edge-flow-active"
                    />
                  </g>
                );
              })}
            </svg>

            {/* Positioned Node Cards */}
            {positionedNodes.map(({ node, x, y }) => {
              const meta = CATEGORY_META[node.category];
              const isSelected = node.id === selectedId;
              const isExpanded = expandedIds.has(node.id);
              const hasChildren = node.childrenIds.length > 0;
              const isCrossTarget = selectedNode.crossLinks.some((cl) => cl.targetId === node.id);

              return (
                <div
                  key={node.id}
                  style={{
                    left: x,
                    top: y,
                    width: NODE_WIDTH,
                    height: NODE_HEIGHT,
                  }}
                  className="absolute"
                >
                  <button
                    type="button"
                    data-node-card="true"
                    onClick={() => handleNodeClick(node)}
                    className={`w-full h-full text-left rounded-xl px-3.5 py-2.5 bg-white transition-all duration-150 flex flex-col justify-between relative focus-visible:outline-2 focus-visible:outline-blue-600 ${
                      isSelected
                        ? 'ring-2 ring-blue-600 border border-blue-600 shadow-md'
                        : isCrossTarget
                          ? 'ring-2 ring-indigo-500 border border-indigo-400 shadow-sm'
                          : 'border border-slate-200 hover:border-slate-400 shadow-xs'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                          <span style={{ color: meta.accentHex }} className="font-semibold truncate">
                            {meta.label}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-tabular truncate">{node.shortMetric}</span>
                        </div>
                        <div className="text-[13px] font-bold text-slate-900 leading-snug mt-0.5 truncate">
                          {node.titleEn}
                        </div>
                      </div>

                      {hasChildren && (
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(e) => handleToggleExpandOnly(e, node.id)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter' || e.key === ' ') {
                              e.preventDefault();
                              handleToggleExpandOnly(e as unknown as React.MouseEvent, node.id);
                            }
                          }}
                          title={isExpanded ? 'Collapse branch' : 'Expand connected rules'}
                          className={`shrink-0 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md text-[11px] font-mono-tabular font-semibold transition-colors ${
                            isExpanded
                              ? 'bg-slate-900 text-white'
                              : 'bg-blue-50 text-blue-700 hover:bg-blue-100'
                          }`}
                        >
                          {isExpanded ? (
                            <ChevronDown className="w-3 h-3" />
                          ) : (
                            <ChevronRight className="w-3 h-3" />
                          )}
                          {node.childrenIds.length}
                        </span>
                      )}
                    </div>

                    <div className="text-[11.5px] text-slate-600 truncate leading-tight">
                      {node.titleBn}
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Detail Inspector Drawer */}
        <aside
          className={`${
            mobileInspectorOpen
              ? 'fixed inset-0 z-50 bg-white flex flex-col'
              : 'hidden lg:flex lg:w-[440px] xl:w-[470px] bg-white border-l border-slate-200 flex-col'
          }`}
        >
          {/* Inspector Header */}
          <div className="px-5 py-4 border-b border-slate-200 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <span style={{ color: selectedMeta.accentHex }} className="font-semibold">
                  {selectedMeta.labelBn}
                </span>
                <span aria-hidden="true">·</span>
                <span className="font-mono-tabular">{selectedNode.irsRef}</span>
              </div>
              <h2 className="text-lg font-bold text-slate-900 mt-1 leading-snug text-balance">
                {selectedNode.titleEn}
              </h2>
              <p className="text-sm font-semibold text-blue-700 mt-0.5">{selectedNode.titleBn}</p>
            </div>

            {mobileInspectorOpen && (
              <button
                type="button"
                onClick={() => setMobileInspectorOpen(false)}
                className="p-2 text-slate-500 hover:text-slate-900 rounded-lg border border-slate-200"
                aria-label="Close inspector"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Inspector Scrollable Body */}
          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-5">
            {/* Key Metric Line */}
            <div className="bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">Key Figure / Rule</span>
              <span className="text-sm font-mono-tabular font-semibold text-slate-900">
                {selectedNode.shortMetric}
              </span>
            </div>

            {/* Summary */}
            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-1.5">
                মূল বিশ্লেষণ (Overview)
              </h3>
              <p className="text-[14px] leading-relaxed text-slate-700">{selectedNode.summaryBn}</p>
            </div>

            {/* Child Branches Action List */}
            {selectedNode.childrenIds.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-slate-500 mb-2">
                  পরবর্তী সংযুক্ত ধাপ ({selectedNode.childrenIds.length}টি শাখা — ক্লিক করে যান)
                </h3>
                <div className="space-y-1.5">
                  {selectedNode.childrenIds.map((cid) => {
                    const child = TAX_NODES[cid];
                    if (!child) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => {
                          jumpToNode(cid);
                          setTimeout(() => centerOnNode(cid), 60);
                        }}
                        className="w-full text-left px-3 py-2 rounded-lg border border-slate-200 hover:border-blue-400 hover:bg-blue-50/50 transition-colors flex items-center justify-between gap-2"
                      >
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-slate-900 truncate">
                            {child.titleEn}
                          </div>
                          <div className="text-[11px] text-slate-500 truncate">{child.titleBn}</div>
                        </div>
                        <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" />
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Cross-Domain Connections (The Ripple Effects!) */}
            {selectedNode.crossLinks.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-indigo-700 mb-2 flex items-center gap-1.5">
                  <GitBranch className="w-3.5 h-3.5" />
                  ক্রস-ডোমেইন সংযোগ (অন্য অধ্যায়ে এর প্রভাব)
                </h3>
                <div className="space-y-2">
                  {selectedNode.crossLinks.map((cl) => {
                    const target = TAX_NODES[cl.targetId];
                    if (!target) return null;
                    return (
                      <button
                        key={cl.targetId}
                        type="button"
                        onClick={() => {
                          jumpToNode(cl.targetId);
                          setTimeout(() => centerOnNode(cl.targetId), 60);
                        }}
                        className="w-full text-left p-3 rounded-lg border border-indigo-200 bg-indigo-50/50 hover:bg-indigo-50 transition-colors"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-indigo-900">{cl.label}</span>
                          <span className="inline-flex items-center gap-0.5 text-[11px] font-medium text-indigo-700 whitespace-nowrap shrink-0">
                            Jump <ArrowUpRight className="w-3 h-3" />
                          </span>
                        </div>
                        <p className="text-xs text-slate-700 mt-1 leading-relaxed">{cl.reasonBn}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Key IRS Rules */}
            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-2">
                প্রিপেয়ারারের জন্য মূল নিয়মাবলি
              </h3>
              <ul className="space-y-2">
                {selectedNode.keyRules.map((rule, idx) => (
                  <li key={idx} className="text-[13.5px] leading-relaxed text-slate-700 flex gap-2">
                    <span className="font-mono-tabular text-xs font-semibold text-blue-700 mt-0.5 shrink-0">
                      {idx + 1}.
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Practical Example */}
            <div className="bg-emerald-50/70 border border-emerald-200 rounded-lg p-3.5">
              <div className="text-xs font-bold text-emerald-900 mb-1">
                বাস্তব উদাহরণ (Practical Example)
              </div>
              <p className="text-[13px] leading-relaxed text-emerald-950">
                {selectedNode.practicalExample}
              </p>
            </div>

            {/* Preparer Trap */}
            <div className="bg-amber-50/80 border border-amber-200 rounded-lg p-3.5">
              <div className="text-xs font-bold text-amber-900 mb-1 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-700 shrink-0" />
                ক্রিটিক্যাল ফাঁদ ও সতর্কতা (Preparer Trap)
              </div>
              <p className="text-[13px] leading-relaxed text-amber-950">
                {selectedNode.preparerTrap}
              </p>
            </div>

            {/* Required Supporting Documents */}
            <div>
              <h3 className="text-xs font-semibold text-slate-500 mb-2 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5" />
                প্রয়োজনীয় ডকুমেন্ট ও ফর্ম
              </h3>
              <ul className="space-y-1">
                {selectedNode.documentsRequired.map((doc, idx) => (
                  <li key={idx} className="text-xs font-mono-tabular text-slate-700 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-slate-400 shrink-0" />
                    <span>{doc}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
