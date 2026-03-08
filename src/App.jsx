import { useState, useCallback, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import { PAINTING_DEFS, PROJECTS } from "./data/projects";

import Room      from "./three/Room";
import Lighting  from "./three/Lighting";
import Paintings from "./three/Paintings";
import Book      from "./three/Book";

import { useFirstPerson } from "./hooks/useFirstPerson";
import { useProximity }   from "./hooks/useProximity";

import Cursor    from "./ui/Cursor";
import Logo      from "./ui/Logo";
import Counter   from "./ui/Counter";
import Hud       from "./ui/Hud";
import Hint      from "./ui/Hint";
import Modal     from "./ui/Modal";
import BookModal from "./ui/BookModal";
import Loading   from "./ui/Loading";

function Scene({ onNearChange, isOpen, onBookOpen }) {
  const playerState = useFirstPerson();
  const nearIdx     = useProximity(playerState);

  useEffect(() => {
    onNearChange(nearIdx);
  }, [nearIdx, onNearChange]);

  return (
    <>
      <Room />
      <Lighting />
      <Paintings nearIdx={nearIdx} isOpen={isOpen} />
      <Book onOpen={onBookOpen} />
    </>
  );
}

export default function App() {
  const [nearIdx,    setNearIdx]    = useState(null);
  const [modalIdx,   setModalIdx]   = useState(null);
  const [bookOpen,   setBookOpen]   = useState(false);
  const isOpen = modalIdx !== null || bookOpen;

  const handleKeyE = useCallback((e) => {
    if (e.key === "e" || e.key === "E") {
      if (bookOpen) { setBookOpen(false); return; }
      if (isOpen)   { setModalIdx(null);  return; }
      if (nearIdx !== null) setModalIdx(nearIdx);
    }
    if (e.key === "Escape") {
      setModalIdx(null);
      setBookOpen(false);
    }
  }, [nearIdx, isOpen, bookOpen]);

  useEffect(() => {
    window.addEventListener("keydown", handleKeyE);
    return () => window.removeEventListener("keydown", handleKeyE);
  }, [handleKeyE]);

  return (
    <div style={{ width: "100vw", height: "100vh", position: "relative" }}>
      <Loading />

      <Canvas
        camera={{ fov: 64, near: 0.05, far: 70,
                  position: [0, 1.65, 4], rotation: [0, 0, 0] }}
        shadows
        gl={{ toneMapping: 5, toneMappingExposure: 1.2 }}
      >
        <Scene
          onNearChange={setNearIdx}
          isOpen={isOpen}
          onBookOpen={() => setBookOpen(true)}
        />
      </Canvas>

      <Cursor />
      <Logo />
      <Counter nearIdx={nearIdx} total={PROJECTS.length} />
      <Hud />
      <Hint nearIdx={nearIdx} isOpen={isOpen} />

      {modalIdx !== null && (
        <Modal
          project={PROJECTS[modalIdx]}
          index={modalIdx}
          total={PROJECTS.length}
          onClose={() => setModalIdx(null)}
        />
      )}

      {bookOpen && (
        <BookModal onClose={() => setBookOpen(false)} />
      )}
    </div>
  );
}
