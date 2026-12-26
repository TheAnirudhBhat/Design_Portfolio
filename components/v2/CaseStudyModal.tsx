"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { caseContentById, getProject } from "./caseStudies";

export type CaseOrigin = {
  x: number;
  y: number;
  width: number;
  height: number;
};

type Props = {
  caseId: string | null;
  origin: CaseOrigin | null;
  onClose: () => void;
};

const MODAL_MAX_W = 1080;

export default function CaseStudyModal({ caseId, origin, onClose }: Props) { const [expanded, setExpanded] = useState(false); const touchY = useRef<number | null>(null); const [sheetH, setSheetH] = useState<number | null>(null); const [dragging, setDragging] = useState(false); const modalEl = useRef<HTMLDivElement | null>(null); const expandedRef = useRef(false); expandedRef.current = expanded; const onCloseRef = useRef(onClose); onCloseRef.current = onClose; useEffect(() => { setExpanded(false); }, [caseId]); const isMobile = () => typeof window !== "undefined" && window.innerWidth <= 768;
  useEffect(() => {
    if (!caseId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [caseId, onClose]);

  useEffect(() => { if (!caseId) return; const el = modalEl.current; if (!el) return; let startY = 0, startH = 80, dy = 0, active = false, scrolling = false; const ts = (e: TouchEvent) => { if (window.innerWidth > 768) return; startY = e.touches[0].clientY; startH = expandedRef.current ? 100 : 80; dy = 0; active = false; scrolling = false; }; const tm = (e: TouchEvent) => { if (window.innerWidth > 768 || scrolling) return; dy = startY - e.touches[0].clientY; if (!active) { if (Math.abs(dy) < 4) return; const canDrag = dy > 0 ? !expandedRef.current : el.scrollTop <= 0; if (!canDrag) { scrolling = true; return; } active = true; setDragging(true); } e.preventDefault(); setSheetH(Math.min(100, Math.max(80, startH + (dy / window.innerHeight) * 100))); }; const te = () => { touchY.current = null; if (!active) return; active = false; setDragging(false); const h = Math.min(100, Math.max(80, startH + (dy / window.innerHeight) * 100)); const dismissAt = ((startH - 80) / 100) * window.innerHeight + 64; if (dy < 0 && -dy > dismissAt && h <= 80) { setSheetH(null); onCloseRef.current(); return; } setExpanded(h >= 90); setSheetH(null); }; el.addEventListener("touchstart", ts, { passive: true }); el.addEventListener("touchmove", tm, { passive: false }); el.addEventListener("touchend", te); el.addEventListener("touchcancel", te); return () => { el.removeEventListener("touchstart", ts); el.removeEventListener("touchmove", tm); el.removeEventListener("touchend", te); el.removeEventListener("touchcancel", te); }; }, [caseId]); const initialMotion = useMemo(() => {
    if (!origin || typeof window === "undefined") return null;
    const targetW = Math.min(MODAL_MAX_W, window.innerWidth - 32);
    const targetH = window.innerHeight * 0.88;
    const cx = origin.x + origin.width / 2;
    const cy = origin.y + origin.height / 2;
    return {
      x: cx - window.innerWidth / 2,
      y: cy - window.innerHeight / 2,
      scaleX: origin.width / targetW,
      scaleY: origin.height / targetH,
      borderRadius: 16,
    };
  }, [origin]);

  const accent = caseId ? getProject(caseId)?.accent : undefined;
  const Content = caseId ? caseContentById[caseId] : undefined;

  return (
    <AnimatePresence>
      {caseId && initialMotion && Content && (
        <motion.div
          className="v2-case-overlay"
          onClick={onClose}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        >
          <motion.div
            className={`v2-case-modal${expanded ? " v2-case-modal--expanded" : ""}`} onScroll={(e) => { if (isMobile() && e.currentTarget.scrollTop > 24) setExpanded(true); }} onWheel={(e) => { if (!isMobile()) return; if (e.deltaY > 0) setExpanded(true); else if (e.deltaY < 0 && e.currentTarget.scrollTop <= 0) { if (expanded) setExpanded(false); else onClose(); } }} onTouchStart={(e) => { touchY.current = e.touches[0]?.clientY ?? null; }} onTouchMove={(e) => { if (!isMobile() || touchY.current === null) return; const delta = touchY.current - (e.touches[0]?.clientY ?? touchY.current); if (delta > 24) setExpanded(true); else if (delta < -64 && e.currentTarget.scrollTop <= 0) { if (expanded) setExpanded(false); else onClose(); } }}
            ref={modalEl} onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label="Case study"
            initial={initialMotion}
            animate={{
              x: 0,
              y: 0,
              scaleX: 1,
              scaleY: 1,
              borderRadius: 24,
            }}
            exit={initialMotion}
            transition={{ duration: 0.5, ease: [0.32, 0.72, 0, 1] }}
            style={{
              transformOrigin: "center center", ...(sheetH !== null ? { height: `${sheetH}dvh`, maxHeight: `${sheetH}dvh`, transition: dragging ? "none" : undefined } : {}),
              ...(accent ? ({ "--accent": accent } as React.CSSProperties) : {}),
            }}
          >
            <div className="v2-case-fade v2-case-fade--top" aria-hidden />

            <button
              className="v2-case-close"
              onClick={onClose}
              aria-label="Close case study"
            >
              ×
            </button>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.2, duration: 0.25 }}
            >
              <Content />
            </motion.div>

            <div className="v2-case-fade v2-case-fade--bottom" aria-hidden />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
