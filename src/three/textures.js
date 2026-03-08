import * as THREE from "three";

export function makeMarbleTex() {
  const cv = document.createElement("canvas");
  cv.width = 1024; cv.height = 1024;
  const cx = cv.getContext("2d");

  const bg = cx.createLinearGradient(0, 0, 1024, 1024);
  bg.addColorStop(0,   "#2a2826");
  bg.addColorStop(0.5, "#242220");
  bg.addColorStop(1,   "#282624");
  cx.fillStyle = bg;
  cx.fillRect(0, 0, 1024, 1024);

  for (let v = 0; v < 14; v++) {
    cx.beginPath();
    let x = Math.random() * 1024, y = Math.random() * 1024;
    cx.moveTo(x, y);
    for (let s = 0; s < 50; s++) {
      x += (-14 + Math.random() * 28);
      y += (-7  + Math.random() * 14);
      cx.lineTo(x, y);
    }
    cx.strokeStyle = `rgba(201,168,76,${0.012 + Math.random() * 0.03})`;
    cx.lineWidth = 0.5 + Math.random() * 1;
    cx.stroke();
  }

  const T = 256;
  cx.strokeStyle = "rgba(0,0,0,0.55)";
  cx.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    cx.beginPath(); cx.moveTo(i * T, 0);    cx.lineTo(i * T, 1024); cx.stroke();
    cx.beginPath(); cx.moveTo(0,    i * T); cx.lineTo(1024,  i * T); cx.stroke();
  }

  const tex = new THREE.CanvasTexture(cv);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(5, 4);
  return tex;
}

export function makeWallTex() {
  const cv = document.createElement("canvas");
  cv.width = 512; cv.height = 512;
  const cx = cv.getContext("2d");

  const bg = cx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0,   "#2c2a28");
  bg.addColorStop(0.5, "#262422");
  bg.addColorStop(1,   "#2a2826");
  cx.fillStyle = bg;
  cx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 6; i++) {
    cx.beginPath();
    let x = Math.random() * 512, y = Math.random() * 512;
    cx.moveTo(x, y);
    for (let s = 0; s < 30; s++) {
      x += (-8 + Math.random() * 16);
      y += (-4 + Math.random() * 8);
      cx.lineTo(x, y);
    }
    cx.strokeStyle = `rgba(201,168,76,${0.008 + Math.random() * 0.02})`;
    cx.lineWidth   = 0.4 + Math.random() * 0.8;
    cx.stroke();
  }

  return new THREE.CanvasTexture(cv);
}

export function makeArtTex(proj, idx) {
  const cv = document.createElement("canvas");
  cv.width = 512; cv.height = 384;
  const cx = cv.getContext("2d");

  // Fond plus clair pour la lisibilité
  cx.fillStyle = "#1a1510";
  cx.fillRect(0, 0, 512, 384);

  const radG = cx.createRadialGradient(256, 192, 0, 256, 192, 280);
  radG.addColorStop(0,   proj.color + "40");
  radG.addColorStop(0.5, proj.color + "18");
  radG.addColorStop(1,   "transparent");
  cx.fillStyle = radG;
  cx.fillRect(0, 0, 512, 384);

  cx.strokeStyle = "rgba(201,168,76,0.08)";
  cx.lineWidth   = 0.5;
  for (let x = 0; x < 512; x += 32) { cx.beginPath(); cx.moveTo(x, 0); cx.lineTo(x, 384); cx.stroke(); }
  for (let y = 0; y < 384; y += 32) { cx.beginPath(); cx.moveTo(0, y); cx.lineTo(512, y); cx.stroke(); }

  cx.font         = "900 110px serif";
  cx.fillStyle    = "rgba(201,168,76,0.06)";
  cx.textAlign    = "right";
  cx.textBaseline = "bottom";
  cx.fillText("0" + (idx + 1), 490, 372);

  // Titre plus visible
  cx.font         = "bold 15px monospace";
  cx.fillStyle    = "rgba(255,255,255,0.75)";
  cx.textAlign    = "left";
  cx.textBaseline = "bottom";
  cx.fillText(proj.title.toUpperCase(), 40, 372);

  return new THREE.CanvasTexture(cv);
}
