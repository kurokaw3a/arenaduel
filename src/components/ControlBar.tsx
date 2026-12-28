export function ControlBar() {
  return (
<div className={"bar"}>
<button className={"main"} id={"start"}>
{"Start"}
</button>
<button id={"pause"}>
{"Pause"}
</button>
<button id={"restart"}>
{"Reset"}
</button>
<button id={"rand"}>
{"Random pair"}
</button>
<select id={"mode"} aria-label={"Mode"}>
<option value="duel">
{"Duel (manual)"}
</option>
<option value="auto">
{"Auto loop"}
</option>
</select>
<select id={"slotA"} aria-label={"Fighter A"}>
<option value="0">
{"Gojo"}
</option>
<option value="1">
{"Levi"}
</option>
<option value="2">
{"Sukuna"}
</option>
<option value="3">
{"Eren"}
</option>
</select>
<span >
{"vs"}
</span>
<select id={"slotB"} aria-label={"Fighter B"}>
<option value="0">
{"Gojo"}
</option>
<option value="1">
{"Levi"}
</option>
<option value="2">
{"Sukuna"}
</option>
<option value="3">
{"Eren"}
</option>
</select>
<button id={"wipe"}>
{"Reset roster & wins"}
</button>
<button id={"toggle"} title={"Editor (E)"}>
{"Editor ☰"}
</button>
</div>
  );
}
