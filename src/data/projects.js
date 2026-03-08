export const PROJECTS = [
  { title:"Base de données AirBnB", desc:"Modélisation relationnelle complète reproduisant le fonctionnement réel de la plateforme AirBnB : utilisateurs, logements, réservations, avis et paiements.", tags:["MySQL","InnoDB","MCD/MLD","SQL"], color:"#c9a84c", accent:"#e8c46a", docUrl:"https://github.com/toi/airbnb-db" },
  { title:"API REST Node.js", desc:"API REST complète avec authentification JWT, gestion des rôles, documentation Swagger et tests unitaires avec Jest.", tags:["Node.js","Express","JWT","MongoDB"], color:"#a07830", accent:"#c9a84c", docUrl:"https://github.com/toi/api-rest" },
  { title:"Application React Native", desc:"Application mobile cross-platform de gestion de tâches avec synchronisation temps réel, notifications push et mode hors-ligne.", tags:["React Native","Expo","Firebase","Redux"], color:"#c9a84c", accent:"#e8c46a", docUrl:"https://github.com/toi/mobile-app" },
  { title:"Dashboard Analytics", desc:"Tableau de bord interactif avec visualisations de données en temps réel, filtres avancés et export PDF/CSV.", tags:["React","D3.js","WebSocket","TypeScript"], color:"#b08838", accent:"#d4a850", docUrl:"https://github.com/toi/dashboard" },
  { title:"Microservices Docker", desc:"Architecture microservices orchestrée avec Docker Compose, service mesh, load balancing et monitoring avec Prometheus.", tags:["Docker","Kubernetes","CI/CD","DevOps"], color:"#a07830", accent:"#c9a84c", docUrl:"https://github.com/toi/microservices" },
  { title:"Portfolio 3D WebGL", desc:"Ce portfolio immersif en WebGL avec Three.js et React Three Fiber. Navigation en vue première personne dans une galerie virtuelle.", tags:["Three.js","React","WebGL","GLSL"], color:"#c9a84c", accent:"#e8c46a", docUrl:"https://github.com/toi/portfolio-3d" },
];

export const PAINTING_DEFS = [
  { pos:[-4.8,2.4,-8.4], rotY:0,           projIdx:0 },
  { pos:[ 0,  2.4,-8.4], rotY:0,           projIdx:1 },
  { pos:[ 4.8,2.4,-8.4], rotY:0,           projIdx:2 },
  { pos:[-11, 2.4,-2.5], rotY:Math.PI/2,   projIdx:3 },
  { pos:[-11, 2.4, 2.5], rotY:Math.PI/2,   projIdx:4 },
  { pos:[ 11, 2.4, 0  ], rotY:-Math.PI/2,  projIdx:5 },
];
