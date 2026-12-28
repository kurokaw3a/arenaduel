import { FighterPane } from "./FighterPane";
import { GearPane } from "./GearPane";
import { ArenaPane } from "./ArenaPane";
import { BgPane } from "./BgPane";
import { LookPane } from "./LookPane";
import { SoundPane } from "./SoundPane";
export function EditorPanel() {
  return (
<div className={"panel"} id={"panel"} hidden={true}>
<div className={"rosterbar"}>
<div id={"roster"}>
<div className={"chip on"} data-i={"0"}>
<i style={{background: "#d33"} as React.CSSProperties} />
<span >
{"Gojo"}
</span>
<small >
{"0 wins"}
</small>
</div>
<div className={"chip "} data-i={"1"}>
<i style={{background: "#39d"} as React.CSSProperties} />
<span >
{"Levi"}
</span>
<small >
{"0 wins"}
</small>
</div>
<div className={"chip "} data-i={"2"}>
<i style={{background: "#7ea8d5"} as React.CSSProperties} />
<span >
{"Sukuna"}
</span>
<small >
{"0 wins"}
</small>
</div>
<div className={"chip "} data-i={"3"}>
<i style={{background: "#1e502b"} as React.CSSProperties} />
<span >
{"Eren"}
</span>
<small >
{"0 wins"}
</small>
</div>
</div>
<div className={"row"}>
<button id={"add"}>
{"New fighter"}
</button>
<button id={"addPng"}>
{"Add PNGs…"}
</button>
<input id={"multi"} type={"file"} accept={"image/png,image/*"} multiple={true} hidden={true} />
</div>
<p className={"hint"}>
{" Drop PNG files anywhere on the page to create one fighter per file. "}
</p>
<p className={"hint"} id={"imgMsg"} style={{color: "#f2b134"} as React.CSSProperties} />
</div>
<nav className={"tabs"}>
<button data-tab={"arena"}>
{"Arena"}
</button>
<button data-tab={"fighter"} className={"on"}>
{"Fighter"}
</button>
<button data-tab={"gear"}>
{"Gear"}
</button>
<button data-tab={"look"}>
{"Look"}
</button>
<button data-tab={"bg"}>
{"Background"}
</button>
<button data-tab={"sound"}>
{"Sounds"}
</button>
</nav>
<div id={"editor"}>
<FighterPane />
<GearPane />
</div>
<ArenaPane />
<BgPane />
<LookPane />
<SoundPane />
</div>
  );
}
