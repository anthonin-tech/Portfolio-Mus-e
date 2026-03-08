import { PAINTING_DEFS } from "../data/projects";
import Painting from "./Painting";

export default function Paintings({ nearIdx, isOpen }) {
  return (
    <>
      {PAINTING_DEFS.map((def, i) => (
        <Painting
          key={i}
          pos={def.pos}
          rotY={def.rotY}
          projIdx={def.projIdx}
          isNear={nearIdx === i}
          isOpen={isOpen}
        />
      ))}
    </>
  );
}
