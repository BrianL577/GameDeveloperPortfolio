/* ------------------------------------------------------------------
   ALL SITE CONTENT LIVES HERE. To add work, add an entry to the
   right list below, drop the image into /img, and redeploy.
   No other file needs to change.
------------------------------------------------------------------- */
window.PORTFOLIO = {
  // Bump this whenever you swap an image with the same filename; it forces browsers to refetch.
  version: "5",
  profile: {
    name: "Brian Li",
    role: "Roblox game designer & 3D artist",
    intro:
      "Seven years designing and building Roblox games solo: low-poly models, hand-painted textures, VFX, UI, animation and the combat systems that tie them together. Currently studying Computer Science at the University of Washington.",
    email: "librian577@gmail.com",
    location: "Seattle area, WA",
    links: {
      roblox: "https://www.roblox.com/users/2431701516/profile",
      linkedin: "http://www.linkedin.com/in/brian-li-376473372",
      github: "https://github.com/BrianL577",
    },
    facts: [
      { value: "7 yrs", label: "on Roblox" },
      { value: "3", label: "original games" },
      { value: "<1k", label: "tris on most props" },
    ],
  },

  // Hero image: id of an entry in `models` below.
  heroModel: "leviathan",

  // category: mesh | vfx | animation | gui | art (filter chips appear automatically once there are two or more). layout: "wide" = full row, "tall" = 1 col x 2 rows, "tall-wide" = 2 cols x 2 rows.
  // img: files in /img (without .jpg). tris: optional.
  models: [
    {
      id: "leviathan",
      name: "Sea Leviathan",
      category: "mesh",
      tris: "3,784 tris",
      tool: "Blender",
      desc: "Serpentine sea monster with a hand-painted camouflage hide, translucent fins and a full set of teeth. Built for Fair Winds.",
      img: ["leviathan"],
      alt: "Sea Leviathan in side view: a long eel-like body with a fanged wolf-like head, red eye, mottled grey-green hide and a blue dorsal fin",
      layout: "wide",
    },
    {
      id: "gore-serpent",
      name: "Gore Serpent",
      category: "mesh",
      tris: "3,156 tris",
      tool: "Blender",
      desc: "Skeletal serpent with an antlered skull, a long vertebrae spine and blood-stained gradient painting.",
      img: ["gore-serpent"],
      alt: "Gore Serpent: a bone-white skull with antlers and fangs leading a long spine of ribs stained dark red",
      layout: "wide",
    },
    {
      id: "kraken",
      name: "Kraken",
      category: "mesh",
      tris: "476 + 1,520 tris",
      tool: "Blender",
      desc: "Modular boss: one head and a reusable tentacle mesh with suckers, light enough to spawn many at once.",
      img: ["kraken-head", "kraken-tentacle"],
      layout: "tall-wide",
      alts: [
        "Kraken head, front view, pink with darker spots and white eyes",
        "Kraken tentacle, tapering with suckers along one side",
      ],
      
    },
    {
      id: "snail",
      name: "Transponder Snail",
      category: "mesh",
      tris: "896 tris",
      tool: "Blender",
      desc: "Stylized creature prop with expressive eye stalks and a hand-painted shell.",
      img: ["snail"],
      alt: "Cartoon snail with eye stalks and a blue shell holding a dial pad",
      layout: "tall",
    },
    {
      id: "cutlass",
      name: "Cutlass",
      category: "mesh",
      tris: "700 tris",
      tool: "Blender",
      desc: "Curved blade with a rippled temper line and a wrapped grip.",
      img: ["cutlass"],
      alt: "Cutlass with a curved blade, rippled dark edge and a grey crossguard",
      layout: "tall",
    },
    {
      id: "katana",
      name: "Katana",
      category: "mesh",
      tris: "612 tris",
      tool: "Blender",
      desc: "Dark blade, painted wrap pattern on the hilt and a simple square guard.",
      img: ["katana"],
      alt: "Katana with a black blade and blue-and-white wrapped hilt",
      layout: "wide",
    },
    {
      id: "angler",
      name: "Angler Fish",
      category: "mesh",
      tris: "Sculpted",
      tool: "Blender",
      desc: "Early sculpt from my senior project, made before I'd learned texturing. Included to show where I started: form and silhouette first, surface work came later.",
      img: ["angler"],
      alt: "Sculpted angler fish with a glowing lure, rows of needle teeth and a textured purple-grey hide",
      layout: "wide",
    },
  ],

  // Video clips (VFX / animation). They link out to Medal; to embed inline instead, add an mp4/gif to /img.
  clips: [
    { id: "thunderous-clap", name: "Thunderous Clap", category: "vfx", desc: "Inspired by Thunder Bagua from One Piece.", url: "https://medal.tv/games/roblox/clips/o2oozJhXlV5_8IJbM?invite=cr-MSxSOUgsNzAxOTE5MTQz" },
    { id: "maharagan", name: "Maharagan", category: "vfx", desc: "Sends out a bolt of lightning and teleports you to the target if it hits.", url: "https://medal.tv/games/roblox/clips/o2opEICtUF8ZAR9Pc?invite=cr-MSxiMUosNzAxOTE5MTQz" },
    { id: "body-flicker", name: "Body Flicker", category: "vfx", desc: "Movement effect shown in-game.", url: "https://medal.tv/games/roblox/clips/o2orQY4U6mJYyHSNo?invite=cr-MSxUbDYsNzAxOTE5MTQz" },
    { id: "light-flight", name: "Light Flight", category: "vfx", desc: "Flight effect shown in-game.", url: "https://medal.tv/games/roblox/clips/o2oumwganyCkuWCff?invite=cr-MSxXckIsNzAxOTE5MTQz" },
    { id: "spell-casting", name: "Spell Casting", category: "vfx", desc: "Spell-cast effects shown in-game.", url: "https://medal.tv/games/roblox/clips/o2oyjLGxGTIGaKEeS?invite=cr-MSxPQ1UsNzAxOTE5MTQz" },
    { id: "basic-attacks", name: "Basic Attacks", category: "animation", desc: "Basic attack animation set.", url: "https://medal.tv/games/roblox/clips/o2oHQbl8TkitU3oMt?invite=cr-MSx2cnMsNzAxOTE5MTQz" },
    { id: "running", name: "Running", category: "animation", desc: "Run cycle animation.", url: "https://medal.tv/games/roblox/clips/o2oAdQP18C-w2SYX7?invite=cr-MSxPU04sNzAxOTE5MTQz" },
    { id: "rolling", name: "Rolling", category: "animation", desc: "Rolling animations.", url: "https://medal.tv/games/roblox/clips/o2oALUG52-FvYyqjG?invite=cr-MSxPeEosNzAxOTE5MTQz" },
    { id: "kraken-anim", name: "Kraken", category: "animation", desc: "Animation for the Kraken boss model.", url: "https://medal.tv/games/roblox/clips/o2oFHl4rFRh8fxxpL?invite=cr-MSw5aUgsNzAxOTE5MTQz" },
  ],

  games: [
    {
      name: "Arcanum",
      audience: "Hardcore PvP roguelike for fans of Rogue Lineage and Deepwoken",
      url: "https://www.roblox.com/games/72287296719668/Arcanum",
      points: [
        "Class-based combat: a Brawler kit with spells, shared cooldowns, combo passives and feints",
        "Fluid movement with wall-running",
        "Combat VFX, animation and UI; admin panel for moderation",
      ],
    },
    {
      name: "Fair Winds",
      audience: "Pirate-adventure roguelike for One Piece fans",
      url: "https://www.roblox.com/games/99013438118653/Fair-Winds",
      points: [
        "Tiling ocean surface with custom normal and metalness maps",
        "Low-poly sea creatures: Leviathan and Kraken",
        "Aimed at an underserved niche between anime fans and roguelike players",
      ],
    },
    {
      name: "Battle for Brainrots",
      audience: "Trend-driven Cops-and-Robbers game for a general audience (2025)",
      url: "https://www.roblox.com/games/101379354479814/Battle-For-Brainrots",
      points: [
        "Built to ride the Steal a Brainrot trend, with a cross-server shop",
        "Ragdoll-driven chases between cops and robbers",
        "Shelved when the trend faded before launch: a lesson in scoping to market timing",
      ],
    },
  ],

  ugc: {
    name: "Demon Wings",
    blurb: "UGC back accessory made for the Roblox Marketplace.",
    url: "https://www.roblox.com/catalog/136176043613611/Demon-Wings",
    // Drop a real render at /img/demon-wings.png (or .jpg) to replace the illustration.
    image: "img/demon-wings.png",
  },

  skills: [
    ["3D art", "Blender low-poly modeling, UV unwrapping, hand-painted textures, PBR normal and metalness maps, triangle budgets"],
    ["Game design", "Combat and class design, movement, audience targeting, monetization"],
    ["VFX & animation", "Particle and beam effects, combat and character animation"],
    ["UI & 2D", "GUI design, icons, thumbnails and 2D game art in paint.net and Sketchbook"],
    ["Building", "Environments and maps in Roblox Studio"],
    ["Technical", "AI-directed Luau scripting with Claude Code; C++ and Java from a CS degree"],
  ],

  tools: ["Roblox Studio", "Blender", "paint.net", "Sketchbook"],
};
