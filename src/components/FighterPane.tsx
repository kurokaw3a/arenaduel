export function FighterPane() {
  return (
<section data-pane={"fighter"}>
<h2 >
{"Fighter"}
</h2>
<div className={"grid"}>
<label className={"full"}>
{"Name"}
<input data-k={"name"} />
</label>
<label className={"full"}>
{"PNG image"}
<input id={"png"} type={"file"} accept={"image/png,image/*"} />
</label>
<label className={"chk"}>
<input type={"checkbox"} data-k={"mirror"} />
{" Mirror sprite"}
</label>
<label className={"chk"}>
<input type={"checkbox"} data-k={"boss"} />
{" Boss (resists Death Note kill)"}
</label>
<label >
{"Color"}
<input type={"color"} data-k={"color"} />
</label>
<label >
{"HP"}
<input type={"number"} data-k={"hp"} min={"1"} />
</label>
<label >
{"Speed"}
<input type={"number"} data-k={"speed"} min={"50"} />
</label>
<label >
{"Size (radius)"}
<input type={"number"} data-k={"radius"} min={"15"} max={"120"} />
</label>
<label >
{"Damage"}
<input type={"number"} data-k={"dmg"} min={"1"} />
</label>
<label >
{"Rage (max bonus)"}
<input type={"number"} data-k={"rage"} min={"0"} />
</label>
<label >
{"Crit %"}
<input type={"number"} data-k={"crit"} min={"0"} max={"100"} />
</label>
<label >
{"Dodge %"}
<input type={"number"} data-k={"dodge"} min={"0"} max={"100"} />
</label>
<label >
{"Stun every (s)"}
<input type={"number"} data-k={"stunEvery"} min={"0"} step={"0.5"} />
</label>
</div>
<div className={"row"}>
<button id={"rnd"}>
{"Random stats"}
</button>
<button id={"dup"}>
{"Duplicate"}
</button>
<button id={"del"}>
{"Delete"}
</button>
<button id={"clrImg"}>
{"Remove image"}
</button>
</div>
</section>
  );
}
