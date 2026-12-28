export function GearPane() {
  return (
<section data-pane={"gear"} hidden={true}>
<h2 >
{"Weapon"}
</h2>
<div className={"grid"}>
<div className={"wpick"} id={"wpick"} style={{gridColumn: "1/-1"} as React.CSSProperties}>
<button type={"button"} className={"wbtn on"} data-w={""} title={"None"}>
<svg viewBox={"0 0 64 40"} width={"48"} height={"30"}>
<path d={"M20 8 L44 32 M44 8 L20 32"} stroke={"#777"} stroke-width={"4"} />
</svg>
<span >
{"None"}
</span>
</button>
<button type={"button"} className={"wbtn "} data-w={"pistol"} title={"Pistol"}>
<svg viewBox={"0 0 64 40"} width={"48"} height={"30"}>
<rect x={"6"} y={"10"} width={"40"} height={"12"} fill={"#555"} />
<rect x={"9"} y={"20"} width={"11"} height={"17"} fill={"#333"} />
<rect x={"28"} y={"8"} width={"18"} height={"4"} fill={"#888"} />
</svg>
<span >
{"Pistol"}
</span>
</button>
<button type={"button"} className={"wbtn "} data-w={"knife"} title={"Knife"}>
<svg viewBox={"0 0 64 40"} width={"48"} height={"30"}>
<rect x={"4"} y={"16"} width={"16"} height={"9"} fill={"#6b4a2b"} />
<rect x={"20"} y={"11"} width={"4"} height={"19"} fill={"#999"} />
<path d={"M24 14 L60 19 L60 22 L24 26Z"} fill={"#dfe6ee"} />
</svg>
<span >
{"Knife"}
</span>
</button>
<button type={"button"} className={"wbtn "} data-w={"greatsword"} title={"Greatsword"}>
<svg viewBox={"0 0 64 40"} width={"48"} height={"30"}>
<rect x={"2"} y={"17"} width={"14"} height={"6"} fill={"#3a2a1e"} />
<rect x={"16"} y={"9"} width={"5"} height={"22"} fill={"#777"} />
<path d={"M21 11 H58 L62 20 L58 29 H21Z"} fill={"#b9bfc9"} stroke={"#4a4f5a"} stroke-width={"2"} />
</svg>
<span >
{"Greatsword"}
</span>
</button>
<button type={"button"} className={"wbtn "} data-w={"notebook"} title={"Notebook"}>
<svg viewBox={"0 0 64 40"} width={"48"} height={"30"}>
<rect x={"18"} y={"3"} width={"28"} height={"34"} fill={"#111"} stroke={"#ccc"} stroke-width={"2"} />
<rect x={"23"} y={"11"} width={"18"} height={"4"} fill={"#eee"} />
<rect x={"23"} y={"19"} width={"18"} height={"2"} fill={"#eee"} />
<rect x={"23"} y={"25"} width={"12"} height={"2"} fill={"#eee"} />
</svg>
<span >
{"Notebook"}
</span>
</button>
<button type={"button"} className={"wbtn "} data-w={"odm"} title={"ODM Gear"}>
<svg viewBox={"0 0 64 40"} width={"48"} height={"30"}>
<svg viewBox={"0 0 48 48"}>
<rect x={"8"} y={"22"} width={"14"} height={"10"} fill={"#5a5f6a"} />
<path d={"M22 25 L44 23 L44 25 L22 29Z"} fill={"#c9d1dc"} />
<path d={"M10 22 L30 8"} stroke={"#aaa"} stroke-width={"1.5"} />
</svg>
</svg>
<span >
{"ODM Gear"}
</span>
</button>
</div>
<p className={"hint"} id={"wDesc"} style={{gridColumn: "1/-1"} as React.CSSProperties}>
{"No weapon equipped."}
</p>
<div className={"grid"} id={"wPar"} style={{gridColumn: "1/-1"} as React.CSSProperties} />
<label >
{"Weapon size"}
<input type={"range"} data-ws={"scale"} min={"0.3"} max={"3"} step={"0.05"} />
</label>
<label >
{"Weapon angle"}
<input type={"range"} data-ws={"rot"} min={"-180"} max={"180"} step={"5"} />
</label>
<label >
{"Weapon distance"}
<input type={"range"} data-ws={"dist"} min={"-30"} max={"60"} step={"1"} />
</label>
<button id={"wReset"} type={"button"} style={{alignSelf: "end"} as React.CSSProperties}>
{" Reset weapon "}
</button>
<button id={"wFlipX"} type={"button"}>
{"Mirror ↔"}
</button>
<button id={"wFlipY"} type={"button"}>
{"Flip ↕"}
</button>
<label className={"full"}>
{"Image for the selected weapon (PNG)"}
<input id={"wpng"} type={"file"} accept={"image/*"} />
</label>
<button id={"clrW"} type={"button"} style={{gridColumn: "1/-1"} as React.CSSProperties}>
{" Remove weapon image "}
</button>
</div>
<h2 >
{"Abilities"}
</h2>
<div className={"grid"}>
<label className={"full"}>
{"Ability 1"}
<select data-k={"ab1"}>
<option value="">
{"none"}
</option>
<option value="clones">
{"Shadow Clones"}
</option>
<option value="rasengan">
{"Rasengan"}
</option>
<option value="gojo">
{"Domain: Infinite Void"}
</option>
<option value="sukuna">
{"Domain: Malevolent Shrine"}
</option>
<option value="mahoraga">
{"Divine General Mahoraga"}
</option>
<option value="titan">
{"Titan Shift"}
</option>
<option value="deathnote">
{"Death Note"}
</option>
<option value="purple">
{"Hollow Purple"}
</option>
</select>
</label>
<label className={"full"}>
{"Ability 2"}
<select data-k={"ab2"}>
<option value="">
{"none"}
</option>
<option value="clones">
{"Shadow Clones"}
</option>
<option value="rasengan">
{"Rasengan"}
</option>
<option value="gojo">
{"Domain: Infinite Void"}
</option>
<option value="sukuna">
{"Domain: Malevolent Shrine"}
</option>
<option value="mahoraga">
{"Divine General Mahoraga"}
</option>
<option value="titan">
{"Titan Shift"}
</option>
<option value="deathnote">
{"Death Note"}
</option>
<option value="purple">
{"Hollow Purple"}
</option>
</select>
</label>
<div style={{gridColumn: "1/-1"} as React.CSSProperties}>
<input id={"abQ"} className={"full"} placeholder={"Search abilities (name, anime, effect)…"} />
<select id={"abT"}>
<option value="">
{"All types"}
</option>
<option value="attack">
{"Attack"}
</option>
<option value="summon">
{"Summon"}
</option>
<option value="domain">
{"Domain"}
</option>
<option value="transform">
{"Transform"}
</option>
<option value="special">
{"Special"}
</option>
</select>
<div id={"abCat"}>
<div className={"acard"} style={{borderLeft: "4px solid #f90", padding: "6px", margin: "6px 0"} as React.CSSProperties}>
<b style={{color: "#f90"} as React.CSSProperties}>
{"Shadow Clones"}
</b>
<small >
{"Summon · cd 10s"}
</small>
<p className={"hint"}>
{"Naruto: creates clones that chase and hit the enemy, then vanish."}
</p>
<div className={"row"}>
<button type={"button"} data-asl={"1:clones"} className={""}>
{"Slot 1"}
</button>
<button type={"button"} data-asl={"2:clones"} className={""}>
{"Slot 2"}
</button>
</div>
</div>
<div className={"acard"} style={{borderLeft: "4px solid #6cf", padding: "6px", margin: "6px 0"} as React.CSSProperties}>
<b style={{color: "#6cf"} as React.CSSProperties}>
{"Rasengan"}
</b>
<small >
{"Attack · cd 7s"}
</small>
<p className={"hint"}>
{"Naruto: charges a spinning orb, dashes at the enemy and knocks them back. Misses deal nothing."}
</p>
<div className={"row"}>
<button type={"button"} data-asl={"1:rasengan"} className={""}>
{"Slot 1"}
</button>
<button type={"button"} data-asl={"2:rasengan"} className={""}>
{"Slot 2"}
</button>
</div>
</div>
<div className={"acard"} style={{borderLeft: "4px solid #7af", padding: "6px", margin: "6px 0"} as React.CSSProperties}>
<b style={{color: "#7af"} as React.CSSProperties}>
{"Domain: Infinite Void"}
</b>
<small >
{"Domain · cd 18s"}
</small>
<p className={"hint"}>
{"Gojo: enemies inside the domain are slowed, cannot attack and take periodic damage."}
</p>
<div className={"row"}>
<button type={"button"} data-asl={"1:gojo"} className={"on"}>
{"Slot 1"}
</button>
<button type={"button"} data-asl={"2:gojo"} className={""}>
{"Slot 2"}
</button>
</div>
</div>
<div className={"acard"} style={{borderLeft: "4px solid #e22", padding: "6px", margin: "6px 0"} as React.CSSProperties}>
<b style={{color: "#e22"} as React.CSSProperties}>
{"Domain: Malevolent Shrine"}
</b>
<small >
{"Domain · cd 18s"}
</small>
<p className={"hint"}>
{"Sukuna: a storm of slashes hits everything inside the domain."}
</p>
<div className={"row"}>
<button type={"button"} data-asl={"1:sukuna"} className={""}>
{"Slot 1"}
</button>
<button type={"button"} data-asl={"2:sukuna"} className={""}>
{"Slot 2"}
</button>
</div>
</div>
<div className={"acard"} style={{borderLeft: "4px solid #ddd", padding: "6px", margin: "6px 0"} as React.CSSProperties}>
<b style={{color: "#ddd"} as React.CSSProperties}>
{"Divine General Mahoraga"}
</b>
<small >
{"Summon · cd 22s"}
</small>
<p className={"hint"}>
{"Megumi: summons Mahoraga, a large ally with its own HP that hunts the enemy."}
</p>
<div className={"row"}>
<button type={"button"} data-asl={"1:mahoraga"} className={""}>
{"Slot 1"}
</button>
<button type={"button"} data-asl={"2:mahoraga"} className={""}>
{"Slot 2"}
</button>
</div>
</div>
<div className={"acard"} style={{borderLeft: "4px solid #d54", padding: "6px", margin: "6px 0"} as React.CSSProperties}>
<b style={{color: "#d54"} as React.CSSProperties}>
{"Titan Shift"}
</b>
<small >
{"Transform · cd 20s"}
</small>
<p className={"hint"}>
{"Grow into a titan: bigger body and hitbox, more damage, speed and knockback."}
</p>
<div className={"row"}>
<button type={"button"} data-asl={"1:titan"} className={""}>
{"Slot 1"}
</button>
<button type={"button"} data-asl={"2:titan"} className={""}>
{"Slot 2"}
</button>
</div>
</div>
<div className={"acard"} style={{borderLeft: "4px solid #f33", padding: "6px", margin: "6px 0"} as React.CSSProperties}>
<b style={{color: "#f33"} as React.CSSProperties}>
{"Death Note"}
</b>
<small >
{"Special · cd 30s"}
</small>
<p className={"hint"}>
{"Writes the enemy's name. After a delay: heavy damage, or instant death if their HP is low (bosses resist)."}
</p>
<div className={"row"}>
<button type={"button"} data-asl={"1:deathnote"} className={""}>
{"Slot 1"}
</button>
<button type={"button"} data-asl={"2:deathnote"} className={""}>
{"Slot 2"}
</button>
</div>
</div>
<div className={"acard"} style={{borderLeft: "4px solid #c4f", padding: "6px", margin: "6px 0"} as React.CSSProperties}>
<b style={{color: "#c4f"} as React.CSSProperties}>
{"Hollow Purple"}
</b>
<small >
{"Attack · cd 22s"}
</small>
<p className={"hint"}>
{"Gojo: blue and red spheres merge into a huge purple projectile."}
</p>
<div className={"row"}>
<button type={"button"} data-asl={"1:purple"} className={""}>
{"Slot 1"}
</button>
<button type={"button"} data-asl={"2:purple"} className={"on"}>
{"Slot 2"}
</button>
</div>
</div>
</div>
</div>
<p className={"hint"} id={"abHint"} style={{gridColumn: "1/-1"} as React.CSSProperties}>
<b style={{color: "#7af"} as React.CSSProperties}>
{"Domain: Infinite Void"}
</b>
{": Gojo: enemies inside the domain are slowed, cannot attack and take periodic damage. (every 18s)"}
<br  />
<b style={{color: "#c4f"} as React.CSSProperties}>
{"Hollow Purple"}
</b>
{": Gojo: blue and red spheres merge into a huge purple projectile. (every 22s)"}
</p>
<div id={"abCards"} style={{gridColumn: "1/-1", display: "flex", flexDirection: "column", gap: "8px"} as React.CSSProperties}>
<div className={"acard"} style={{borderLeftColor: "#7af"} as React.CSSProperties}>
<div className={"ahead"}>
<b style={{color: "#7af"} as React.CSSProperties}>
{"Domain: Infinite Void"}
</b>
<input type={"checkbox"} data-aon={"gojo"} defaultChecked={true} title={"Enabled"} />
<input type={"color"} data-aid={"gojo"} data-ak={"color"} defaultValue={"#77aaff"} title={"Effect color"} />
<button type={"button"} data-areset={"gojo"}>
{"Reset"}
</button>
</div>
<div className={"grid"}>
<label >
{"Cooldown (s)"}
<div className={"arow"}>
<input type={"range"} data-aid={"gojo"} data-ak={"cd"} min={"8"} max={"60"} step={"0.5"} defaultValue={"18"} />
<output >
{"18"}
</output>
</div>
</label>
<label >
{"Duration (s)"}
<div className={"arow"}>
<input type={"range"} data-aid={"gojo"} data-ak={"dur"} min={"2"} max={"12"} step={"0.5"} defaultValue={"5"} />
<output >
{"5"}
</output>
</div>
</label>
<label >
{"Radius"}
<div className={"arow"}>
<input type={"range"} data-aid={"gojo"} data-ak={"radius"} min={"100"} max={"320"} step={"5"} defaultValue={"230"} />
<output >
{"230"}
</output>
</div>
</label>
<label >
{"Slow %"}
<div className={"arow"}>
<input type={"range"} data-aid={"gojo"} data-ak={"power"} min={"10"} max={"95"} step={"5"} defaultValue={"60"} />
<output >
{"60"}
</output>
</div>
</label>
<label >
{"Damage per second"}
<div className={"arow"}>
<input type={"range"} data-aid={"gojo"} data-ak={"dmg"} min={"0"} max={"15"} step={"1"} defaultValue={"3"} />
<output >
{"3"}
</output>
</div>
</label>
</div>
</div>
<div className={"acard"} style={{borderLeftColor: "#c4f"} as React.CSSProperties}>
<div className={"ahead"}>
<b style={{color: "#c4f"} as React.CSSProperties}>
{"Hollow Purple"}
</b>
<input type={"checkbox"} data-aon={"purple"} defaultChecked={true} title={"Enabled"} />
<input type={"color"} data-aid={"purple"} data-ak={"color"} defaultValue={"#cc44ff"} title={"Effect color"} />
<button type={"button"} data-areset={"purple"}>
{"Reset"}
</button>
</div>
<div className={"grid"}>
<label >
{"Cooldown (s)"}
<div className={"arow"}>
<input type={"range"} data-aid={"purple"} data-ak={"cd"} min={"8"} max={"60"} step={"0.5"} defaultValue={"22"} />
<output >
{"22"}
</output>
</div>
</label>
<label >
{"Forming (s)"}
<div className={"arow"}>
<input type={"range"} data-aid={"purple"} data-ak={"form"} min={"0.6"} max={"4"} step={"0.1"} defaultValue={"1.6"} />
<output >
{"1.6"}
</output>
</div>
</label>
<label >
{"Speed"}
<div className={"arow"}>
<input type={"range"} data-aid={"purple"} data-ak={"speed"} min={"300"} max={"1400"} step={"20"} defaultValue={"700"} />
<output >
{"700"}
</output>
</div>
</label>
<label >
{"Damage"}
<div className={"arow"}>
<input type={"range"} data-aid={"purple"} data-ak={"power"} min={"20"} max={"150"} step={"5"} defaultValue={"70"} />
<output >
{"70"}
</output>
</div>
</label>
<label >
{"Size"}
<div className={"arow"}>
<input type={"range"} data-aid={"purple"} data-ak={"size"} min={"20"} max={"90"} step={"2"} defaultValue={"40"} />
<output >
{"40"}
</output>
</div>
</label>
<label >
{"Range"}
<div className={"arow"}>
<input type={"range"} data-aid={"purple"} data-ak={"range"} min={"300"} max={"1500"} step={"50"} defaultValue={"1000"} />
<output >
{"1000"}
</output>
</div>
</label>
<label >
{"Knockback"}
<div className={"arow"}>
<input type={"range"} data-aid={"purple"} data-ak={"knock"} min={"0"} max={"300"} step={"10"} defaultValue={"160"} />
<output >
{"160"}
</output>
</div>
</label>
</div>
</div>
</div>
</div>
</section>
  );
}
