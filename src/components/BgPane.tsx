export function BgPane() {
  return (
<section id={"bgPane"} data-pane={"bg"} hidden={true}>
<h2 >
{"Video format"}
</h2>
<div className={"grid"}>
<label >
{"Shape"}
<select id={"sFmt"}>
<option value="sq">
{"Square 1:1"}
</option>
<option value="v">
{"Vertical 9:16 (Shorts)"}
</option>
</select>
</label>
<label >
{"Picture quality"}
<select id={"sQ"}>
<option value="1">
{"Normal"}
</option>
<option value="1.5">
{"High"}
</option>
<option value="2">
{"Ultra"}
</option>
</select>
</label>
</div>
<h2 >
{"Background"}
</h2>
<div className={"grid"}>
<label className={"full"}>
{"Replace background (JPG / PNG / WebP)"}
<input type={"file"} id={"bgFile"} accept={"image/*"} />
</label>
<label >
{"Fit"}
<select data-bg={"fit"}>
<option value="cover">
{"Fill (crop edges)"}
</option>
<option value="contain">
{"Fit inside"}
</option>
<option value="stretch">
{"Stretch"}
</option>
</select>
</label>
<label >
{"Color behind"}
<input type={"color"} data-bg={"color"} />
</label>
<label >
{"Zoom %"}
<input type={"range"} data-bg={"zoom"} min={"50"} max={"400"} step={"1"} />
</label>
<label >
{"Move X %"}
<input type={"range"} data-bg={"x"} min={"-100"} max={"100"} step={"1"} />
</label>
<label >
{"Move Y %"}
<input type={"range"} data-bg={"y"} min={"-100"} max={"100"} step={"1"} />
</label>
<label >
{"Brightness"}
<input type={"range"} data-bg={"bright"} min={"0.2"} max={"1.6"} step={"0.05"} />
</label>
<label >
{"Blur"}
<input type={"range"} data-bg={"blur"} min={"0"} max={"20"} step={"1"} />
</label>
<label >
{"Dark edges"}
<input type={"range"} data-bg={"vig"} min={"0"} max={"0.9"} step={"0.05"} />
</label>
</div>
<div className={"row"}>
<button type={"button"} id={"bgDef"}>
{"Default background"}
</button>
<button type={"button"} id={"bgNone"}>
{"No picture (solid color)"}
</button>
</div>
<p className={"hint"} id={"bgMsg"} />
</section>
  );
}
