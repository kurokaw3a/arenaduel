export function SoundPane() {
  return (
<section data-pane={"sound"} hidden={true}>
<h2 >
{"Sounds"}
</h2>
<p className={"hint"}>
{" Upload an audio file to replace a built-in sound. Uploads are saved in this browser and loaded next time. "}
</p>
<p className={"hint"} id={"sndMsg"} />
<div id={"sndList"}>
<div className={"srow"}>
<span >
{"Hit sound (all fights)"}
</span>
<button type={"button"} data-play={"hit"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"hit"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Shadow Clones"}
</span>
<button type={"button"} data-play={"clones"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"clones"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Rasengan"}
</span>
<button type={"button"} data-play={"rasengan"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"rasengan"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Domain: Infinite Void"}
</span>
<button type={"button"} data-play={"gojo"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"gojo"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Domain: Malevolent Shrine"}
</span>
<button type={"button"} data-play={"sukuna"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"sukuna"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Divine General Mahoraga"}
</span>
<button type={"button"} data-play={"mahoraga"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"mahoraga"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Titan Shift"}
</span>
<button type={"button"} data-play={"titan"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"titan"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Death Note"}
</span>
<button type={"button"} data-play={"deathnote"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"deathnote"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Hollow Purple"}
</span>
<button type={"button"} data-play={"purple"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"purple"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Death Note: strike"}
</span>
<button type={"button"} data-play={"deathnote_hit"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"deathnote_hit"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Purple: impact"}
</span>
<button type={"button"} data-play={"purple_hit"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"purple_hit"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"ODM gear"}
</span>
<button type={"button"} data-play={"w_odm"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"w_odm"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Pistol shot"}
</span>
<button type={"button"} data-play={"w_pistol"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"w_pistol"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Knife hit"}
</span>
<button type={"button"} data-play={"w_knife"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"w_knife"} hidden={true} />
</label>
</div>
<div className={"srow"}>
<span >
{"Greatsword hit"}
</span>
<button type={"button"} data-play={"w_greatsword"}>
{"Play"}
</button>
<label className={"btn"}>
{"Upload"}
<input type={"file"} accept={"audio/*"} data-up={"w_greatsword"} hidden={true} />
</label>
</div>
</div>
</section>
  );
}
