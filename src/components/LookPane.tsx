export function LookPane() {
  return (
<section id={"lookPane"} data-pane={"look"} hidden={true}>
<h2 >
{"Look: "}
<span id={"lkName"} />
</h2>
<p className={"hint"}>
{"Custom PNG sprites, colors and cable spin for the selected fighter. Changes apply instantly in the game."}
</p>
<h2 >
{"Sprites"}
</h2>
<div className={"grid"}>
<label className={"full"}>
{"Slot"}
<select id={"lkSlot"} />
</label>
<canvas id={"lkPrev"} width={"160"} height={"190"} style={{gridColumn: "1/-1", justifySelf: "center", borderRadius: "8px", background: "#222"} as React.CSSProperties} />
<label className={"full"}>
{"Replace image (PNG)"}
<input type={"file"} id={"lkFile"} accept={"image/*"} />
</label>
<label >
{"Size %"}
<input type={"range"} data-sp={"size"} min={"20"} max={"400"} step={"5"} />
</label>
<label >
{"X offset %"}
<input type={"range"} data-sp={"x"} min={"-100"} max={"100"} step={"1"} />
</label>
<label >
{"Y offset %"}
<input type={"range"} data-sp={"y"} min={"-100"} max={"100"} step={"1"} />
</label>
<label >
{"Rotation °"}
<input type={"range"} data-sp={"rot"} min={"-180"} max={"180"} step={"5"} />
</label>
<label >
{"Anchor X"}
<input type={"range"} data-sp={"ax"} min={"0"} max={"1"} step={"0.05"} />
</label>
<label >
{"Anchor Y"}
<input type={"range"} data-sp={"ay"} min={"0"} max={"1"} step={"0.05"} />
</label>
</div>
<div className={"row"}>
<button type={"button"} id={"lkRm"}>
{"Remove image"}
</button>
<button type={"button"} id={"lkRs"}>
{"Reset placement"}
</button>
</div>
<p className={"hint"} id={"lkMsg"} />
<h2 >
{"Colors"}
</h2>
<div className={"grid"} id={"lkCols"} />
<div className={"grid"}>
<label >
{"Cable thickness"}
<input type={"range"} data-vv={"cw"} min={"1"} max={"8"} step={"0.5"} />
</label>
<label >
{"Cable opacity"}
<input type={"range"} data-vv={"ca"} min={"0.2"} max={"1"} step={"0.05"} />
</label>
</div>
<h2 >
{"Cable spin (ODM)"}
</h2>
<div className={"grid"}>
<label className={"chk"}>
<input type={"checkbox"} data-sv={"on"} />
{" Spin while swinging"}
</label>
<label >
{"Type"}
<select data-sv={"mode"}>
<option value="spin">
{"Rotation"}
</option>
<option value="flipF">
{"Front flip"}
</option>
<option value="flipB">
{"Back flip"}
</option>
<option value="cont">
{"Continuous"}
</option>
</select>
</label>
<label >
{"Speed (turns/s)"}
<input type={"range"} data-sv={"speed"} min={"0.3"} max={"4"} step={"0.1"} />
</label>
<label >
{"Direction"}
<select data-sv={"dir"}>
<option value="1">
{"Clockwise"}
</option>
<option value="-1">
{"Counter-clockwise"}
</option>
</select>
</label>
</div>
<div className={"row"}>
<button type={"button"} id={"lkCol"}>
{"Reset colors"}
</button>
<button type={"button"} id={"lkAll"}>
{"Reset all looks"}
</button>
</div>
</section>
  );
}
