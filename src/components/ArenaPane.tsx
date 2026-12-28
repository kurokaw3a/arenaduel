export function ArenaPane() {
  return (
<section id={"arenaPane"} data-pane={"arena"} hidden={true}>
<h2 >
{"Arena"}
</h2>
<label >
{"Style "}
<select data-g={"style"}>
<option value="flat">
{"Flat gray"}
</option>
<option value="image">
{"Image arena"}
</option>
<option value="proc">
{"Drawn walls (old style)"}
</option>
</select>
</label>
<div data-only={"image"}>
<h2 >
{"Arena image"}
</h2>
<p className={"hint"}>
{"PNG with a transparent or green background (green is removed automatically). This is only the picture; the physics walls are set below."}
</p>
<div className={"grid"}>
<label className={"full"}>
{"Replace image"}
<input type={"file"} id={"arFile"} accept={"image/*"} />
</label>
<label className={"chk full"}>
<input type={"checkbox"} id={"arKey"} defaultChecked={true} />
{" Remove green background on upload"}
</label>
<label >
{"Size"}
<input type={"range"} data-gi={"s"} min={"30"} max={"150"} step={"1"} />
</label>
<label >
{"Rotation"}
<input type={"range"} data-gi={"rot"} min={"-180"} max={"180"} step={"0.5"} />
</label>
<label >
{"Image X"}
<input type={"range"} data-gi={"x"} min={"-300"} max={"300"} step={"1"} />
</label>
<label >
{"Image Y"}
<input type={"range"} data-gi={"y"} min={"-400"} max={"400"} step={"1"} />
</label>
<label >
{"Shadow"}
<input type={"range"} data-gi={"shadow"} min={"0"} max={"60"} step={"1"} />
</label>
<label >
{"Opacity"}
<input type={"range"} data-gi={"op"} min={"0.2"} max={"1"} step={"0.05"} />
</label>
</div>
</div>
<h2 >
{"Physics (where fighters bounce)"}
</h2>
<p className={"hint"}>
{"The dashed outline shows the physics walls; it is only visible while this tab is open. Click a wall on the preview (or a number) to select a face."}
</p>
<div className={"grid"}>
<label >
{"Sides"}
<input type={"range"} data-g={"n"} min={"3"} max={"12"} step={"1"} />
</label>
<label >
{"Wall distance"}
<input type={"range"} data-g={"R"} min={"80"} max={"620"} step={"1"} />
</label>
<label >
{"Rotation"}
<input type={"range"} data-g={"rot"} min={"0"} max={"360"} step={"0.5"} />
</label>
<label >
{"Arena X"}
<input type={"range"} data-g={"dx"} min={"-300"} max={"300"} step={"1"} />
</label>
<label >
{"Arena Y"}
<input type={"range"} data-g={"dy"} min={"-400"} max={"400"} step={"1"} />
</label>
<label className={"chk"}>
<input type={"checkbox"} id={"showPhys"} defaultChecked={true} />
{" Show physics outline"}
</label>
<label data-only={"proc"}>
{"Floor"}
<input type={"color"} data-g={"floor"} />
</label>
<label data-only={"proc"}>
{"Vignette"}
<input type={"range"} data-g={"vig"} min={"0"} max={"0.9"} step={"0.05"} />
</label>
<label data-only={"proc"}>
{"Outside A"}
<input type={"color"} data-g={"bg1"} />
</label>
<label data-only={"proc"}>
{"Outside B"}
<input type={"color"} data-g={"bg2"} />
</label>
</div>
<div className={"row"}>
<button type={"button"} data-ga={"shape:6"}>
{"Hexagon"}
</button>
<button type={"button"} data-ga={"shape:8"}>
{"Octagon"}
</button>
<button type={"button"} data-ga={"shape:4"}>
{"Square"}
</button>
<button type={"button"} data-ga={"fit"} data-only={"image"}>
{"Auto-fit walls to image"}
</button>
<button type={"button"} data-ga={"arReset"} data-only={"image"}>
{"Default arena"}
</button>
</div>
<h2 >
{"Wall "}
<span id={"fNum"}>
{"1"}
</span>
</h2>
<div className={"grid"}>
<div className={"fpick"} id={"fpick"} />
<label className={"full"}>
{"Move this wall in / out"}
<input type={"range"} data-f={"off"} min={"-200"} max={"200"} step={"1"} />
</label>
<label data-only={"proc"}>
{"Color"}
<input type={"color"} data-f={"color"} />
</label>
<label data-only={"proc"}>
{"Material"}
<select data-f={"mat"}>
<option value="blocks">
{"Stone blocks"}
</option>
<option value="bricks">
{"Bricks"}
</option>
<option value="smooth">
{"Smooth"}
</option>
</select>
</label>
<label data-only={"proc"}>
{"Thickness"}
<input type={"range"} data-f={"thick"} min={"12"} max={"56"} step={"1"} />
</label>
<label data-only={"proc"}>
{"Brightness"}
<input type={"range"} data-f={"bright"} min={"0.5"} max={"1.6"} step={"0.05"} />
</label>
<label data-only={"proc"}>
{"Glow"}
<input type={"range"} data-f={"glow"} min={"0"} max={"30"} step={"1"} />
</label>
<label data-only={"proc"}>
{"Glow color"}
<input type={"color"} data-f={"glowC"} />
</label>
</div>
<div className={"row"}>
<button type={"button"} data-ga={"reset"}>
{"Reset wall"}
</button>
<button type={"button"} data-ga={"copy"}>
{"Copy"}
</button>
<button type={"button"} data-ga={"paste"}>
{"Paste"}
</button>
<button type={"button"} data-ga={"all"} data-only={"proc"}>
{"Style → all"}
</button>
<button type={"button"} data-ga={"undo"}>
{"Undo"}
</button>
</div>
<div className={"row"} data-only={"proc"}>
<button type={"button"} data-ga={"p_fire"}>
{"Theme: Fire Colosseum"}
</button>
<button type={"button"} data-ga={"p_water"}>
{"Theme: Waterfall"}
</button>
<button type={"button"} data-ga={"p_sand"}>
{"Theme: Sand"}
</button>
</div>
<label >
{"Effects quality"}
<select id={"fxq"}>
<option value="1">
{"High"}
</option>
<option value="0.5">
{"Low"}
</option>
<option value="0.2">
{"Minimal"}
</option>
</select>
</label>
<p className={"hint"} id={"geoMsg"} />
</section>
  );
}
