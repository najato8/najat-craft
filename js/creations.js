/* Mes créations et mes couleurs de fil.
   Pour ajouter une création :
   1. mettre la photo dans le dossier img/ (format portrait, 4:5 si possible) ;
   2. copier un bloc { ... } de ITEMS et changer les textes ;
   3. "cat" : "hair" (cheveux) ou "read" (lecture) ;
   4. "colors" : les numéros des couleurs de COLORS (0 = rose, 1 = framboise...). */

const COLORS = [
  { hex: "#f48fb1", fr: "Rose",      ar: "وردي"  }, // 0
  { hex: "#c2185b", fr: "Framboise", ar: "توتي"  }, // 1
  { hex: "#e0157f", fr: "Fuchsia",   ar: "فوشيا" }, // 2
  { hex: "#ffffff", fr: "Blanc",     ar: "أبيض"  }, // 3
  { hex: "#1d1a1c", fr: "Noir",      ar: "أسود"  }  // 4
];

const ITEMS = [
  {
    id: "serre-tete",
    cat: "hair",
    imgs: ["img/serre-tete.jpg", "img/serre-tete-2.jpg"],
    colors: [1, 3],
    fr: { n: "Serre-tête couronne de fleurs", d: "Des fleurs framboise bordées de blanc, sur un élastique doux." },
    ar: { n: "طوق شعر بتاج من الورود", d: "ورود توتية بحواف بيضاء على مطاط ناعم." }
  },
  {
    id: "chouchou",
    cat: "hair",
    imgs: ["img/chouchou.jpg"],
    colors: [2, 4],
    fr: { n: "Chouchou fleur", d: "Une fleur fuchsia sur un chouchou noir, pour illuminer un chignon." },
    ar: { n: "ربطة شعر بوردة", d: "وردة فوشيا على ربطة سوداء تضيء تسريحة الشعر." }
  },
  {
    id: "marque-page",
    cat: "read",
    imgs: ["img/marque-page.webp"],
    colors: [0, 3],
    retouch: true, // affiche « Fond retouché, pièce réelle » sur la photo
    fr: { n: "Marque-page nœud", d: "Rose et blanc, avec une bordure en coquillages et un petit nœud." },
    ar: { n: "فاصل كتاب بعقدة", d: "بالوردي والأبيض، بحافة مزخرفة وعقدة صغيرة." }
  }
];
