var xt=(e=>typeof require<"u"?require:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof require<"u"?require:t)[r]}):e)(function(e){if(typeof require<"u")return require.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')});var _a=Object.defineProperty,Pf=Object.getOwnPropertyDescriptor,Df=Object.getOwnPropertyNames,Nf=Object.prototype.hasOwnProperty,Uf=(e=>typeof xt<"u"?xt:typeof Proxy<"u"?new Proxy(e,{get:(t,r)=>(typeof xt<"u"?xt:t)[r]}):e)(function(e){if(typeof xt<"u")return xt.apply(this,arguments);throw Error('Dynamic require of "'+e+'" is not supported')}),D=(e,t)=>()=>(e&&(t=e(e=0)),t),ar=(e,t)=>{for(var r in t)_a(e,r,{get:t[r],enumerable:!0})},Wf=(e,t,r,i)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Df(t))!Nf.call(e,a)&&a!==r&&_a(e,a,{get:()=>t[a],enumerable:!(i=Pf(t,a))||i.enumerable});return e},Br=e=>Wf(_a({},"__esModule",{value:!0}),e),Vt,dt,Dt,ws,va,ba=D(()=>{"use strict";Vt=new Map,dt=[],Dt=(e,t,r)=>{if(t&&typeof t.init=="function"&&typeof t.createInferenceSessionHandler=="function"){let i=Vt.get(e);if(i===void 0)Vt.set(e,{backend:t,priority:r});else{if(i.priority>r)return;if(i.priority===r&&i.backend!==t)throw new Error(`cannot register backend "${e}" using priority ${r}`)}if(r>=0){let a=dt.indexOf(e);a!==-1&&dt.splice(a,1);for(let n=0;n<dt.length;n++)if(Vt.get(dt[n]).priority<=r){dt.splice(n,0,e);return}dt.push(e)}return}throw new TypeError("not a valid backend")},ws=async e=>{let t=Vt.get(e);if(!t)return"backend not found.";if(t.initialized)return t.backend;if(t.aborted)return t.error;{let r=!!t.initPromise;try{return r||(t.initPromise=t.backend.init(e)),await t.initPromise,t.initialized=!0,t.backend}catch(i){return r||(t.error=`${i}`,t.aborted=!0),t.error}finally{delete t.initPromise}}},va=async e=>{let t=e.executionProviders||[],r=t.map(d=>typeof d=="string"?d:d.name),i=r.length===0?dt:r,a,n=[],s=new Set;for(let d of i){let p=await ws(d);typeof p=="string"?n.push({name:d,err:p}):(a||(a=p),a===p&&s.add(d))}if(!a)throw new Error(`no available backend found. ERR: ${n.map(d=>`[${d.name}] ${d.err}`).join(", ")}`);for(let{name:d,err:p}of n)r.includes(d)&&console.warn(`removing requested execution provider "${d}" from session options because it is not available: ${p}`);let l=t.filter(d=>s.has(typeof d=="string"?d:d.name));return[a,new Proxy(e,{get:(d,p)=>p==="executionProviders"?l:Reflect.get(d,p)})]}}),qf=D(()=>{"use strict";ba()}),Wl,Lf=D(()=>{"use strict";Wl="1.20.1"}),gi,We,ql=D(()=>{"use strict";Lf(),gi="warning",We={wasm:{},webgl:{},webgpu:{},versions:{common:Wl},set logLevel(e){if(e!==void 0){if(typeof e!="string"||["verbose","info","warning","error","fatal"].indexOf(e)===-1)throw new Error(`Unsupported logging level: ${e}`);gi=e}},get logLevel(){return gi}},Object.defineProperty(We,"logLevel",{enumerable:!0})}),ge,Vf=D(()=>{"use strict";ql(),ge=We}),Ll,Vl,jf=D(()=>{"use strict";Ll=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas"):new OffscreenCanvas(1,1);r.width=e.dims[3],r.height=e.dims[2];let i=r.getContext("2d");if(i!=null){let a,n;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],n=e.dims[3]):(a=e.dims[3],n=e.dims[2]);let s=t?.format!==void 0?t.format:"RGB",l=t?.norm,d,p;l===void 0||l.mean===void 0?d=[255,255,255,255]:typeof l.mean=="number"?d=[l.mean,l.mean,l.mean,l.mean]:(d=[l.mean[0],l.mean[1],l.mean[2],0],l.mean[3]!==void 0&&(d[3]=l.mean[3])),l===void 0||l.bias===void 0?p=[0,0,0,0]:typeof l.bias=="number"?p=[l.bias,l.bias,l.bias,l.bias]:(p=[l.bias[0],l.bias[1],l.bias[2],0],l.bias[3]!==void 0&&(p[3]=l.bias[3]));let h=n*a,u=0,m=h,$=h*2,g=-1;s==="RGBA"?(u=0,m=h,$=h*2,g=h*3):s==="RGB"?(u=0,m=h,$=h*2):s==="RBG"&&(u=0,$=h,m=h*2);for(let y=0;y<n;y++)for(let x=0;x<a;x++){let b=(e.data[u++]-p[0])*d[0],_=(e.data[m++]-p[1])*d[1],S=(e.data[$++]-p[2])*d[2],E=g===-1?255:(e.data[g++]-p[3])*d[3];i.fillStyle="rgba("+b+","+_+","+S+","+E+")",i.fillRect(x,y,1,1)}if("toDataURL"in r)return r.toDataURL();throw new Error("toDataURL is not supported")}else throw new Error("Can not access image data")},Vl=(e,t)=>{let r=typeof document<"u"?document.createElement("canvas").getContext("2d"):new OffscreenCanvas(1,1).getContext("2d"),i;if(r!=null){let a,n,s;t?.tensorLayout!==void 0&&t.tensorLayout==="NHWC"?(a=e.dims[2],n=e.dims[1],s=e.dims[3]):(a=e.dims[3],n=e.dims[2],s=e.dims[1]);let l=t!==void 0&&t.format!==void 0?t.format:"RGB",d=t?.norm,p,h;d===void 0||d.mean===void 0?p=[255,255,255,255]:typeof d.mean=="number"?p=[d.mean,d.mean,d.mean,d.mean]:(p=[d.mean[0],d.mean[1],d.mean[2],255],d.mean[3]!==void 0&&(p[3]=d.mean[3])),d===void 0||d.bias===void 0?h=[0,0,0,0]:typeof d.bias=="number"?h=[d.bias,d.bias,d.bias,d.bias]:(h=[d.bias[0],d.bias[1],d.bias[2],0],d.bias[3]!==void 0&&(h[3]=d.bias[3]));let u=n*a;if(t!==void 0&&(t.format!==void 0&&s===4&&t.format!=="RGBA"||s===3&&t.format!=="RGB"&&t.format!=="BGR"))throw new Error("Tensor format doesn't match input tensor dims");let m=4,$=0,g=1,y=2,x=3,b=0,_=u,S=u*2,E=-1;l==="RGBA"?(b=0,_=u,S=u*2,E=u*3):l==="RGB"?(b=0,_=u,S=u*2):l==="RBG"&&(b=0,S=u,_=u*2),i=r.createImageData(a,n);for(let T=0;T<n*a;$+=m,g+=m,y+=m,x+=m,T++)i.data[$]=(e.data[b++]-h[0])*p[0],i.data[g]=(e.data[_++]-h[1])*p[1],i.data[y]=(e.data[S++]-h[2])*p[2],i.data[x]=E===-1?255:(e.data[E++]-h[3])*p[3]}else throw new Error("Can not access image data");return i}}),_r,jl,Fl,Gl,Hl,Kl,Ff=D(()=>{"use strict";xa(),_r=(e,t)=>{if(e===void 0)throw new Error("Image buffer must be defined");if(t.height===void 0||t.width===void 0)throw new Error("Image height and width must be defined");if(t.tensorLayout==="NHWC")throw new Error("NHWC Tensor layout is not supported yet");let{height:r,width:i}=t,a=t.norm??{mean:255,bias:0},n,s;typeof a.mean=="number"?n=[a.mean,a.mean,a.mean,a.mean]:n=[a.mean[0],a.mean[1],a.mean[2],a.mean[3]??255],typeof a.bias=="number"?s=[a.bias,a.bias,a.bias,a.bias]:s=[a.bias[0],a.bias[1],a.bias[2],a.bias[3]??0];let l=t.format!==void 0?t.format:"RGBA",d=t.tensorFormat!==void 0&&t.tensorFormat!==void 0?t.tensorFormat:"RGB",p=r*i,h=d==="RGBA"?new Float32Array(p*4):new Float32Array(p*3),u=4,m=0,$=1,g=2,y=3,x=0,b=p,_=p*2,S=-1;l==="RGB"&&(u=3,m=0,$=1,g=2,y=-1),d==="RGBA"?S=p*3:d==="RBG"?(x=0,_=p,b=p*2):d==="BGR"&&(_=0,b=p,x=p*2);for(let E=0;E<p;E++,m+=u,g+=u,$+=u,y+=u)h[x++]=(e[m]+s[0])/n[0],h[b++]=(e[$]+s[1])/n[1],h[_++]=(e[g]+s[2])/n[2],S!==-1&&y!==-1&&(h[S++]=(e[y]+s[3])/n[3]);return d==="RGBA"?new Be("float32",h,[1,4,r,i]):new Be("float32",h,[1,3,r,i])},jl=async(e,t)=>{let r=typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement,i=typeof ImageData<"u"&&e instanceof ImageData,a=typeof ImageBitmap<"u"&&e instanceof ImageBitmap,n=typeof e=="string",s,l=t??{},d=()=>{if(typeof document<"u")return document.createElement("canvas");if(typeof OffscreenCanvas<"u")return new OffscreenCanvas(1,1);throw new Error("Canvas is not supported")},p=h=>typeof HTMLCanvasElement<"u"&&h instanceof HTMLCanvasElement||h instanceof OffscreenCanvas?h.getContext("2d"):null;if(r){let h=d();h.width=e.width,h.height=e.height;let u=p(h);if(u!=null){let m=e.height,$=e.width;if(t!==void 0&&t.resizedHeight!==void 0&&t.resizedWidth!==void 0&&(m=t.resizedHeight,$=t.resizedWidth),t!==void 0){if(l=t,t.tensorFormat!==void 0)throw new Error("Image input config format must be RGBA for HTMLImageElement");l.tensorFormat="RGBA",l.height=m,l.width=$}else l.tensorFormat="RGBA",l.height=m,l.width=$;u.drawImage(e,0,0),s=u.getImageData(0,0,$,m).data}else throw new Error("Can not access image data")}else if(i){let h,u;if(t!==void 0&&t.resizedWidth!==void 0&&t.resizedHeight!==void 0?(h=t.resizedHeight,u=t.resizedWidth):(h=e.height,u=e.width),t!==void 0&&(l=t),l.format="RGBA",l.height=h,l.width=u,t!==void 0){let m=d();m.width=u,m.height=h;let $=p(m);if($!=null)$.putImageData(e,0,0),s=$.getImageData(0,0,u,h).data;else throw new Error("Can not access image data")}else s=e.data}else if(a){if(t===void 0)throw new Error("Please provide image config with format for Imagebitmap");let h=d();h.width=e.width,h.height=e.height;let u=p(h);if(u!=null){let m=e.height,$=e.width;return u.drawImage(e,0,0,$,m),s=u.getImageData(0,0,$,m).data,l.height=m,l.width=$,_r(s,l)}else throw new Error("Can not access image data")}else{if(n)return new Promise((h,u)=>{let m=d(),$=p(m);if(!e||!$)return u();let g=new Image;g.crossOrigin="Anonymous",g.src=e,g.onload=()=>{m.width=g.width,m.height=g.height,$.drawImage(g,0,0,m.width,m.height);let y=$.getImageData(0,0,m.width,m.height);l.height=m.height,l.width=m.width,h(_r(y.data,l))}});throw new Error("Input data provided is not supported - aborted tensor creation")}if(s!==void 0)return _r(s,l);throw new Error("Input data provided is not supported - aborted tensor creation")},Fl=(e,t)=>{let{width:r,height:i,download:a,dispose:n}=t,s=[1,i,r,4];return new Be({location:"texture",type:"float32",texture:e,dims:s,download:a,dispose:n})},Gl=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:n}=t;return new Be({location:"gpu-buffer",type:r??"float32",gpuBuffer:e,dims:i,download:a,dispose:n})},Hl=(e,t)=>{let{dataType:r,dims:i,download:a,dispose:n}=t;return new Be({location:"ml-tensor",type:r??"float32",mlTensor:e,dims:i,download:a,dispose:n})},Kl=(e,t,r)=>new Be({location:"cpu-pinned",type:e,data:t,dims:r??[t.length]})}),Et,Qt,yi,Yl,Gf=D(()=>{"use strict";Et=new Map([["float32",Float32Array],["uint8",Uint8Array],["int8",Int8Array],["uint16",Uint16Array],["int16",Int16Array],["int32",Int32Array],["bool",Uint8Array],["float64",Float64Array],["uint32",Uint32Array],["int4",Uint8Array],["uint4",Uint8Array]]),Qt=new Map([[Float32Array,"float32"],[Uint8Array,"uint8"],[Int8Array,"int8"],[Uint16Array,"uint16"],[Int16Array,"int16"],[Int32Array,"int32"],[Float64Array,"float64"],[Uint32Array,"uint32"]]),yi=!1,Yl=()=>{if(!yi){yi=!0;let e=typeof BigInt64Array<"u"&&BigInt64Array.from,t=typeof BigUint64Array<"u"&&BigUint64Array.from,r=typeof Float16Array<"u"&&Float16Array.from;e&&(Et.set("int64",BigInt64Array),Qt.set(BigInt64Array,"int64")),t&&(Et.set("uint64",BigUint64Array),Qt.set(BigUint64Array,"uint64")),r?(Et.set("float16",Float16Array),Qt.set(Float16Array,"float16")):Et.set("float16",Uint16Array)}}}),Zl,Ql,Hf=D(()=>{"use strict";xa(),Zl=e=>{let t=1;for(let r=0;r<e.length;r++){let i=e[r];if(typeof i!="number"||!Number.isSafeInteger(i))throw new TypeError(`dims[${r}] must be an integer, got: ${i}`);if(i<0)throw new RangeError(`dims[${r}] must be a non-negative integer, got: ${i}`);t*=i}return t},Ql=(e,t)=>{switch(e.location){case"cpu":return new Be(e.type,e.data,t);case"cpu-pinned":return new Be({location:"cpu-pinned",data:e.data,type:e.type,dims:t});case"texture":return new Be({location:"texture",texture:e.texture,type:e.type,dims:t});case"gpu-buffer":return new Be({location:"gpu-buffer",gpuBuffer:e.gpuBuffer,type:e.type,dims:t});case"ml-tensor":return new Be({location:"ml-tensor",mlTensor:e.mlTensor,type:e.type,dims:t});default:throw new Error(`tensorReshape: tensor location ${e.location} is not supported`)}}}),Be,xa=D(()=>{"use strict";jf(),Ff(),Gf(),Hf(),Be=class{constructor(e,t,r){Yl();let i,a;if(typeof e=="object"&&"location"in e)switch(this.dataLocation=e.location,i=e.type,a=e.dims,e.location){case"cpu-pinned":{let s=Et.get(i);if(!s)throw new TypeError(`unsupported type "${i}" to create tensor from pinned buffer`);if(!(e.data instanceof s))throw new TypeError(`buffer should be of type ${s.name}`);this.cpuData=e.data;break}case"texture":{if(i!=="float32")throw new TypeError(`unsupported type "${i}" to create tensor from texture`);this.gpuTextureData=e.texture,this.downloader=e.download,this.disposer=e.dispose;break}case"gpu-buffer":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint8"&&i!=="bool"&&i!=="uint4"&&i!=="int4")throw new TypeError(`unsupported type "${i}" to create tensor from gpu buffer`);this.gpuBufferData=e.gpuBuffer,this.downloader=e.download,this.disposer=e.dispose;break}case"ml-tensor":{if(i!=="float32"&&i!=="float16"&&i!=="int32"&&i!=="int64"&&i!=="uint32"&&i!=="uint64"&&i!=="int8"&&i!=="uint8"&&i!=="bool")throw new TypeError(`unsupported type "${i}" to create tensor from MLTensor`);this.mlTensorData=e.mlTensor,this.downloader=e.download,this.disposer=e.dispose;break}default:throw new Error(`Tensor constructor: unsupported location '${this.dataLocation}'`)}else{let s,l;if(typeof e=="string")if(i=e,l=r,e==="string"){if(!Array.isArray(t))throw new TypeError("A string tensor's data must be a string array.");s=t}else{let d=Et.get(e);if(d===void 0)throw new TypeError(`Unsupported tensor type: ${e}.`);if(Array.isArray(t)){if(e==="float16"&&d===Uint16Array||e==="uint4"||e==="int4")throw new TypeError(`Creating a ${e} tensor from number array is not supported. Please use ${d.name} as data.`);e==="uint64"||e==="int64"?s=d.from(t,BigInt):s=d.from(t)}else if(t instanceof d)s=t;else if(t instanceof Uint8ClampedArray)if(e==="uint8")s=Uint8Array.from(t);else throw new TypeError("A Uint8ClampedArray tensor's data must be type of uint8");else throw new TypeError(`A ${i} tensor's data must be type of ${d}`)}else if(l=t,Array.isArray(e)){if(e.length===0)throw new TypeError("Tensor type cannot be inferred from an empty array.");let d=typeof e[0];if(d==="string")i="string",s=e;else if(d==="boolean")i="bool",s=Uint8Array.from(e);else throw new TypeError(`Invalid element type of data array: ${d}.`)}else if(e instanceof Uint8ClampedArray)i="uint8",s=Uint8Array.from(e);else{let d=Qt.get(e.constructor);if(d===void 0)throw new TypeError(`Unsupported type for tensor data: ${e.constructor}.`);i=d,s=e}if(l===void 0)l=[s.length];else if(!Array.isArray(l))throw new TypeError("A tensor's dims must be a number array");a=l,this.cpuData=s,this.dataLocation="cpu"}let n=Zl(a);if(this.cpuData&&n!==this.cpuData.length&&!((i==="uint4"||i==="int4")&&Math.ceil(n/2)===this.cpuData.length))throw new Error(`Tensor's size(${n}) does not match data length(${this.cpuData.length}).`);this.type=i,this.dims=a,this.size=n}static async fromImage(e,t){return jl(e,t)}static fromTexture(e,t){return Fl(e,t)}static fromGpuBuffer(e,t){return Gl(e,t)}static fromMLTensor(e,t){return Hl(e,t)}static fromPinnedBuffer(e,t,r){return Kl(e,t,r)}toDataURL(e){return Ll(this,e)}toImageData(e){return Vl(this,e)}get data(){if(this.ensureValid(),!this.cpuData)throw new Error("The data is not on CPU. Use `getData()` to download GPU data to CPU, or use `texture` or `gpuBuffer` property to access the GPU data directly.");return this.cpuData}get location(){return this.dataLocation}get texture(){if(this.ensureValid(),!this.gpuTextureData)throw new Error("The data is not stored as a WebGL texture.");return this.gpuTextureData}get gpuBuffer(){if(this.ensureValid(),!this.gpuBufferData)throw new Error("The data is not stored as a WebGPU buffer.");return this.gpuBufferData}get mlTensor(){if(this.ensureValid(),!this.mlTensorData)throw new Error("The data is not stored as a WebNN MLTensor.");return this.mlTensorData}async getData(e){switch(this.ensureValid(),this.dataLocation){case"cpu":case"cpu-pinned":return this.data;case"texture":case"gpu-buffer":case"ml-tensor":{if(!this.downloader)throw new Error("The current tensor is not created with a specified data downloader.");if(this.isDownloading)throw new Error("The current tensor is being downloaded.");try{this.isDownloading=!0;let t=await this.downloader();return this.downloader=void 0,this.dataLocation="cpu",this.cpuData=t,e&&this.disposer&&(this.disposer(),this.disposer=void 0),t}finally{this.isDownloading=!1}}default:throw new Error(`cannot get data from location: ${this.dataLocation}`)}}dispose(){if(this.isDownloading)throw new Error("The current tensor is being downloaded.");this.disposer&&(this.disposer(),this.disposer=void 0),this.cpuData=void 0,this.gpuTextureData=void 0,this.gpuBufferData=void 0,this.mlTensorData=void 0,this.downloader=void 0,this.isDownloading=void 0,this.dataLocation="none"}ensureValid(){if(this.dataLocation==="none")throw new Error("The tensor is disposed.")}reshape(e){if(this.ensureValid(),this.downloader||this.disposer)throw new Error("Cannot reshape a tensor that owns GPU resource.");return Ql(this,e)}}}),ke,Sa=D(()=>{"use strict";xa(),ke=Be}),Mr,wi,tt,Ge,Xl=D(()=>{"use strict";ql(),Mr=(e,t)=>{(typeof We.trace>"u"?!We.wasm.trace:!We.trace)||console.timeStamp(`${e}::ORT::${t}`)},wi=(e,t)=>{let r=new Error().stack?.split(/\r\n|\r|\n/g)||[],i=!1;for(let a=0;a<r.length;a++){if(i&&!r[a].includes("TRACE_FUNC")){let n=`FUNC_${e}::${r[a].trim().split(" ")[1]}`;t&&(n+=`::${t}`),Mr("CPU",n);return}r[a].includes("TRACE_FUNC")&&(i=!0)}},tt=e=>{(typeof We.trace>"u"?!We.wasm.trace:!We.trace)||wi("BEGIN",e)},Ge=e=>{(typeof We.trace>"u"?!We.wasm.trace:!We.trace)||wi("END",e)}}),Jl,Kf=D(()=>{"use strict";ba(),Sa(),Xl(),Jl=class ed{constructor(t){this.handler=t}async run(t,r,i){tt();let a={},n={};if(typeof t!="object"||t===null||t instanceof ke||Array.isArray(t))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let s=!0;if(typeof r=="object"){if(r===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(r instanceof ke)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(r)){if(r.length===0)throw new TypeError("'fetches' cannot be an empty array.");s=!1;for(let p of r){if(typeof p!="string")throw new TypeError("'fetches' must be a string array or an object.");if(this.outputNames.indexOf(p)===-1)throw new RangeError(`'fetches' contains invalid output name: ${p}.`);a[p]=null}if(typeof i=="object"&&i!==null)n=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else{let p=!1,h=Object.getOwnPropertyNames(r);for(let u of this.outputNames)if(h.indexOf(u)!==-1){let m=r[u];(m===null||m instanceof ke)&&(p=!0,s=!1,a[u]=m)}if(p){if(typeof i=="object"&&i!==null)n=i;else if(typeof i<"u")throw new TypeError("'options' must be an object.")}else n=r}}else if(typeof r<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let p of this.inputNames)if(typeof t[p]>"u")throw new Error(`input '${p}' is missing in 'feeds'.`);if(s)for(let p of this.outputNames)a[p]=null;let l=await this.handler.run(t,a,n),d={};for(let p in l)if(Object.hasOwnProperty.call(l,p)){let h=l[p];h instanceof ke?d[p]=h:d[p]=new ke(h.type,h.data,h.dims)}return Ge(),d}async release(){return this.handler.dispose()}static async create(t,r,i,a){tt();let n,s={};if(typeof t=="string"){if(n=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof Uint8Array){if(n=t,typeof r=="object"&&r!==null)s=r;else if(typeof r<"u")throw new TypeError("'options' must be an object.")}else if(t instanceof ArrayBuffer||typeof SharedArrayBuffer<"u"&&t instanceof SharedArrayBuffer){let h=t,u=0,m=t.byteLength;if(typeof r=="object"&&r!==null)s=r;else if(typeof r=="number"){if(u=r,!Number.isSafeInteger(u))throw new RangeError("'byteOffset' must be an integer.");if(u<0||u>=h.byteLength)throw new RangeError(`'byteOffset' is out of range [0, ${h.byteLength}).`);if(m=t.byteLength-u,typeof i=="number"){if(m=i,!Number.isSafeInteger(m))throw new RangeError("'byteLength' must be an integer.");if(m<=0||u+m>h.byteLength)throw new RangeError(`'byteLength' is out of range (0, ${h.byteLength-u}].`);if(typeof a=="object"&&a!==null)s=a;else if(typeof a<"u")throw new TypeError("'options' must be an object.")}else if(typeof i<"u")throw new TypeError("'byteLength' must be a number.")}else if(typeof r<"u")throw new TypeError("'options' must be an object.");n=new Uint8Array(h,u,m)}else throw new TypeError("Unexpected argument[0]: must be 'path' or 'buffer'.");let[l,d]=await va(s),p=await l.createInferenceSessionHandler(n,d);return Ge(),new ed(p)}startProfiling(){this.handler.startProfiling()}endProfiling(){this.handler.endProfiling()}get inputNames(){return this.handler.inputNames}get outputNames(){return this.handler.outputNames}}}),nr,Yf=D(()=>{"use strict";Kf(),nr=Jl}),Zf=D(()=>{"use strict"}),Qf=D(()=>{"use strict"}),Xf=D(()=>{"use strict"}),Jf=D(()=>{"use strict"}),$s,td,em=D(()=>{"use strict";ba(),Sa(),$s="Training backend could not be resolved. Make sure you're using the correct configuration & WebAssembly files.",td=class rd{constructor(t,r,i){this.handler=t,this.hasOptimizerModel=r,this.hasEvalModel=i}get trainingInputNames(){return this.handler.inputNames}get trainingOutputNames(){return this.handler.outputNames}get evalInputNames(){if(this.hasEvalModel)return this.handler.evalInputNames;throw new Error("This training session has no evalModel loaded.")}get evalOutputNames(){if(this.hasEvalModel)return this.handler.evalOutputNames;throw new Error("This training session has no evalModel loaded.")}static async create(t,r){let i=t.evalModel||"",a=t.optimizerModel||"",n=r||{},[s,l]=await va(n);if(s.createTrainingSessionHandler){let d=await s.createTrainingSessionHandler(t.checkpointState,t.trainModel,i,a,l);return new rd(d,!!t.optimizerModel,!!t.evalModel)}else throw new Error($s)}typeNarrowingForRunStep(t,r,i,a,n){let s={},l={};if(typeof i!="object"||i===null||i instanceof ke||Array.isArray(i))throw new TypeError("'feeds' must be an object that use input names as keys and OnnxValue as corresponding values.");let d=!0;if(typeof a=="object"){if(a===null)throw new TypeError("Unexpected argument[1]: cannot be null.");if(a instanceof ke)throw new TypeError("'fetches' cannot be a Tensor");if(Array.isArray(a)){if(a.length===0)throw new TypeError("'fetches' cannot be an empty array.");d=!1;for(let p of a){if(typeof p!="string")throw new TypeError("'fetches' must be a string array or an object.");if(r.indexOf(p)===-1)throw new RangeError(`'fetches' contains invalid output name: ${p}.`);s[p]=null}if(typeof n=="object"&&n!==null)l=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else{let p=!1,h=Object.getOwnPropertyNames(a);for(let u of r)if(h.indexOf(u)!==-1){let m=a[u];(m===null||m instanceof ke)&&(p=!0,d=!1,s[u]=m)}if(p){if(typeof n=="object"&&n!==null)l=n;else if(typeof n<"u")throw new TypeError("'options' must be an object.")}else l=a}}else if(typeof a<"u")throw new TypeError("Unexpected argument[1]: must be 'fetches' or 'options'.");for(let p of t)if(typeof i[p]>"u")throw new Error(`input '${p}' is missing in 'feeds'.`);if(d)for(let p of r)s[p]=null;return[s,l]}convertHandlerReturnTypeToMapOfTensors(t){let r={};for(let i in t)if(Object.hasOwnProperty.call(t,i)){let a=t[i];a instanceof ke?r[i]=a:r[i]=new ke(a.type,a.data,a.dims)}return r}async lazyResetGrad(){await this.handler.lazyResetGrad()}async runTrainStep(t,r,i){let[a,n]=this.typeNarrowingForRunStep(this.trainingInputNames,this.trainingOutputNames,t,r,i),s=await this.handler.runTrainStep(t,a,n);return this.convertHandlerReturnTypeToMapOfTensors(s)}async runOptimizerStep(t){if(this.hasOptimizerModel)await this.handler.runOptimizerStep(t||{});else throw new Error("This TrainingSession has no OptimizerModel loaded.")}async runEvalStep(t,r,i){if(this.hasEvalModel){let[a,n]=this.typeNarrowingForRunStep(this.evalInputNames,this.evalOutputNames,t,r,i),s=await this.handler.runEvalStep(t,a,n);return this.convertHandlerReturnTypeToMapOfTensors(s)}else throw new Error("This TrainingSession has no EvalModel loaded.")}async getParametersSize(t=!0){return this.handler.getParametersSize(t)}async loadParametersBuffer(t,r=!0){let i=await this.getParametersSize(r);if(t.length!==4*i)throw new Error("Size of the buffer passed into loadParametersBuffer must match the number of parameters in the model. Please use getParametersSize method to check.");return this.handler.loadParametersBuffer(t,r)}async getContiguousParameters(t=!0){return this.handler.getContiguousParameters(t)}async release(){return this.handler.dispose()}}}),id,tm=D(()=>{"use strict";em(),id=td}),rm={};ar(rm,{InferenceSession:()=>nr,TRACE:()=>Mr,TRACE_FUNC_BEGIN:()=>tt,TRACE_FUNC_END:()=>Ge,Tensor:()=>ke,TrainingSession:()=>id,env:()=>ge,registerBackend:()=>Dt});var He=D(()=>{"use strict";qf(),Vf(),Yf(),Sa(),Zf(),Qf(),Xl(),Xf(),Jf(),tm()}),ka=D(()=>{"use strict"}),ad={};ar(ad,{default:()=>nd});var $i,_i,nd,im=D(()=>{"use strict";th(),Ct(),Vr(),$i="ort-wasm-proxy-worker",_i=globalThis.self?.name===$i,_i&&(self.onmessage=e=>{let{type:t,in:r}=e.data;try{switch(t){case"init-wasm":Ea(r.wasm).then(()=>{Va(r).then(()=>{postMessage({type:t})},i=>{postMessage({type:t,err:i})})},i=>{postMessage({type:t,err:i})});break;case"init-ep":{let{epName:i,env:a}=r;ja(a,i).then(()=>{postMessage({type:t})},n=>{postMessage({type:t,err:n})});break}case"copy-from":{let{buffer:i}=r,a=Lr(i);postMessage({type:t,out:a});break}case"create":{let{model:i,options:a}=r;Fa(i,a).then(n=>{postMessage({type:t,out:n})},n=>{postMessage({type:t,err:n})});break}case"release":Ga(r),postMessage({type:t});break;case"run":{let{sessionId:i,inputIndices:a,inputs:n,outputIndices:s,options:l}=r;Ha(i,a,n,s,new Array(s.length).fill(null),l).then(d=>{d.some(p=>p[3]!=="cpu")?postMessage({type:t,err:"Proxy does not support non-cpu tensor location."}):postMessage({type:t,out:d},Ya([...n,...d]))},d=>{postMessage({type:t,err:d})});break}case"end-profiling":Ka(r),postMessage({type:t});break;default:}}catch(i){postMessage({type:t,err:i})}}),nd=_i?null:e=>new Worker(e??Pt,{type:"module",name:$i})}),sd={};ar(sd,{default:()=>od});var vi,bi,od,am=D(()=>{"use strict";bi=(vi=import.meta.url,async function(e={}){function t(){return V.buffer!=j.buffer&&me(),j}function r(){return V.buffer!=j.buffer&&me(),ie}function i(){return V.buffer!=j.buffer&&me(),R}function a(){return V.buffer!=j.buffer&&me(),N}function n(){return V.buffer!=j.buffer&&me(),ee}function s(){return V.buffer!=j.buffer&&me(),fe}function l(){return V.buffer!=j.buffer&&me(),be}function d(){return V.buffer!=j.buffer&&me(),Ye}var p,h,u=Object.assign({},e),m=new Promise((o,c)=>{p=o,h=c}),$=typeof window=="object",g=typeof importScripts=="function",y=g&&self.name=="em-pthread";u.mountExternalData=(o,c)=>{o.startsWith("./")&&(o=o.substring(2)),(u.Fb||(u.Fb=new Map)).set(o,c)},u.unmountExternalData=()=>{delete u.Fb};var x=globalThis.SharedArrayBuffer??new WebAssembly.Memory({initial:0,maximum:0,shared:!0}).buffer.constructor;let b=()=>{let o=(f,w,v)=>(...k)=>{let O=Je,M=w?.();k=f(...k);let U=w?.();return M!==U&&(f=U,v(M),w=v=null),Je!=O?new Promise((q,Y)=>{ui={resolve:q,reject:Y}}):k},c=f=>async(...w)=>{try{if(u.Eb)throw Error("Session already started");let v=u.Eb={fc:w[0],errors:[]},k=await f(...w);if(u.Eb!==v)throw Error("Session mismatch");u.Gb?.flush();let O=v.errors;if(0<O.length){let M=await Promise.all(O);if(M=M.filter(U=>U),0<M.length)throw Error(M.join(`
`))}return k}finally{u.Eb=null}};u._OrtCreateSession=o(u._OrtCreateSession,()=>u._OrtCreateSession,f=>u._OrtCreateSession=f),u._OrtRun=c(o(u._OrtRun,()=>u._OrtRun,f=>u._OrtRun=f)),u._OrtRunWithBinding=c(o(u._OrtRunWithBinding,()=>u._OrtRunWithBinding,f=>u._OrtRunWithBinding=f)),u._OrtBindInput=o(u._OrtBindInput,()=>u._OrtBindInput,f=>u._OrtBindInput=f),b=void 0};u.jsepInit=(o,c)=>{if(b?.(),o==="webgpu"){[u.Gb,u.Ub,u.Yb,u.Nb,u.Xb,u.jb,u.Zb,u.bc,u.Vb,u.Wb,u.$b]=c;let f=u.Gb;u.jsepRegisterBuffer=(w,v,k,O)=>f.registerBuffer(w,v,k,O),u.jsepGetBuffer=w=>f.getBuffer(w),u.jsepCreateDownloader=(w,v,k)=>f.createDownloader(w,v,k),u.jsepOnReleaseSession=w=>{f.onReleaseSession(w)},u.jsepOnRunStart=w=>f.onRunStart(w),u.cc=(w,v)=>{f.upload(w,v)}}else if(o==="webnn"){[u.Gb,u.ac,u.Ob,u.jsepEnsureTensor,u.dc,u.jsepDownloadTensor]=c,u.jsepReleaseTensorId=u.Ob;let f=u.Gb;u.jsepOnRunStart=w=>f.onRunStart(w),u.jsepRegisterMLContext=(w,v)=>{f.registerMLContext(w,v)},u.jsepOnReleaseSession=w=>{f.onReleaseSession(w)},u.jsepCreateMLTensorDownloader=(w,v)=>f.createMLTensorDownloader(w,v),u.jsepRegisterMLTensor=(w,v,k)=>f.registerMLTensor(w,v,k)}};var _,S,E=Object.assign({},u),T="./this.program",I=(o,c)=>{throw c},C="";($||g)&&(g?C=self.location.href:typeof document<"u"&&document.currentScript&&(C=document.currentScript.src),vi&&(C=vi),C=C.startsWith("blob:")?"":C.substr(0,C.replace(/[?#].*/,"").lastIndexOf("/")+1),g&&(S=o=>{var c=new XMLHttpRequest;return c.open("GET",o,!1),c.responseType="arraybuffer",c.send(null),new Uint8Array(c.response)}),_=(o,c,f)=>{var w=new XMLHttpRequest;w.open("GET",o,!0),w.responseType="arraybuffer",w.onload=()=>{w.status==200||w.status==0&&w.response?c(w.response):f()},w.onerror=f,w.send(null)});var P,L=console.log.bind(console),W=console.error.bind(console),X=L,Z=W;if(Object.assign(u,E),E=null,y){let o=function(c){try{var f=c.data,w=f.cmd;if(w==="load"){let v=[];self.onmessage=k=>v.push(k),self.startWorker=()=>{postMessage({cmd:"loaded"});for(let k of v)o(k);self.onmessage=o};for(let k of f.handlers)u[k]&&!u[k].proxy||(u[k]=(...O)=>{postMessage({Mb:"callHandler",oc:k,args:O})},k=="print"&&(X=u[k]),k=="printErr"&&(Z=u[k]));V=f.wasmMemory,me(),se(f.wasmModule)}else if(w==="run"){ci(f.pthread_ptr,0,0,1,0,0),ni(f.pthread_ptr),$h(),ln(),ue||(ss(),ue=!0);try{_h(f.start_routine,f.arg)}catch(v){if(v!="unwind")throw v}}else w==="cancel"?Bt()&&wr(-1):f.target!=="setimmediate"&&(w==="checkMailbox"?ue&&lr():w&&(Z(`worker: received unknown command ${w}`),Z(f)))}catch(v){throw os(),v}};var J=o,se,ue=!1;Z=function(...c){c=c.join(" "),console.error(c)},self.alert=function(...c){postMessage({Mb:"alert",text:c.join(" "),qc:Bt()})},u.instantiateWasm=(c,f)=>new Promise(w=>{se=v=>{v=new WebAssembly.Instance(v,an()),f(v),w()}}),self.onunhandledrejection=c=>{throw c.reason||c},self.onmessage=o}u.wasmBinary&&(P=u.wasmBinary);var V,de,oe,j,ie,R,N,ee,fe,be,Ee,Re,Ye,Pe=!1;function me(){var o=V.buffer;u.HEAP8=j=new Int8Array(o),u.HEAP16=R=new Int16Array(o),u.HEAPU8=ie=new Uint8Array(o),u.HEAPU16=N=new Uint16Array(o),u.HEAP32=ee=new Int32Array(o),u.HEAPU32=fe=new Uint32Array(o),u.HEAPF32=be=new Float32Array(o),u.HEAPF64=Ye=new Float64Array(o),u.HEAP64=Ee=new BigInt64Array(o),u.HEAPU64=Re=new BigUint64Array(o)}if(!y){if(!((V=new WebAssembly.Memory({initial:256,maximum:65536,shared:!0})).buffer instanceof x))throw Z("requested a shared WebAssembly.Memory but the returned buffer is not a SharedArrayBuffer, indicating that while the browser has SharedArrayBuffer it does not have WebAssembly threads support - you may need to set a flag"),Error("bad memory");me()}var Te=[],Ze=[],or=[],$t=0,Gr=null,Lt=null;function Xa(){if(--$t==0&&(Gr!==null&&(clearInterval(Gr),Gr=null),Lt)){var o=Lt;Lt=null,o()}}function zt(o){throw Z(o="Aborted("+o+")"),Pe=!0,oe=1,o=new WebAssembly.RuntimeError(o+". Build with -sASSERTIONS for more info."),h(o),o}var Hr,Ja=o=>o.startsWith("data:application/octet-stream;base64,"),en=o=>o.startsWith("file://");function tn(o){if(o==Hr&&P)return new Uint8Array(P);if(S)return S(o);throw"both async and sync fetching of the wasm failed"}function rn(o,c,f){return function(w){if(!P&&($||g)){if(typeof fetch=="function"&&!en(w))return fetch(w,{credentials:"same-origin"}).then(v=>{if(!v.ok)throw`failed to load wasm binary file at '${w}'`;return v.arrayBuffer()}).catch(()=>tn(w));if(_)return new Promise((v,k)=>{_(w,O=>v(new Uint8Array(O)),k)})}return Promise.resolve().then(()=>tn(w))}(o).then(w=>WebAssembly.instantiate(w,c)).then(f,w=>{Z(`failed to asynchronously prepare wasm: ${w}`),zt(w)})}function an(){return{a:{O:wh,Aa:yh,b:bh,aa:hn,B:gn,qa:yn,Y:$n,_:_n,ra:vn,oa:bn,ha:xn,na:Sn,L:kn,Z:En,W:Tn,pa:Cn,X:In,wa:xh,F:kh,Q:Eh,P:Ch,E:zh,u:Ah,q:Oh,G:Rh,A:Wh,R:qh,ua:Lh,ka:Vh,U:jh,ba:Fh,H:Gh,ja:ni,ta:Hh,t:Kh,x:Qh,o:Xh,l:ef,c:ii,n:tf,j:nf,w:sf,p:of,g:uf,s:lf,m:df,e:pf,k:cf,i:hf,h:ff,d:mf,ea:gf,fa:yf,ga:wf,ca:Vn,da:jn,T:$f,f:_f,D:vf,I:bf,M:xf,y:Sf,sa:kf,V:Ef,v:Gn,z:Tf,N:Cf,S:If,za:zf,ya:Af,la:Yn,ma:Zn,$:Xr,C:Qn,K:Xn,ia:Jn,J:es,a:V,xa:Qr,va:is,r:Bf}}}var Kr={868340:(o,c,f,w,v)=>{if(u===void 0||!u.Fb)return 1;if((o=Ce(o>>>0)).startsWith("./")&&(o=o.substring(2)),!(o=u.Fb.get(o)))return 2;if(w>>>=0,(c>>>=0)+(f>>>=0)>o.byteLength)return 3;try{let k=o.subarray(c,c+f);switch(v){case 0:r().set(k,w>>>0);break;case 1:u.cc(w,k);break;default:return 4}return 0}catch{return 4}},869023:(o,c,f)=>{u.dc(o,r().subarray(c>>>0,c+f>>>0))},869086:()=>u.ac(),869127:o=>{u.Ob(o)},869163:()=>{u.Vb()},869194:()=>{u.Wb()},869223:()=>{u.$b()},869248:o=>u.Ub(o),869281:o=>u.Yb(o),869313:(o,c,f)=>{u.Nb(o,c,f,!0)},869352:(o,c,f)=>{u.Nb(o,c,f)},869385:()=>typeof wasmOffsetConverter<"u",869442:o=>{u.jb("Abs",o,void 0)},869493:o=>{u.jb("Neg",o,void 0)},869544:o=>{u.jb("Floor",o,void 0)},869597:o=>{u.jb("Ceil",o,void 0)},869649:o=>{u.jb("Reciprocal",o,void 0)},869707:o=>{u.jb("Sqrt",o,void 0)},869759:o=>{u.jb("Exp",o,void 0)},869810:o=>{u.jb("Erf",o,void 0)},869861:o=>{u.jb("Sigmoid",o,void 0)},869916:(o,c,f)=>{u.jb("HardSigmoid",o,{alpha:c,beta:f})},869995:o=>{u.jb("Log",o,void 0)},870046:o=>{u.jb("Sin",o,void 0)},870097:o=>{u.jb("Cos",o,void 0)},870148:o=>{u.jb("Tan",o,void 0)},870199:o=>{u.jb("Asin",o,void 0)},870251:o=>{u.jb("Acos",o,void 0)},870303:o=>{u.jb("Atan",o,void 0)},870355:o=>{u.jb("Sinh",o,void 0)},870407:o=>{u.jb("Cosh",o,void 0)},870459:o=>{u.jb("Asinh",o,void 0)},870512:o=>{u.jb("Acosh",o,void 0)},870565:o=>{u.jb("Atanh",o,void 0)},870618:o=>{u.jb("Tanh",o,void 0)},870670:o=>{u.jb("Not",o,void 0)},870721:(o,c,f)=>{u.jb("Clip",o,{min:c,max:f})},870790:o=>{u.jb("Clip",o,void 0)},870842:(o,c)=>{u.jb("Elu",o,{alpha:c})},870900:o=>{u.jb("Gelu",o,void 0)},870952:o=>{u.jb("Relu",o,void 0)},871004:(o,c)=>{u.jb("LeakyRelu",o,{alpha:c})},871068:(o,c)=>{u.jb("ThresholdedRelu",o,{alpha:c})},871138:(o,c)=>{u.jb("Cast",o,{to:c})},871196:o=>{u.jb("Add",o,void 0)},871247:o=>{u.jb("Sub",o,void 0)},871298:o=>{u.jb("Mul",o,void 0)},871349:o=>{u.jb("Div",o,void 0)},871400:o=>{u.jb("Pow",o,void 0)},871451:o=>{u.jb("Equal",o,void 0)},871504:o=>{u.jb("Greater",o,void 0)},871559:o=>{u.jb("GreaterOrEqual",o,void 0)},871621:o=>{u.jb("Less",o,void 0)},871673:o=>{u.jb("LessOrEqual",o,void 0)},871732:(o,c,f,w,v)=>{u.jb("ReduceMean",o,{keepDims:!!c,noopWithEmptyAxes:!!f,axes:w?Array.from(n().subarray(w>>>0,v>>>0)):[]})},871891:(o,c,f,w,v)=>{u.jb("ReduceMax",o,{keepDims:!!c,noopWithEmptyAxes:!!f,axes:w?Array.from(n().subarray(w>>>0,v>>>0)):[]})},872049:(o,c,f,w,v)=>{u.jb("ReduceMin",o,{keepDims:!!c,noopWithEmptyAxes:!!f,axes:w?Array.from(n().subarray(w>>>0,v>>>0)):[]})},872207:(o,c,f,w,v)=>{u.jb("ReduceProd",o,{keepDims:!!c,noopWithEmptyAxes:!!f,axes:w?Array.from(n().subarray(w>>>0,v>>>0)):[]})},872366:(o,c,f,w,v)=>{u.jb("ReduceSum",o,{keepDims:!!c,noopWithEmptyAxes:!!f,axes:w?Array.from(n().subarray(w>>>0,v>>>0)):[]})},872524:(o,c,f,w,v)=>{u.jb("ReduceL1",o,{keepDims:!!c,noopWithEmptyAxes:!!f,axes:w?Array.from(n().subarray(w>>>0,v>>>0)):[]})},872681:(o,c,f,w,v)=>{u.jb("ReduceL2",o,{keepDims:!!c,noopWithEmptyAxes:!!f,axes:w?Array.from(n().subarray(w>>>0,v>>>0)):[]})},872838:(o,c,f,w,v)=>{u.jb("ReduceLogSum",o,{keepDims:!!c,noopWithEmptyAxes:!!f,axes:w?Array.from(n().subarray(w>>>0,v>>>0)):[]})},872999:(o,c,f,w,v)=>{u.jb("ReduceSumSquare",o,{keepDims:!!c,noopWithEmptyAxes:!!f,axes:w?Array.from(n().subarray(w>>>0,v>>>0)):[]})},873163:(o,c,f,w,v)=>{u.jb("ReduceLogSumExp",o,{keepDims:!!c,noopWithEmptyAxes:!!f,axes:w?Array.from(n().subarray(w>>>0,v>>>0)):[]})},873327:o=>{u.jb("Where",o,void 0)},873380:(o,c,f)=>{u.jb("Transpose",o,{perm:c?Array.from(n().subarray(c>>>0,f>>>0)):[]})},873488:(o,c,f,w)=>{u.jb("DepthToSpace",o,{blocksize:c,mode:Ce(f),format:w?"NHWC":"NCHW"})},873621:(o,c,f,w)=>{u.jb("DepthToSpace",o,{blocksize:c,mode:Ce(f),format:w?"NHWC":"NCHW"})},873754:(o,c,f,w,v,k,O,M,U,q,Y,ne,pe,z,ae)=>{u.jb("ConvTranspose",o,{format:U?"NHWC":"NCHW",autoPad:c,dilations:[f],group:w,kernelShape:[v],pads:[k,O],strides:[M],wIsConst:()=>!!t()[q>>>0],outputPadding:Y?Array.from(n().subarray(Y>>>0,ne>>>0)):[],outputShape:pe?Array.from(n().subarray(pe>>>0,z>>>0)):[],activation:Ce(ae)})},874155:(o,c,f,w,v,k,O,M,U,q,Y,ne,pe,z)=>{u.jb("ConvTranspose",o,{format:M?"NHWC":"NCHW",autoPad:c,dilations:Array.from(n().subarray(f>>>0,2+(f>>>0)>>>0)),group:w,kernelShape:Array.from(n().subarray(v>>>0,2+(v>>>0)>>>0)),pads:Array.from(n().subarray(k>>>0,4+(k>>>0)>>>0)),strides:Array.from(n().subarray(O>>>0,2+(O>>>0)>>>0)),wIsConst:()=>!!t()[U>>>0],outputPadding:q?Array.from(n().subarray(q>>>0,Y>>>0)):[],outputShape:ne?Array.from(n().subarray(ne>>>0,pe>>>0)):[],activation:Ce(z)})},874720:(o,c,f,w,v,k,O,M,U,q,Y,ne,pe,z,ae)=>{u.jb("ConvTranspose",o,{format:U?"NHWC":"NCHW",autoPad:c,dilations:[f],group:w,kernelShape:[v],pads:[k,O],strides:[M],wIsConst:()=>!!t()[q>>>0],outputPadding:Y?Array.from(n().subarray(Y>>>0,ne>>>0)):[],outputShape:pe?Array.from(n().subarray(pe>>>0,z>>>0)):[],activation:Ce(ae)})},875121:(o,c,f,w,v,k,O,M,U,q,Y,ne,pe,z)=>{u.jb("ConvTranspose",o,{format:M?"NHWC":"NCHW",autoPad:c,dilations:Array.from(n().subarray(f>>>0,2+(f>>>0)>>>0)),group:w,kernelShape:Array.from(n().subarray(v>>>0,2+(v>>>0)>>>0)),pads:Array.from(n().subarray(k>>>0,4+(k>>>0)>>>0)),strides:Array.from(n().subarray(O>>>0,2+(O>>>0)>>>0)),wIsConst:()=>!!t()[U>>>0],outputPadding:q?Array.from(n().subarray(q>>>0,Y>>>0)):[],outputShape:ne?Array.from(n().subarray(ne>>>0,pe>>>0)):[],activation:Ce(z)})},875686:(o,c)=>{u.jb("GlobalAveragePool",o,{format:c?"NHWC":"NCHW"})},875777:(o,c,f,w,v,k,O,M,U,q,Y,ne,pe,z)=>{u.jb("AveragePool",o,{format:z?"NHWC":"NCHW",auto_pad:c,ceil_mode:f,count_include_pad:w,storage_order:v,dilations:k?Array.from(n().subarray(k>>>0,O>>>0)):[],kernel_shape:M?Array.from(n().subarray(M>>>0,U>>>0)):[],pads:q?Array.from(n().subarray(q>>>0,Y>>>0)):[],strides:ne?Array.from(n().subarray(ne>>>0,pe>>>0)):[]})},876192:(o,c)=>{u.jb("GlobalAveragePool",o,{format:c?"NHWC":"NCHW"})},876283:(o,c,f,w,v,k,O,M,U,q,Y,ne,pe,z)=>{u.jb("AveragePool",o,{format:z?"NHWC":"NCHW",auto_pad:c,ceil_mode:f,count_include_pad:w,storage_order:v,dilations:k?Array.from(n().subarray(k>>>0,O>>>0)):[],kernel_shape:M?Array.from(n().subarray(M>>>0,U>>>0)):[],pads:q?Array.from(n().subarray(q>>>0,Y>>>0)):[],strides:ne?Array.from(n().subarray(ne>>>0,pe>>>0)):[]})},876698:(o,c)=>{u.jb("GlobalMaxPool",o,{format:c?"NHWC":"NCHW"})},876785:(o,c,f,w,v,k,O,M,U,q,Y,ne,pe,z)=>{u.jb("MaxPool",o,{format:z?"NHWC":"NCHW",auto_pad:c,ceil_mode:f,count_include_pad:w,storage_order:v,dilations:k?Array.from(n().subarray(k>>>0,O>>>0)):[],kernel_shape:M?Array.from(n().subarray(M>>>0,U>>>0)):[],pads:q?Array.from(n().subarray(q>>>0,Y>>>0)):[],strides:ne?Array.from(n().subarray(ne>>>0,pe>>>0)):[]})},877196:(o,c)=>{u.jb("GlobalMaxPool",o,{format:c?"NHWC":"NCHW"})},877283:(o,c,f,w,v,k,O,M,U,q,Y,ne,pe,z)=>{u.jb("MaxPool",o,{format:z?"NHWC":"NCHW",auto_pad:c,ceil_mode:f,count_include_pad:w,storage_order:v,dilations:k?Array.from(n().subarray(k>>>0,O>>>0)):[],kernel_shape:M?Array.from(n().subarray(M>>>0,U>>>0)):[],pads:q?Array.from(n().subarray(q>>>0,Y>>>0)):[],strides:ne?Array.from(n().subarray(ne>>>0,pe>>>0)):[]})},877694:(o,c,f,w,v)=>{u.jb("Gemm",o,{alpha:c,beta:f,transA:w,transB:v})},877798:o=>{u.jb("MatMul",o,void 0)},877852:(o,c,f,w)=>{u.jb("ArgMax",o,{keepDims:!!c,selectLastIndex:!!f,axis:w})},877960:(o,c,f,w)=>{u.jb("ArgMin",o,{keepDims:!!c,selectLastIndex:!!f,axis:w})},878068:(o,c)=>{u.jb("Softmax",o,{axis:c})},878131:(o,c)=>{u.jb("Concat",o,{axis:c})},878191:(o,c,f,w,v)=>{u.jb("Split",o,{axis:c,numOutputs:f,splitSizes:w?Array.from(n().subarray(w>>>0,v>>>0)):[]})},878331:o=>{u.jb("Expand",o,void 0)},878385:(o,c)=>{u.jb("Gather",o,{axis:Number(c)})},878456:(o,c)=>{u.jb("GatherElements",o,{axis:Number(c)})},878535:(o,c,f,w,v,k,O,M,U,q,Y)=>{u.jb("Resize",o,{antialias:c,axes:f?Array.from(n().subarray(f>>>0,w>>>0)):[],coordinateTransformMode:Ce(v),cubicCoeffA:k,excludeOutside:O,extrapolationValue:M,keepAspectRatioPolicy:Ce(U),mode:Ce(q),nearestMode:Ce(Y)})},878881:(o,c,f,w,v,k,O)=>{u.jb("Slice",o,{starts:c?Array.from(n().subarray(c>>>0,f>>>0)):[],ends:w?Array.from(n().subarray(w>>>0,v>>>0)):[],axes:k?Array.from(n().subarray(k>>>0,O>>>0)):[]})},879097:o=>{u.jb("Tile",o,void 0)},879149:(o,c,f)=>{u.jb("InstanceNormalization",o,{epsilon:c,format:f?"NHWC":"NCHW"})},879263:(o,c,f)=>{u.jb("InstanceNormalization",o,{epsilon:c,format:f?"NHWC":"NCHW"})},879377:o=>{u.jb("Range",o,void 0)},879430:(o,c)=>{u.jb("Einsum",o,{equation:Ce(c)})},879511:(o,c,f,w,v)=>{u.jb("Pad",o,{mode:c,value:f,pads:w?Array.from(n().subarray(w>>>0,v>>>0)):[]})},879638:(o,c,f,w,v,k)=>{u.jb("BatchNormalization",o,{epsilon:c,momentum:f,spatial:!!v,trainingMode:!!w,format:k?"NHWC":"NCHW"})},879807:(o,c,f,w,v,k)=>{u.jb("BatchNormalization",o,{epsilon:c,momentum:f,spatial:!!v,trainingMode:!!w,format:k?"NHWC":"NCHW"})},879976:(o,c,f)=>{u.jb("CumSum",o,{exclusive:Number(c),reverse:Number(f)})},880073:(o,c,f)=>{u.jb("DequantizeLinear",o,{axis:c,blockSize:f})},880163:(o,c,f,w,v,k,O,M,U)=>{u.jb("Attention",o,{numHeads:c,isUnidirectional:f,maskFilterValue:w,scale:v,doRotary:k,qkvHiddenSizes:O?Array.from(n().subarray(Number(M)>>>0,Number(M)+O>>>0)):[],pastPresentShareBuffer:!!U})},880435:o=>{u.jb("BiasAdd",o,void 0)},880490:o=>{u.jb("BiasSplitGelu",o,void 0)},880551:o=>{u.jb("FastGelu",o,void 0)},880607:(o,c,f,w,v,k,O,M,U,q,Y,ne,pe,z,ae,we)=>{u.jb("Conv",o,{format:ne?"NHWC":"NCHW",auto_pad:c,dilations:f?Array.from(n().subarray(f>>>0,w>>>0)):[],group:v,kernel_shape:k?Array.from(n().subarray(k>>>0,O>>>0)):[],pads:M?Array.from(n().subarray(M>>>0,U>>>0)):[],strides:q?Array.from(n().subarray(q>>>0,Y>>>0)):[],w_is_const:()=>!!t()[pe>>>0],activation:Ce(z),activation_params:ae?Array.from(l().subarray(ae>>>0,we>>>0)):[]})},881103:o=>{u.jb("Gelu",o,void 0)},881155:(o,c,f,w)=>{u.jb("GroupQueryAttention",o,{numHeads:c,kvNumHeads:f,scale:w})},881268:(o,c,f,w)=>{u.jb("LayerNormalization",o,{axis:c,epsilon:f,simplified:!!w})},881379:(o,c,f,w)=>{u.jb("LayerNormalization",o,{axis:c,epsilon:f,simplified:!!w})},881490:(o,c,f,w,v,k)=>{u.jb("MatMulNBits",o,{k:c,n:f,accuracyLevel:w,bits:v,blockSize:k})},881617:(o,c,f,w,v,k)=>{u.jb("MultiHeadAttention",o,{numHeads:c,isUnidirectional:f,maskFilterValue:w,scale:v,doRotary:k})},881776:(o,c)=>{u.jb("QuickGelu",o,{alpha:c})},881840:(o,c,f,w,v)=>{u.jb("RotaryEmbedding",o,{interleaved:!!c,numHeads:f,rotaryEmbeddingDim:w,scale:v})},881979:(o,c,f)=>{u.jb("SkipLayerNormalization",o,{epsilon:c,simplified:!!f})},882081:(o,c,f)=>{u.jb("SkipLayerNormalization",o,{epsilon:c,simplified:!!f})},882183:(o,c,f,w)=>{u.jb("GatherBlockQuantized",o,{gatherAxis:c,quantizeAxis:f,blockSize:w})},882304:o=>{u.Zb(o)},882338:(o,c)=>u.bc(o,c,u.Eb.fc,u.Eb.errors)};function yh(o,c,f){return Nn(async()=>{await u.Xb(o,c,f)})}function wh(){return typeof wasmOffsetConverter<"u"}function Yr(o){this.name="ExitStatus",this.message=`Program terminated with exit(${o})`,this.status=o}var Zr=o=>{o.terminate(),o.onmessage=()=>{}},nn=o=>{st.length==0&&(pn(),dn(st[0]));var c=st.pop();if(!c)return 6;vt.push(c),Qe[o.Ab]=c,c.Ab=o.Ab;var f={cmd:"run",start_routine:o.hc,arg:o.Qb,pthread_ptr:o.Ab};return c.postMessage(f,o.mc),0},_t=0,ye=(o,c,...f)=>{for(var w=2*f.length,v=mi(),k=fi(8*w),O=k>>>3,M=0;M<f.length;M++){var U=f[M];typeof U=="bigint"?(Ee[O+2*M]=1n,Ee[O+2*M+1]=U):(Ee[O+2*M]=0n,d()[O+2*M+1>>>0]=U)}return o=us(o,0,w,k,c),$r(v),o};function Qr(o){if(y)return ye(0,1,o);if(oe=o,!(0<_t)){for(var c of vt)Zr(c);for(c of st)Zr(c);st=[],vt=[],Qe=[],Pe=!0}I(o,new Yr(o))}function sn(o){if(y)return ye(1,0,o);Xr(o)}var Xr=o=>{if(oe=o,y)throw sn(o),"unwind";Qr(o)},st=[],vt=[],on=[],Qe={},un=o=>{var c=o.Ab;delete Qe[c],st.push(o),vt.splice(vt.indexOf(o),1),o.Ab=0,hi(c)};function ln(){on.forEach(o=>o())}var dn=o=>new Promise(c=>{o.onmessage=v=>{var k=(v=v.data).cmd;if(v.targetThread&&v.targetThread!=Bt()){var O=Qe[v.targetThread];O?O.postMessage(v,v.transferList):Z(`Internal error! Worker sent a message "${k}" to target pthread ${v.targetThread}, but that thread no longer exists!`)}else k==="checkMailbox"?lr():k==="spawnThread"?nn(v):k==="cleanupThread"?un(Qe[v.thread]):k==="killThread"?(v=v.thread,k=Qe[v],delete Qe[v],Zr(k),hi(v),vt.splice(vt.indexOf(k),1),k.Ab=0):k==="cancelThread"?Qe[v.thread].postMessage({cmd:"cancel"}):k==="loaded"?(o.loaded=!0,c(o)):k==="alert"?alert(`Thread ${v.threadId}: ${v.text}`):v.target==="setimmediate"?o.postMessage(v):k==="callHandler"?u[v.handler](...v.args):k&&Z(`worker sent an unknown command ${k}`)},o.onerror=v=>{throw Z(`worker sent an error! ${v.filename}:${v.lineno}: ${v.message}`),v};var f,w=[];for(f of[])u.hasOwnProperty(f)&&w.push(f);o.postMessage({cmd:"load",handlers:w,wasmMemory:V,wasmModule:de})});function pn(){var o=new Worker(new URL(import.meta.url),{type:"module",workerData:"em-pthread",name:"em-pthread"});st.push(o)}var ur=o=>{for(;0<o.length;)o.shift()(u)},$h=()=>{var o=Bt(),c=s()[o+52>>>2>>>0];o=s()[o+56>>>2>>>0],ds(c,c-o),$r(c)},_h=(o,c)=>{_t=0,o=ps(o,c),0<_t?oe=o:wr(o)};class vh{constructor(c){this.Jb=c-24}}function bh(o,c,f){var w=new vh(o>>>=0);throw c>>>=0,f>>>=0,s()[w.Jb+16>>>2>>>0]=0,s()[w.Jb+4>>>2>>>0]=c,s()[w.Jb+8>>>2>>>0]=f,o}function cn(o,c,f,w){return y?ye(2,1,o,c,f,w):hn(o,c,f,w)}function hn(o,c,f,w){if(o>>>=0,c>>>=0,f>>>=0,w>>>=0,x===void 0)return Z("Current environment does not support SharedArrayBuffer, pthreads are not available!"),6;var v=[];return y&&v.length===0?cn(o,c,f,w):(o={hc:f,Ab:o,Qb:w,mc:v},y?(o.Mb="spawnThread",postMessage(o,v),0):nn(o))}var fn=typeof TextDecoder<"u"?new TextDecoder("utf8"):void 0,mn=(o,c,f)=>{var w=(c>>>=0)+f;for(f=c;o[f]&&!(f>=w);)++f;if(16<f-c&&o.buffer&&fn)return fn.decode(o.buffer instanceof x?o.slice(c,f):o.subarray(c,f));for(w="";c<f;){var v=o[c++];if(128&v){var k=63&o[c++];if((224&v)==192)w+=String.fromCharCode((31&v)<<6|k);else{var O=63&o[c++];65536>(v=(240&v)==224?(15&v)<<12|k<<6|O:(7&v)<<18|k<<12|O<<6|63&o[c++])?w+=String.fromCharCode(v):(v-=65536,w+=String.fromCharCode(55296|v>>10,56320|1023&v))}}else w+=String.fromCharCode(v)}return w},Ce=(o,c)=>(o>>>=0)?mn(r(),o,c):"";function gn(o,c,f){return y?ye(3,1,o,c,f):0}function yn(o,c){if(y)return ye(4,1,o,c)}var Jr=o=>{for(var c=0,f=0;f<o.length;++f){var w=o.charCodeAt(f);127>=w?c++:2047>=w?c+=2:55296<=w&&57343>=w?(c+=4,++f):c+=3}return c},wn=(o,c,f,w)=>{if(!(0<w))return 0;var v=f>>>=0;w=f+w-1;for(var k=0;k<o.length;++k){var O=o.charCodeAt(k);if(55296<=O&&57343>=O&&(O=65536+((1023&O)<<10)|1023&o.charCodeAt(++k)),127>=O){if(f>=w)break;c[f++>>>0]=O}else{if(2047>=O){if(f+1>=w)break;c[f++>>>0]=192|O>>6}else{if(65535>=O){if(f+2>=w)break;c[f++>>>0]=224|O>>12}else{if(f+3>=w)break;c[f++>>>0]=240|O>>18,c[f++>>>0]=128|O>>12&63}c[f++>>>0]=128|O>>6&63}c[f++>>>0]=128|63&O}}return c[f>>>0]=0,f-v},At=(o,c,f)=>wn(o,r(),c,f);function $n(o,c){if(y)return ye(5,1,o,c)}function _n(o,c,f){if(y)return ye(6,1,o,c,f)}function vn(o,c,f){return y?ye(7,1,o,c,f):0}function bn(o,c){if(y)return ye(8,1,o,c)}function xn(o,c,f){if(y)return ye(9,1,o,c,f)}function Sn(o,c,f,w){if(y)return ye(10,1,o,c,f,w)}function kn(o,c,f,w){if(y)return ye(11,1,o,c,f,w)}function En(o,c,f,w){if(y)return ye(12,1,o,c,f,w)}function Tn(o){if(y)return ye(13,1,o)}function Cn(o,c){if(y)return ye(14,1,o,c)}function In(o,c,f){if(y)return ye(15,1,o,c,f)}var zn,ot,xh=()=>{zt("")},Xe=o=>{for(var c="";r()[o>>>0];)c+=zn[r()[o++>>>0]];return c},ei={},ti={},Sh={};function at(o,c,f={}){if(!("argPackAdvance"in c))throw new TypeError("registerType registeredInstance requires argPackAdvance");return function(w,v,k={}){var O=v.name;if(!w)throw new ot(`type "${O}" must have a positive integer typeid pointer`);if(ti.hasOwnProperty(w)){if(k.Sb)return;throw new ot(`Cannot register type '${O}' twice`)}ti[w]=v,delete Sh[w],ei.hasOwnProperty(w)&&(v=ei[w],delete ei[w],v.forEach(M=>M()))}(o,c,f)}var An=(o,c,f)=>{switch(c){case 1:return f?w=>t()[w>>>0]:w=>r()[w>>>0];case 2:return f?w=>i()[w>>>1>>>0]:w=>a()[w>>>1>>>0];case 4:return f?w=>n()[w>>>2>>>0]:w=>s()[w>>>2>>>0];case 8:return f?w=>Ee[w>>>3]:w=>Re[w>>>3];default:throw new TypeError(`invalid integer width (${c}): ${o}`)}};function kh(o,c,f){f>>>=0,at(o>>>=0,{name:c=Xe(c>>>0),fromWireType:w=>w,toWireType:function(w,v){if(typeof v!="bigint"&&typeof v!="number")throw v=v===null?"null":(w=typeof v)=="object"||w==="array"||w==="function"?v.toString():""+v,new TypeError(`Cannot convert "${v}" to ${this.name}`);return typeof v=="number"&&(v=BigInt(v)),v},argPackAdvance:ut,readValueFromPointer:An(c,f,c.indexOf("u")==-1),Db:null})}var ut=8;function Eh(o,c,f,w){at(o>>>=0,{name:c=Xe(c>>>0),fromWireType:function(v){return!!v},toWireType:function(v,k){return k?f:w},argPackAdvance:ut,readValueFromPointer:function(v){return this.fromWireType(r()[v>>>0])},Db:null})}var ri=[],nt=[];function ii(o){9<(o>>>=0)&&--nt[o+1]==0&&(nt[o]=void 0,ri.push(o))}var De=o=>{if(!o)throw new ot("Cannot use deleted val. handle = "+o);return nt[o]},Ne=o=>{switch(o){case void 0:return 2;case null:return 4;case!0:return 6;case!1:return 8;default:let c=ri.pop()||nt.length;return nt[c]=o,nt[c+1]=1,c}};function ai(o){return this.fromWireType(s()[o>>>2>>>0])}var Th={name:"emscripten::val",fromWireType:o=>{var c=De(o);return ii(o),c},toWireType:(o,c)=>Ne(c),argPackAdvance:ut,readValueFromPointer:ai,Db:null};function Ch(o){return at(o>>>0,Th)}var Ih=(o,c)=>{switch(c){case 4:return function(f){return this.fromWireType(l()[f>>>2>>>0])};case 8:return function(f){return this.fromWireType(d()[f>>>3>>>0])};default:throw new TypeError(`invalid float width (${c}): ${o}`)}};function zh(o,c,f){f>>>=0,at(o>>>=0,{name:c=Xe(c>>>0),fromWireType:w=>w,toWireType:(w,v)=>v,argPackAdvance:ut,readValueFromPointer:Ih(c,f),Db:null})}function Ah(o,c,f,w,v){if(o>>>=0,f>>>=0,c=Xe(c>>>0),v===-1&&(v=4294967295),v=M=>M,w===0){var k=32-8*f;v=M=>M<<k>>>k}var O=c.includes("unsigned")?function(M,U){return U>>>0}:function(M,U){return U};at(o,{name:c,fromWireType:v,toWireType:O,argPackAdvance:ut,readValueFromPointer:An(c,f,w!==0),Db:null})}function Oh(o,c,f){function w(k){var O=s()[k>>>2>>>0];return k=s()[k+4>>>2>>>0],new v(t().buffer,k,O)}var v=[Int8Array,Uint8Array,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array,BigInt64Array,BigUint64Array][c];at(o>>>=0,{name:f=Xe(f>>>0),fromWireType:w,argPackAdvance:ut,readValueFromPointer:w},{Sb:!0})}function Rh(o,c){o>>>=0;var f=(c=Xe(c>>>0))==="std::string";at(o,{name:c,fromWireType:function(w){var v=s()[w>>>2>>>0],k=w+4;if(f)for(var O=k,M=0;M<=v;++M){var U=k+M;if(M==v||r()[U>>>0]==0){if(O=Ce(O,U-O),q===void 0)var q=O;else q+="\0",q+=O;O=U+1}}else{for(q=Array(v),M=0;M<v;++M)q[M]=String.fromCharCode(r()[k+M>>>0]);q=q.join("")}return et(w),q},toWireType:function(w,v){v instanceof ArrayBuffer&&(v=new Uint8Array(v));var k=typeof v=="string";if(!(k||v instanceof Uint8Array||v instanceof Uint8ClampedArray||v instanceof Int8Array))throw new ot("Cannot pass non-string to std::string");var O=f&&k?Jr(v):v.length,M=yr(4+O+1),U=M+4;if(s()[M>>>2>>>0]=O,f&&k)At(v,U,O+1);else if(k)for(k=0;k<O;++k){var q=v.charCodeAt(k);if(255<q)throw et(U),new ot("String has UTF-16 code units that do not fit in 8 bits");r()[U+k>>>0]=q}else for(k=0;k<O;++k)r()[U+k>>>0]=v[k];return w!==null&&w.push(et,M),M},argPackAdvance:ut,readValueFromPointer:ai,Db(w){et(w)}})}var On=typeof TextDecoder<"u"?new TextDecoder("utf-16le"):void 0,Bh=(o,c)=>{for(var f=o>>1,w=f+c/2;!(f>=w)&&a()[f>>>0];)++f;if(32<(f<<=1)-o&&On)return On.decode(r().slice(o,f));for(f="",w=0;!(w>=c/2);++w){var v=i()[o+2*w>>>1>>>0];if(v==0)break;f+=String.fromCharCode(v)}return f},Mh=(o,c,f)=>{if(f??=2147483647,2>f)return 0;var w=c;f=(f-=2)<2*o.length?f/2:o.length;for(var v=0;v<f;++v){var k=o.charCodeAt(v);i()[c>>>1>>>0]=k,c+=2}return i()[c>>>1>>>0]=0,c-w},Ph=o=>2*o.length,Dh=(o,c)=>{for(var f=0,w="";!(f>=c/4);){var v=n()[o+4*f>>>2>>>0];if(v==0)break;++f,65536<=v?(v-=65536,w+=String.fromCharCode(55296|v>>10,56320|1023&v)):w+=String.fromCharCode(v)}return w},Nh=(o,c,f)=>{if(c>>>=0,f??=2147483647,4>f)return 0;var w=c;f=w+f-4;for(var v=0;v<o.length;++v){var k=o.charCodeAt(v);if(55296<=k&&57343>=k&&(k=65536+((1023&k)<<10)|1023&o.charCodeAt(++v)),n()[c>>>2>>>0]=k,(c+=4)+4>f)break}return n()[c>>>2>>>0]=0,c-w},Uh=o=>{for(var c=0,f=0;f<o.length;++f){var w=o.charCodeAt(f);55296<=w&&57343>=w&&++f,c+=4}return c};function Wh(o,c,f){if(o>>>=0,c>>>=0,f=Xe(f>>>=0),c===2)var w=Bh,v=Mh,k=Ph,O=M=>a()[M>>>1>>>0];else c===4&&(w=Dh,v=Nh,k=Uh,O=M=>s()[M>>>2>>>0]);at(o,{name:f,fromWireType:M=>{for(var U,q=s()[M>>>2>>>0],Y=M+4,ne=0;ne<=q;++ne){var pe=M+4+ne*c;ne!=q&&O(pe)!=0||(Y=w(Y,pe-Y),U===void 0?U=Y:(U+="\0",U+=Y),Y=pe+c)}return et(M),U},toWireType:(M,U)=>{if(typeof U!="string")throw new ot(`Cannot pass non-string to C++ string type ${f}`);var q=k(U),Y=yr(4+q+c);return s()[Y>>>2>>>0]=q/c,v(U,Y+4,q+c),M!==null&&M.push(et,Y),Y},argPackAdvance:ut,readValueFromPointer:ai,Db(M){et(M)}})}function qh(o,c){at(o>>>=0,{Tb:!0,name:c=Xe(c>>>0),argPackAdvance:0,fromWireType:()=>{},toWireType:()=>{}})}var Lh=()=>1;function Vh(o){ci(o>>>0,!g,1,!$,131072,!1),ln()}var Rn=o=>{if(!Pe)try{if(o(),!(0<_t))try{y?wr(oe):Xr(oe)}catch(c){c instanceof Yr||c=="unwind"||I(1,c)}}catch(c){c instanceof Yr||c=="unwind"||I(1,c)}};function ni(o){o>>>=0,typeof Atomics.nc=="function"&&(Atomics.nc(n(),o>>>2,o).value.then(lr),o+=128,Atomics.store(n(),o>>>2,1))}var lr=()=>{var o=Bt();o&&(ni(o),Rn(ls))};function jh(o,c){(o>>>=0)==c>>>0?setTimeout(lr):y?postMessage({targetThread:o,cmd:"checkMailbox"}):(o=Qe[o])&&o.postMessage({cmd:"checkMailbox"})}var si=[];function Fh(o,c,f,w,v){for(c>>>=0,w/=2,si.length=w,f=v>>>0>>>3,v=0;v<w;v++)si[v]=Ee[f+2*v]?Ee[f+2*v+1]:d()[f+2*v+1>>>0];return(c?Kr[c]:Mf[o])(...si)}function Gh(o){o>>>=0,y?postMessage({cmd:"cleanupThread",thread:o}):un(Qe[o])}function Hh(o){}var oi=(o,c)=>{var f=ti[o];if(f===void 0)throw o=ns(o),f=Xe(o),et(o),new ot(`${c} has unknown type ${f}`);return f},Bn=(o,c,f)=>{var w=[];return o=o.toWireType(w,f),w.length&&(s()[c>>>2>>>0]=Ne(w)),o};function Kh(o,c,f){return c>>>=0,f>>>=0,o=De(o>>>0),c=oi(c,"emval::as"),Bn(c,f,o)}var dr=o=>{try{o()}catch(c){zt(c)}},lt=0,Je=null,Mn=0,pr=[],Pn={},Dn={},Yh=0,ui=null,Zh=[];function Nn(o){return function(c){if(!Pe){if(lt===0){var f=!1,w=!1;c((v=0)=>{if(!Pe&&(Mn=v,f=!0,w)){lt=2,dr(()=>fs(Je)),typeof Browser<"u"&&Browser.Kb.Rb&&Browser.Kb.resume(),v=!1;try{var k=function(){var U=n()[Je+8>>>2>>>0];return U=K[Dn[U]],--_t,U()}()}catch(U){k=U,v=!0}var O=!1;if(!Je){var M=ui;M&&(ui=null,(v?M.reject:M.resolve)(k),O=!0)}if(v&&!O)throw k}}),w=!0,f||(lt=1,Je=function(){var v=yr(65548),k=v+12;s()[v>>>2>>>0]=k,s()[v+4>>>2>>>0]=k+65536,k=pr[0];var O=Pn[k];return O===void 0&&(O=Yh++,Pn[k]=O,Dn[O]=k),k=O,n()[v+8>>>2>>>0]=k,v}(),typeof Browser<"u"&&Browser.Kb.Rb&&Browser.Kb.pause(),dr(()=>cs(Je)))}else lt===2?(lt=0,dr(ms),et(Je),Je=null,Zh.forEach(Rn)):zt(`invalid state: ${lt}`);return Mn}}(c=>{o().then(c)})}function Qh(o){return o>>>=0,Nn(()=>(o=De(o)).then(Ne))}var cr=[];function Xh(o,c,f,w){return f>>>=0,w>>>=0,(o=cr[o>>>0])(null,c=De(c>>>0),f,w)}var Jh={},hr=o=>{var c=Jh[o];return c===void 0?Xe(o):c};function ef(o,c,f,w,v){return f>>>=0,w>>>=0,v>>>=0,(o=cr[o>>>0])(c=De(c>>>0),c[f=hr(f)],w,v)}var Un=()=>typeof globalThis=="object"?globalThis:Function("return this")();function tf(o){return(o>>>=0)==0?Ne(Un()):(o=hr(o),Ne(Un()[o]))}var rf=o=>{var c=cr.length;return cr.push(o),c},af=(o,c)=>{for(var f=Array(o),w=0;w<o;++w)f[w]=oi(s()[c+4*w>>>2>>>0],"parameter "+w);return f},Wn=(o,c)=>Object.defineProperty(c,"name",{value:o});function nf(o,c,f){var w=(c=af(o,c>>>0)).shift();o--;var v=`return function (obj, func, destructorsRef, args) {
`,k=0,O=[];f===0&&O.push("obj");for(var M=["retType"],U=[w],q=0;q<o;++q)O.push("arg"+q),M.push("argType"+q),U.push(c[q]),v+=`  var arg${q} = argType${q}.readValueFromPointer(args${k?"+"+k:""});
`,k+=c[q].argPackAdvance;return v+=`  var rv = ${f===1?"new func":"func.call"}(${O.join(", ")});
`,w.Tb||(M.push("emval_returnValue"),U.push(Bn),v+=`  return emval_returnValue(retType, destructorsRef, rv);
`),M.push(v+`};
`),o=function(Y){var ne=Function;if(!(ne instanceof Function))throw new TypeError(`new_ called with constructor type ${typeof ne} which is not a function`);var pe=Wn(ne.name||"unknownFunctionName",function(){});return pe.prototype=ne.prototype,pe=new pe,(Y=ne.apply(pe,Y))instanceof Object?Y:pe}(M)(...U),f=`methodCaller<(${c.map(Y=>Y.name).join(", ")}) => ${w.name}>`,rf(Wn(f,o))}function sf(o){return o=hr(o>>>0),Ne(u[o])}function of(o,c){return c>>>=0,o=De(o>>>0),c=De(c),Ne(o[c])}function uf(o){9<(o>>>=0)&&(nt[o+1]+=1)}function lf(){return Ne([])}function df(o){o=De(o>>>0);for(var c=Array(o.length),f=0;f<o.length;f++)c[f]=o[f];return Ne(c)}function pf(o){return Ne(hr(o>>>0))}function cf(){return Ne({})}function hf(o){for(var c=De(o>>>=0);c.length;){var f=c.pop();c.pop()(f)}ii(o)}function ff(o,c,f){c>>>=0,f>>>=0,o=De(o>>>0),c=De(c),f=De(f),o[c]=f}function mf(o,c){return c>>>=0,o=(o=oi(o>>>0,"_emval_take_value")).readValueFromPointer(c),Ne(o)}function gf(o,c){o=-9007199254740992>o||9007199254740992<o?NaN:Number(o),c>>>=0,o=new Date(1e3*o),n()[c>>>2>>>0]=o.getUTCSeconds(),n()[c+4>>>2>>>0]=o.getUTCMinutes(),n()[c+8>>>2>>>0]=o.getUTCHours(),n()[c+12>>>2>>>0]=o.getUTCDate(),n()[c+16>>>2>>>0]=o.getUTCMonth(),n()[c+20>>>2>>>0]=o.getUTCFullYear()-1900,n()[c+24>>>2>>>0]=o.getUTCDay(),o=(o.getTime()-Date.UTC(o.getUTCFullYear(),0,1,0,0,0,0))/864e5|0,n()[c+28>>>2>>>0]=o}var Ot=o=>o%4==0&&(o%100!=0||o%400==0),qn=[0,31,60,91,121,152,182,213,244,274,305,335],Ln=[0,31,59,90,120,151,181,212,243,273,304,334];function yf(o,c){o=-9007199254740992>o||9007199254740992<o?NaN:Number(o),c>>>=0,o=new Date(1e3*o),n()[c>>>2>>>0]=o.getSeconds(),n()[c+4>>>2>>>0]=o.getMinutes(),n()[c+8>>>2>>>0]=o.getHours(),n()[c+12>>>2>>>0]=o.getDate(),n()[c+16>>>2>>>0]=o.getMonth(),n()[c+20>>>2>>>0]=o.getFullYear()-1900,n()[c+24>>>2>>>0]=o.getDay();var f=(Ot(o.getFullYear())?qn:Ln)[o.getMonth()]+o.getDate()-1|0;n()[c+28>>>2>>>0]=f,n()[c+36>>>2>>>0]=-60*o.getTimezoneOffset(),f=new Date(o.getFullYear(),6,1).getTimezoneOffset();var w=new Date(o.getFullYear(),0,1).getTimezoneOffset();o=0|(f!=w&&o.getTimezoneOffset()==Math.min(w,f)),n()[c+32>>>2>>>0]=o}function wf(o){o>>>=0;var c=new Date(n()[o+20>>>2>>>0]+1900,n()[o+16>>>2>>>0],n()[o+12>>>2>>>0],n()[o+8>>>2>>>0],n()[o+4>>>2>>>0],n()[o>>>2>>>0],0),f=n()[o+32>>>2>>>0],w=c.getTimezoneOffset(),v=new Date(c.getFullYear(),6,1).getTimezoneOffset(),k=new Date(c.getFullYear(),0,1).getTimezoneOffset(),O=Math.min(k,v);return 0>f?n()[o+32>>>2>>>0]=+(v!=k&&O==w):0<f!=(O==w)&&(v=Math.max(k,v),c.setTime(c.getTime()+6e4*((0<f?O:v)-w))),n()[o+24>>>2>>>0]=c.getDay(),f=(Ot(c.getFullYear())?qn:Ln)[c.getMonth()]+c.getDate()-1|0,n()[o+28>>>2>>>0]=f,n()[o>>>2>>>0]=c.getSeconds(),n()[o+4>>>2>>>0]=c.getMinutes(),n()[o+8>>>2>>>0]=c.getHours(),n()[o+12>>>2>>>0]=c.getDate(),n()[o+16>>>2>>>0]=c.getMonth(),n()[o+20>>>2>>>0]=c.getYear(),o=c.getTime(),BigInt(isNaN(o)?-1:o/1e3)}function Vn(o,c,f,w,v,k,O){return y?ye(16,1,o,c,f,w,v,k,O):-52}function jn(o,c,f,w,v,k){if(y)return ye(17,1,o,c,f,w,v,k)}function $f(o,c,f,w){o>>>=0,c>>>=0,f>>>=0,w>>>=0;var v=new Date().getFullYear(),k=new Date(v,0,1),O=new Date(v,6,1);v=k.getTimezoneOffset();var M=O.getTimezoneOffset(),U=Math.max(v,M);s()[o>>>2>>>0]=60*U,n()[c>>>2>>>0]=+(v!=M),k=(o=q=>q.toLocaleTimeString(void 0,{hour12:!1,timeZoneName:"short"}).split(" ")[1])(k),O=o(O),M<v?(At(k,f,17),At(O,w,17)):(At(k,w,17),At(O,f,17))}var li=[],Fn=(o,c)=>{li.length=0;for(var f;f=r()[o++>>>0];){var w=f!=105;c+=(w&=f!=112)&&c%8?4:0,li.push(f==112?s()[c>>>2>>>0]:f==106?Ee[c>>>3]:f==105?n()[c>>>2>>>0]:d()[c>>>3>>>0]),c+=w?8:4}return li};function _f(o,c,f){return o>>>=0,c=Fn(c>>>0,f>>>0),Kr[o](...c)}function vf(o,c,f){return o>>>=0,c=Fn(c>>>0,f>>>0),Kr[o](...c)}var bf=()=>{},xf=()=>Date.now();function Sf(o,c){return Z(Ce(o>>>0,c>>>0))}var Gn,kf=()=>{throw _t+=1,"unwind"};function Ef(){return 4294901760}Gn=()=>performance.timeOrigin+performance.now();var Tf=()=>navigator.hardwareConcurrency;function Cf(){return zt("Cannot use emscripten_pc_get_function without -sUSE_OFFSET_CONVERTER"),0}function If(o){o>>>=0;var c=r().length;if(o<=c||4294901760<o)return!1;for(var f=1;4>=f;f*=2){var w=c*(1+.2/f);w=Math.min(w,o+100663296);var v=Math;w=Math.max(o,w);e:{v=(v.min.call(v,4294901760,w+(65536-w%65536)%65536)-V.buffer.byteLength+65535)/65536;try{V.grow(v),me();var k=1;break e}catch{}k=void 0}if(k)return!0}return!1}var fr=()=>(zt("Cannot use convertFrameToPC (needed by __builtin_return_address) without -sUSE_OFFSET_CONVERTER"),0),Rt={},Hn=o=>{o.forEach(c=>{var f=fr();f&&(Rt[f]=c)})};function zf(){var o=Error().stack.toString().split(`
`);return o[0]=="Error"&&o.shift(),Hn(o),Rt.Pb=fr(),Rt.ec=o,Rt.Pb}function Af(o,c,f){if(o>>>=0,c>>>=0,Rt.Pb==o)var w=Rt.ec;else(w=Error().stack.toString().split(`
`))[0]=="Error"&&w.shift(),Hn(w);for(var v=3;w[v]&&fr()!=o;)++v;for(o=0;o<f&&w[o+v];++o)n()[c+4*o>>>2>>>0]=fr();return o}var di,pi={},Kn=()=>{if(!di){var o,c={USER:"web_user",LOGNAME:"web_user",PATH:"/",PWD:"/",HOME:"/home/web_user",LANG:(typeof navigator=="object"&&navigator.languages&&navigator.languages[0]||"C").replace("-","_")+".UTF-8",_:T||"./this.program"};for(o in pi)pi[o]===void 0?delete c[o]:c[o]=pi[o];var f=[];for(o in c)f.push(`${o}=${c[o]}`);di=f}return di};function Yn(o,c){if(y)return ye(18,1,o,c);o>>>=0,c>>>=0;var f=0;return Kn().forEach((w,v)=>{var k=c+f;for(v=s()[o+4*v>>>2>>>0]=k,k=0;k<w.length;++k)t()[v++>>>0]=w.charCodeAt(k);t()[v>>>0]=0,f+=w.length+1}),0}function Zn(o,c){if(y)return ye(19,1,o,c);o>>>=0,c>>>=0;var f=Kn();s()[o>>>2>>>0]=f.length;var w=0;return f.forEach(v=>w+=v.length+1),s()[c>>>2>>>0]=w,0}function Qn(o){return y?ye(20,1,o):52}function Xn(o,c,f,w){return y?ye(21,1,o,c,f,w):52}function Jn(o,c,f,w){return y?ye(22,1,o,c,f,w):70}var Of=[null,[],[]];function es(o,c,f,w){if(y)return ye(23,1,o,c,f,w);c>>>=0,f>>>=0,w>>>=0;for(var v=0,k=0;k<f;k++){var O=s()[c>>>2>>>0],M=s()[c+4>>>2>>>0];c+=8;for(var U=0;U<M;U++){var q=r()[O+U>>>0],Y=Of[o];q===0||q===10?((o===1?X:Z)(mn(Y,0)),Y.length=0):Y.push(q)}v+=M}return s()[w>>>2>>>0]=v,0}var ts=[31,29,31,30,31,30,31,31,30,31,30,31],rs=[31,28,31,30,31,30,31,31,30,31,30,31],Rf=(o,c)=>{t().set(o,c>>>0)};function is(o,c,f,w){function v(z,ae,we){for(z=typeof z=="number"?z.toString():z||"";z.length<ae;)z=we[0]+z;return z}function k(z,ae){return v(z,ae,"0")}function O(z,ae){function we(ys){return 0>ys?-1:0<ys?1:0}var bt;return(bt=we(z.getFullYear()-ae.getFullYear()))===0&&(bt=we(z.getMonth()-ae.getMonth()))===0&&(bt=we(z.getDate()-ae.getDate())),bt}function M(z){switch(z.getDay()){case 0:return new Date(z.getFullYear()-1,11,29);case 1:return z;case 2:return new Date(z.getFullYear(),0,3);case 3:return new Date(z.getFullYear(),0,2);case 4:return new Date(z.getFullYear(),0,1);case 5:return new Date(z.getFullYear()-1,11,31);case 6:return new Date(z.getFullYear()-1,11,30)}}function U(z){var ae=z.Bb;for(z=new Date(new Date(z.Cb+1900,0,1).getTime());0<ae;){var we=z.getMonth(),bt=(Ot(z.getFullYear())?ts:rs)[we];if(!(ae>bt-z.getDate())){z.setDate(z.getDate()+ae);break}ae-=bt-z.getDate()+1,z.setDate(1),11>we?z.setMonth(we+1):(z.setMonth(0),z.setFullYear(z.getFullYear()+1))}return we=new Date(z.getFullYear()+1,0,4),ae=M(new Date(z.getFullYear(),0,4)),we=M(we),0>=O(ae,z)?0>=O(we,z)?z.getFullYear()+1:z.getFullYear():z.getFullYear()-1}o>>>=0,c>>>=0,f>>>=0,w>>>=0;var q=s()[w+40>>>2>>>0];for(var Y in w={kc:n()[w>>>2>>>0],jc:n()[w+4>>>2>>>0],Hb:n()[w+8>>>2>>>0],Lb:n()[w+12>>>2>>>0],Ib:n()[w+16>>>2>>>0],Cb:n()[w+20>>>2>>>0],ub:n()[w+24>>>2>>>0],Bb:n()[w+28>>>2>>>0],rc:n()[w+32>>>2>>>0],ic:n()[w+36>>>2>>>0],lc:q?Ce(q):""},f=Ce(f),q={"%c":"%a %b %d %H:%M:%S %Y","%D":"%m/%d/%y","%F":"%Y-%m-%d","%h":"%b","%r":"%I:%M:%S %p","%R":"%H:%M","%T":"%H:%M:%S","%x":"%m/%d/%y","%X":"%H:%M:%S","%Ec":"%c","%EC":"%C","%Ex":"%m/%d/%y","%EX":"%H:%M:%S","%Ey":"%y","%EY":"%Y","%Od":"%d","%Oe":"%e","%OH":"%H","%OI":"%I","%Om":"%m","%OM":"%M","%OS":"%S","%Ou":"%u","%OU":"%U","%OV":"%V","%Ow":"%w","%OW":"%W","%Oy":"%y"})f=f.replace(new RegExp(Y,"g"),q[Y]);var ne="Sunday Monday Tuesday Wednesday Thursday Friday Saturday".split(" "),pe="January February March April May June July August September October November December".split(" ");for(Y in q={"%a":z=>ne[z.ub].substring(0,3),"%A":z=>ne[z.ub],"%b":z=>pe[z.Ib].substring(0,3),"%B":z=>pe[z.Ib],"%C":z=>k((z.Cb+1900)/100|0,2),"%d":z=>k(z.Lb,2),"%e":z=>v(z.Lb,2," "),"%g":z=>U(z).toString().substring(2),"%G":U,"%H":z=>k(z.Hb,2),"%I":z=>((z=z.Hb)==0?z=12:12<z&&(z-=12),k(z,2)),"%j":z=>{for(var ae=0,we=0;we<=z.Ib-1;ae+=(Ot(z.Cb+1900)?ts:rs)[we++]);return k(z.Lb+ae,3)},"%m":z=>k(z.Ib+1,2),"%M":z=>k(z.jc,2),"%n":()=>`
`,"%p":z=>0<=z.Hb&&12>z.Hb?"AM":"PM","%S":z=>k(z.kc,2),"%t":()=>"	","%u":z=>z.ub||7,"%U":z=>k(Math.floor((z.Bb+7-z.ub)/7),2),"%V":z=>{var ae=Math.floor((z.Bb+7-(z.ub+6)%7)/7);if(2>=(z.ub+371-z.Bb-2)%7&&ae++,ae)ae==53&&((we=(z.ub+371-z.Bb)%7)==4||we==3&&Ot(z.Cb)||(ae=1));else{ae=52;var we=(z.ub+7-z.Bb-1)%7;(we==4||we==5&&Ot(z.Cb%400-1))&&ae++}return k(ae,2)},"%w":z=>z.ub,"%W":z=>k(Math.floor((z.Bb+7-(z.ub+6)%7)/7),2),"%y":z=>(z.Cb+1900).toString().substring(2),"%Y":z=>z.Cb+1900,"%z":z=>{var ae=0<=(z=z.ic);return z=Math.abs(z)/60,(ae?"+":"-")+("0000"+(z/60*100+z%60)).slice(-4)},"%Z":z=>z.lc,"%%":()=>"%"},f=f.replace(/%%/g,"\0\0"),q)f.includes(Y)&&(f=f.replace(new RegExp(Y,"g"),q[Y](w)));return Y=function(z){var ae=Array(Jr(z)+1);return wn(z,ae,0,ae.length),ae}(f=f.replace(/\0\0/g,"%")),Y.length>c?0:(Rf(Y,o),Y.length-1)}function Bf(o,c,f,w){return is(o>>>0,c>>>0,f>>>0,w>>>0)}y||function(){for(var o=u.numThreads-1;o--;)pn();Te.unshift(()=>{$t++,function(c){y?c():Promise.all(st.map(dn)).then(c)}(()=>Xa())})}();for(var as=Array(256),mr=0;256>mr;++mr)as[mr]=String.fromCharCode(mr);zn=as,ot=u.BindingError=class extends Error{constructor(o){super(o),this.name="BindingError"}},u.InternalError=class extends Error{constructor(o){super(o),this.name="InternalError"}},nt.push(0,1,void 0,1,null,1,!0,1,!1,1),u.count_emval_handles=()=>nt.length/2-5-ri.length;var Mf=[Qr,sn,cn,gn,yn,$n,_n,vn,bn,xn,Sn,kn,En,Tn,Cn,In,Vn,jn,Yn,Zn,Qn,Xn,Jn,es],K=function(){function o(f,w){return K=f.exports,K=function(){var v=K,k={};for(let[O,M]of Object.entries(v))k[O]=typeof M=="function"?(...U)=>{pr.push(O);try{return M(...U)}finally{Pe||(pr.pop(),Je&&lt===1&&pr.length===0&&(lt=0,_t+=1,dr(hs),typeof Fibers<"u"&&Fibers.sc()))}}:M;return k}(),K=function(){var v=K,k=M=>U=>M(U)>>>0,O=M=>()=>M()>>>0;return(v=Object.assign({},v)).Ca=k(v.Ca),v.fb=O(v.fb),v.gb=k(v.gb),v.emscripten_main_runtime_thread_id=O(v.emscripten_main_runtime_thread_id),v.sb=k(v.sb),v.tb=O(v.tb),v}(),on.push(K.ib),Ze.unshift(K.Ba),de=w,Xa(),K}var c=an();if($t++,u.instantiateWasm)try{return u.instantiateWasm(c,o)}catch(f){Z(`Module.instantiateWasm callback failed with error: ${f}`),h(f)}return Hr||=u.locateFile?Ja("ort-wasm-simd-threaded.jsep.wasm")?"ort-wasm-simd-threaded.jsep.wasm":u.locateFile?u.locateFile("ort-wasm-simd-threaded.jsep.wasm",C):C+"ort-wasm-simd-threaded.jsep.wasm":new URL("ort-wasm-simd-threaded.jsep.wasm",import.meta.url).href,function(f,w){var v=Hr;return P||typeof WebAssembly.instantiateStreaming!="function"||Ja(v)||en(v)||typeof fetch!="function"?rn(v,f,w):fetch(v,{credentials:"same-origin"}).then(k=>WebAssembly.instantiateStreaming(k,f).then(w,function(O){return Z(`wasm streaming compile failed: ${O}`),Z("falling back to ArrayBuffer instantiation"),rn(v,f,w)}))}(c,function(f){o(f.instance,f.module)}).catch(h),{}}(),ns=o=>(ns=K.Ca)(o),ss=()=>(ss=K.Da)();u._OrtInit=(o,c)=>(u._OrtInit=K.Ea)(o,c),u._OrtGetLastError=(o,c)=>(u._OrtGetLastError=K.Fa)(o,c),u._OrtCreateSessionOptions=(o,c,f,w,v,k,O,M,U,q)=>(u._OrtCreateSessionOptions=K.Ga)(o,c,f,w,v,k,O,M,U,q),u._OrtAppendExecutionProvider=(o,c)=>(u._OrtAppendExecutionProvider=K.Ha)(o,c),u._OrtAddFreeDimensionOverride=(o,c,f)=>(u._OrtAddFreeDimensionOverride=K.Ia)(o,c,f),u._OrtAddSessionConfigEntry=(o,c,f)=>(u._OrtAddSessionConfigEntry=K.Ja)(o,c,f),u._OrtReleaseSessionOptions=o=>(u._OrtReleaseSessionOptions=K.Ka)(o),u._OrtCreateSession=(o,c,f)=>(u._OrtCreateSession=K.La)(o,c,f),u._OrtReleaseSession=o=>(u._OrtReleaseSession=K.Ma)(o),u._OrtGetInputOutputCount=(o,c,f)=>(u._OrtGetInputOutputCount=K.Na)(o,c,f),u._OrtGetInputName=(o,c)=>(u._OrtGetInputName=K.Oa)(o,c),u._OrtGetOutputName=(o,c)=>(u._OrtGetOutputName=K.Pa)(o,c),u._OrtFree=o=>(u._OrtFree=K.Qa)(o),u._OrtCreateTensor=(o,c,f,w,v,k)=>(u._OrtCreateTensor=K.Ra)(o,c,f,w,v,k),u._OrtGetTensorData=(o,c,f,w,v)=>(u._OrtGetTensorData=K.Sa)(o,c,f,w,v),u._OrtReleaseTensor=o=>(u._OrtReleaseTensor=K.Ta)(o),u._OrtCreateRunOptions=(o,c,f,w)=>(u._OrtCreateRunOptions=K.Ua)(o,c,f,w),u._OrtAddRunConfigEntry=(o,c,f)=>(u._OrtAddRunConfigEntry=K.Va)(o,c,f),u._OrtReleaseRunOptions=o=>(u._OrtReleaseRunOptions=K.Wa)(o),u._OrtCreateBinding=o=>(u._OrtCreateBinding=K.Xa)(o),u._OrtBindInput=(o,c,f)=>(u._OrtBindInput=K.Ya)(o,c,f),u._OrtBindOutput=(o,c,f,w)=>(u._OrtBindOutput=K.Za)(o,c,f,w),u._OrtClearBoundOutputs=o=>(u._OrtClearBoundOutputs=K._a)(o),u._OrtReleaseBinding=o=>(u._OrtReleaseBinding=K.$a)(o),u._OrtRunWithBinding=(o,c,f,w,v)=>(u._OrtRunWithBinding=K.ab)(o,c,f,w,v),u._OrtRun=(o,c,f,w,v,k,O,M)=>(u._OrtRun=K.bb)(o,c,f,w,v,k,O,M),u._OrtEndProfiling=o=>(u._OrtEndProfiling=K.cb)(o),u._JsepOutput=(o,c,f)=>(u._JsepOutput=K.db)(o,c,f),u._JsepGetNodeName=o=>(u._JsepGetNodeName=K.eb)(o);var gr,Bt=()=>(Bt=K.fb)(),yr=u._malloc=o=>(yr=u._malloc=K.gb)(o),et=u._free=o=>(et=u._free=K.hb)(o),ci=(o,c,f,w,v,k)=>(ci=K.kb)(o,c,f,w,v,k),os=()=>(os=K.lb)(),us=(o,c,f,w,v)=>(us=K.mb)(o,c,f,w,v),hi=o=>(hi=K.nb)(o),wr=o=>(wr=K.ob)(o),ls=()=>(ls=K.pb)(),ds=(o,c)=>(ds=K.qb)(o,c),$r=o=>($r=K.rb)(o),fi=o=>(fi=K.sb)(o),mi=()=>(mi=K.tb)(),ps=u.dynCall_ii=(o,c)=>(ps=u.dynCall_ii=K.vb)(o,c),cs=o=>(cs=K.wb)(o),hs=()=>(hs=K.xb)(),fs=o=>(fs=K.yb)(o),ms=()=>(ms=K.zb)();function gs(){0<$t||(y?(p(u),y||ur(Ze),startWorker(u)):(ur(Te),0<$t||gr||(gr=!0,u.calledRun=!0,Pe||(y||ur(Ze),p(u),y||ur(or)))))}return u.___start_em_js=882450,u.___stop_em_js=882672,u.stackSave=()=>mi(),u.stackRestore=o=>$r(o),u.stackAlloc=o=>fi(o),u.UTF8ToString=Ce,u.stringToUTF8=At,u.lengthBytesUTF8=Jr,Lt=function o(){gr||gs(),gr||(Lt=o)},gs(),m}),od=bi,globalThis.self?.name==="em-pthread"&&bi()}),Pt,_s,vs,bs,xi,ud,xs,ld,Vr=D(()=>{"use strict";ka(),Pt=import.meta.url??(typeof document<"u"?document.currentScript?.src:typeof self<"u"?self.location?.href:void 0),_s=typeof location>"u"?void 0:location.origin,vs=(e,t)=>{try{let r=t??Pt;return(r?new URL(e,r):new URL(e)).origin===_s}catch{return!1}},bs=async e=>{let t=await(await fetch(e,{credentials:"same-origin"})).blob();return URL.createObjectURL(t)},xi=(im(),Br(ad)).default,ud=async()=>{if(!Pt)throw new Error("Failed to load proxy worker: cannot determine the script source URL.");if(vs(Pt))return[void 0,xi()];let e=await bs(Pt);return[e,xi(e)]},xs=(am(),Br(sd)).default,ld=async(e,t,r)=>[void 0,xs]}),Si,vr,jt,ki,Ss,ks,Ea,Se,Ct=D(()=>{"use strict";Vr(),vr=!1,jt=!1,ki=!1,Ss=()=>{if(typeof SharedArrayBuffer>"u")return!1;try{return typeof MessageChannel<"u"&&new MessageChannel().port1.postMessage(new SharedArrayBuffer(1)),WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,5,4,1,3,1,1,10,11,1,9,0,65,0,254,16,2,0,26,11]))}catch{return!1}},ks=()=>{try{return WebAssembly.validate(new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,2,1,0,10,30,1,28,0,65,0,253,15,253,12,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,253,186,1,26,11]))}catch{return!1}},Ea=async e=>{if(vr)return Promise.resolve();if(jt)throw new Error("multiple calls to 'initializeWebAssembly()' detected.");if(ki)throw new Error("previous call to 'initializeWebAssembly()' failed.");jt=!0;let t=e.initTimeout,r=e.numThreads;if(!ks())throw new Error("WebAssembly SIMD is not supported in the current environment.");let i=Ss();r>1&&!i&&(typeof self<"u"&&!self.crossOriginIsolated&&console.warn("env.wasm.numThreads is set to "+r+", but this will not work unless you enable crossOriginIsolated mode. See https://web.dev/cross-origin-isolation-guide/ for more info."),console.warn("WebAssembly multi-threading is not supported in the current environment. Falling back to single-threading."),e.numThreads=r=1);let a=e.wasmPaths,n=typeof a=="string"?a:void 0,s=a?.mjs,l=s?.href??s,d=a?.wasm,p=d?.href??d,h=e.wasmBinary,[u,m]=await ld(l,n,r>1),$=!1,g=[];if(t>0&&g.push(new Promise(y=>{setTimeout(()=>{$=!0,y()},t)})),g.push(new Promise((y,x)=>{let b={numThreads:r};h?b.wasmBinary=h:(p||n)&&(b.locateFile=(_,S)=>p??(n??S)+_),m(b).then(_=>{jt=!1,vr=!0,Si=_,y(),u&&URL.revokeObjectURL(u)},_=>{jt=!1,ki=!0,x(_)})})),await Promise.race(g),$)throw new Error(`WebAssembly backend initializing failed due to timeout: ${t}ms`)},Se=()=>{if(vr&&Si)return Si;throw new Error("WebAssembly is not initialized yet.")}}),Ie,Pr,$e,Ta=D(()=>{"use strict";Ct(),Ie=(e,t)=>{let r=Se(),i=r.lengthBytesUTF8(e)+1,a=r._malloc(i);return r.stringToUTF8(e,a,i),t.push(a),a},Pr=(e,t,r,i)=>{if(typeof e=="object"&&e!==null){if(r.has(e))throw new Error("Circular reference in options");r.add(e)}Object.entries(e).forEach(([a,n])=>{let s=t?t+a:a;if(typeof n=="object")Pr(n,s+".",r,i);else if(typeof n=="string"||typeof n=="number")i(s,n.toString());else if(typeof n=="boolean")i(s,n?"1":"0");else throw new Error(`Can't handle extra config type: ${typeof n}`)})},$e=e=>{let t=Se(),r=t.stackSave();try{let i=t.stackAlloc(8);t._OrtGetLastError(i,i+4);let a=t.HEAP32[i/4],n=t.HEAPU32[i/4+1],s=n?t.UTF8ToString(n):"";throw new Error(`${e} ERROR_CODE: ${a}, ERROR_MESSAGE: ${s}`)}finally{t.stackRestore(r)}}}),dd,nm=D(()=>{"use strict";Ct(),Ta(),dd=e=>{let t=Se(),r=0,i=[],a=e||{};try{if(e?.logSeverityLevel===void 0)a.logSeverityLevel=2;else if(typeof e.logSeverityLevel!="number"||!Number.isInteger(e.logSeverityLevel)||e.logSeverityLevel<0||e.logSeverityLevel>4)throw new Error(`log serverity level is not valid: ${e.logSeverityLevel}`);if(e?.logVerbosityLevel===void 0)a.logVerbosityLevel=0;else if(typeof e.logVerbosityLevel!="number"||!Number.isInteger(e.logVerbosityLevel))throw new Error(`log verbosity level is not valid: ${e.logVerbosityLevel}`);e?.terminate===void 0&&(a.terminate=!1);let n=0;return e?.tag!==void 0&&(n=Ie(e.tag,i)),r=t._OrtCreateRunOptions(a.logSeverityLevel,a.logVerbosityLevel,!!a.terminate,n),r===0&&$e("Can't create run options."),e?.extra!==void 0&&Pr(e.extra,"",new WeakSet,(s,l)=>{let d=Ie(s,i),p=Ie(l,i);t._OrtAddRunConfigEntry(r,d,p)!==0&&$e(`Can't set a run config entry: ${s} - ${l}.`)}),[r,i]}catch(n){throw r!==0&&t._OrtReleaseRunOptions(r),i.forEach(s=>t._free(s)),n}}}),Es,Ts,Cs,Is,pd,sm=D(()=>{"use strict";Ct(),Ta(),Es=e=>{switch(e){case"disabled":return 0;case"basic":return 1;case"extended":return 2;case"all":return 99;default:throw new Error(`unsupported graph optimization level: ${e}`)}},Ts=e=>{switch(e){case"sequential":return 0;case"parallel":return 1;default:throw new Error(`unsupported execution mode: ${e}`)}},Cs=e=>{e.extra||(e.extra={}),e.extra.session||(e.extra.session={});let t=e.extra.session;t.use_ort_model_bytes_directly||(t.use_ort_model_bytes_directly="1"),e.executionProviders&&e.executionProviders.some(r=>(typeof r=="string"?r:r.name)==="webgpu")&&(e.enableMemPattern=!1)},Is=(e,t,r)=>{for(let i of t){let a=typeof i=="string"?i:i.name;switch(a){case"webnn":if(a="WEBNN",typeof i!="string"){let s=i?.deviceType;if(s){let l=Ie("deviceType",r),d=Ie(s,r);Se()._OrtAddSessionConfigEntry(e,l,d)!==0&&$e(`Can't set a session config entry: 'deviceType' - ${s}.`)}}break;case"webgpu":if(a="JS",typeof i!="string"){let s=i;if(s?.preferredLayout){if(s.preferredLayout!=="NCHW"&&s.preferredLayout!=="NHWC")throw new Error(`preferredLayout must be either 'NCHW' or 'NHWC': ${s.preferredLayout}`);let l=Ie("preferredLayout",r),d=Ie(s.preferredLayout,r);Se()._OrtAddSessionConfigEntry(e,l,d)!==0&&$e(`Can't set a session config entry: 'preferredLayout' - ${s.preferredLayout}.`)}}break;case"wasm":case"cpu":continue;default:throw new Error(`not supported execution provider: ${a}`)}let n=Ie(a,r);Se()._OrtAppendExecutionProvider(e,n)!==0&&$e(`Can't append execution provider: ${a}.`)}},pd=e=>{let t=Se(),r=0,i=[],a=e||{};Cs(a);try{let n=Es(a.graphOptimizationLevel??"all"),s=Ts(a.executionMode??"sequential"),l=typeof a.logId=="string"?Ie(a.logId,i):0,d=a.logSeverityLevel??2;if(!Number.isInteger(d)||d<0||d>4)throw new Error(`log serverity level is not valid: ${d}`);let p=a.logVerbosityLevel??0;if(!Number.isInteger(p)||p<0||p>4)throw new Error(`log verbosity level is not valid: ${p}`);let h=typeof a.optimizedModelFilePath=="string"?Ie(a.optimizedModelFilePath,i):0;if(r=t._OrtCreateSessionOptions(n,!!a.enableCpuMemArena,!!a.enableMemPattern,s,!!a.enableProfiling,0,l,d,p,h),r===0&&$e("Can't create session options."),a.executionProviders&&Is(r,a.executionProviders,i),a.enableGraphCapture!==void 0){if(typeof a.enableGraphCapture!="boolean")throw new Error(`enableGraphCapture must be a boolean value: ${a.enableGraphCapture}`);let u=Ie("enableGraphCapture",i),m=Ie(a.enableGraphCapture.toString(),i);t._OrtAddSessionConfigEntry(r,u,m)!==0&&$e(`Can't set a session config entry: 'enableGraphCapture' - ${a.enableGraphCapture}.`)}if(a.freeDimensionOverrides)for(let[u,m]of Object.entries(a.freeDimensionOverrides)){if(typeof u!="string")throw new Error(`free dimension override name must be a string: ${u}`);if(typeof m!="number"||!Number.isInteger(m)||m<0)throw new Error(`free dimension override value must be a non-negative integer: ${m}`);let $=Ie(u,i);t._OrtAddFreeDimensionOverride(r,$,m)!==0&&$e(`Can't set a free dimension override: ${u} - ${m}.`)}return a.extra!==void 0&&Pr(a.extra,"",new WeakSet,(u,m)=>{let $=Ie(u,i),g=Ie(m,i);t._OrtAddSessionConfigEntry(r,$,g)!==0&&$e(`Can't set a session config entry: ${u} - ${m}.`)}),[r,i]}catch(n){throw r!==0&&t._OrtReleaseSessionOptions(r),i.forEach(s=>t._free(s)),n}}}),Xt,Tt,Nt,Ca,Dr,Ia,za,sa,Q=D(()=>{"use strict";Xt=e=>{switch(e){case"int8":return 3;case"uint8":return 2;case"bool":return 9;case"int16":return 5;case"uint16":return 4;case"int32":return 6;case"uint32":return 12;case"float16":return 10;case"float32":return 1;case"float64":return 11;case"string":return 8;case"int64":return 7;case"uint64":return 13;case"int4":return 22;case"uint4":return 21;default:throw new Error(`unsupported data type: ${e}`)}},Tt=e=>{switch(e){case 3:return"int8";case 2:return"uint8";case 9:return"bool";case 5:return"int16";case 4:return"uint16";case 6:return"int32";case 12:return"uint32";case 10:return"float16";case 1:return"float32";case 11:return"float64";case 8:return"string";case 7:return"int64";case 13:return"uint64";case 22:return"int4";case 21:return"uint4";default:throw new Error(`unsupported data type: ${e}`)}},Nt=(e,t)=>{let r=[-1,4,1,1,2,2,4,8,-1,1,2,8,4,8,-1,-1,-1,-1,-1,-1,-1,.5,.5][e],i=typeof t=="number"?t:t.reduce((a,n)=>a*n,1);return r>0?Math.ceil(i*r):void 0},Ca=e=>{switch(e){case"float16":return typeof Float16Array<"u"&&Float16Array.from?Float16Array:Uint16Array;case"float32":return Float32Array;case"uint8":return Uint8Array;case"int8":return Int8Array;case"uint16":return Uint16Array;case"int16":return Int16Array;case"int32":return Int32Array;case"bool":return Uint8Array;case"float64":return Float64Array;case"uint32":return Uint32Array;case"int64":return BigInt64Array;case"uint64":return BigUint64Array;default:throw new Error(`unsupported type: ${e}`)}},Dr=e=>{switch(e){case"verbose":return 0;case"info":return 1;case"warning":return 2;case"error":return 3;case"fatal":return 4;default:throw new Error(`unsupported logging level: ${e}`)}},Ia=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint8"||e==="bool"||e==="uint4"||e==="int4",za=e=>e==="float32"||e==="float16"||e==="int32"||e==="int64"||e==="uint32"||e==="uint64"||e==="int8"||e==="uint8"||e==="bool",sa=e=>{switch(e){case"none":return 0;case"cpu":return 1;case"cpu-pinned":return 2;case"texture":return 3;case"gpu-buffer":return 4;case"ml-tensor":return 5;default:throw new Error(`unsupported data location: ${e}`)}}}),Aa,cd=D(()=>{"use strict";ka(),Aa=async e=>{if(typeof e=="string")if(0)try{}catch(t){}else{let t=await fetch(e);if(!t.ok)throw new Error(`failed to load external data file: ${e}`);let r=t.headers.get("Content-Length"),i=r?parseInt(r,10):0;if(i<1073741824)return new Uint8Array(await t.arrayBuffer());{if(!t.body)throw new Error(`failed to load external data file: ${e}, no response body.`);let a=t.body.getReader(),n;try{n=new ArrayBuffer(i)}catch(l){if(l instanceof RangeError){let d=Math.ceil(i/65536);n=new WebAssembly.Memory({initial:d,maximum:d}).buffer}else throw l}let s=0;for(;;){let{done:l,value:d}=await a.read();if(l)break;let p=d.byteLength;new Uint8Array(n,s,p).set(d),s+=p}return new Uint8Array(n,0,i)}}else return e instanceof Blob?new Uint8Array(await e.arrayBuffer()):e instanceof Uint8Array?e:new Uint8Array(e)}}),zs,As,Os,Rs,Oa,Bs,ce,rt=D(()=>{"use strict";Q(),zs=["V","I","W","E","F"],As=(e,t)=>{console.log(`[${zs[e]},${new Date().toISOString()}]${t}`)},Oa=(e,t)=>{Os=e,Rs=t},Bs=(e,t)=>{let r=Dr(e),i=Dr(Os);r>=i&&As(r,typeof t=="function"?t():t)},ce=(...e)=>{Rs&&Bs(...e)}}),Ra,hd=D(()=>{"use strict";Q(),Ra=(e,t)=>new(Ca(t))(e)}),Ba=D(()=>{"use strict"}),Ei,br,xr,Ms,Ps,Ti,oa,Ds,fd,om=D(()=>{"use strict";rt(),Ba(),Ei=new Map([[64,250],[128,200],[256,200],[512,200],[2048,230],[4096,200],[8192,50],[16384,50],[32768,50],[65536,50],[131072,50],[262144,50],[524288,50],[1048576,50],[2097152,30],[4194304,20],[8388608,10],[12582912,10],[16777216,10],[26214400,15],[33554432,22],[44236800,2],[58982400,6],[67108864,6],[134217728,6],[167772160,6]]),br=[],xr=e=>Math.ceil(e/16)*16,Ms=e=>{for(let t=0;t<br.length;t++){let r=br[t];if(e<=r)return r}return Math.ceil(e/16)*16},Ps=1,Ti=()=>Ps++,oa=async(e,t,r,i)=>{let a=xr(r),n=e.device.createBuffer({size:a,usage:GPUBufferUsage.COPY_DST|GPUBufferUsage.MAP_READ});try{let s=e.getCommandEncoder();e.endComputePass(),s.copyBufferToBuffer(t,0,n,0,a),e.flush(),await n.mapAsync(GPUMapMode.READ);let l=n.getMappedRange();if(i){let d=i();return d.set(new Uint8Array(l,0,r)),d}else return new Uint8Array(l.slice(0,r))}finally{n.destroy()}},Ds=class{constructor(e){this.backend=e,this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.buffersForUploadingPending=[],this.buffersPending=[],this.capturedPendingBuffers=new Map;for(let[t]of Ei)br.push(t),this.freeBuffers.set(t,[]),this.freeUniformBuffers.set(t,[])}upload(e,t){let r=t.buffer,i=t.byteOffset,a=t.byteLength,n=xr(a),s=this.storageCache.get(e);if(!s)throw new Error("gpu data for uploading does not exist");if(s.originalSize!==a)throw new Error(`inconsistent data size. gpu data size=${s.originalSize}, data size=${a}`);let l=this.backend.device.createBuffer({mappedAtCreation:!0,size:n,usage:GPUBufferUsage.MAP_WRITE|GPUBufferUsage.COPY_SRC}),d=l.getMappedRange();new Uint8Array(d).set(new Uint8Array(r,i,a)),l.unmap();let p=this.backend.getCommandEncoder();this.backend.endComputePass(),p.copyBufferToBuffer(l,0,s.gpuData.buffer,0,n),ce("verbose",()=>`[WebGPU] GpuDataManager.upload(id=${e})`),this.buffersForUploadingPending.push(l)}memcpy(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("source gpu data for memcpy does not exist");let i=this.storageCache.get(t);if(!i)throw new Error("destination gpu data for memcpy does not exist");if(r.originalSize!==i.originalSize)throw new Error("inconsistent source and destination gpu data size");let a=xr(r.originalSize),n=this.backend.getCommandEncoder();this.backend.endComputePass(),n.copyBufferToBuffer(r.gpuData.buffer,0,i.gpuData.buffer,0,a)}registerExternalBuffer(e,t,r){let i;if(r){if(i=r[0],e===r[1])return ce("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, buffer is the same, skip.`),i;if(this.backend.capturedCommandList.has(this.backend.currentSessionId))throw new Error(`Registering a different external buffer under graph capture mode is not supported yet.
             Please use the previous external buffer!`)}else i=Ti();return this.storageCache.set(i,{gpuData:{id:i,type:0,buffer:e},originalSize:t}),ce("verbose",()=>`[WebGPU] GpuDataManager.registerExternalBuffer(size=${t}) => id=${i}, registered.`),i}unregisterExternalBuffer(e){e!==void 0&&(this.storageCache.delete(e),ce("verbose",()=>`[WebGPU] GpuDataManager.unregisterExternalBuffer() => id=${e}`))}create(e,t=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_SRC|GPUBufferUsage.COPY_DST){let r=Ms(e),i,a=(t&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE,n=(t&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM;if(a||n){let l=(a?this.freeBuffers:this.freeUniformBuffers).get(r);l?l.length>0?i=l.pop():i=this.backend.device.createBuffer({size:r,usage:t}):i=this.backend.device.createBuffer({size:r,usage:t})}else i=this.backend.device.createBuffer({size:r,usage:t});let s={id:Ti(),type:0,buffer:i};return this.storageCache.set(s.id,{gpuData:s,originalSize:e}),ce("verbose",()=>`[WebGPU] GpuDataManager.create(size=${e}) => id=${s.id}`),s}get(e){return this.storageCache.get(e)?.gpuData}release(e){let t=this.storageCache.get(e);if(!t)throw new Error("releasing data does not exist");return ce("verbose",()=>`[WebGPU] GpuDataManager.release(id=${e}), gpuDataId=${t.gpuData.id}`),this.storageCache.delete(e),this.buffersPending.push(t.gpuData.buffer),t.originalSize}async download(e,t){let r=this.storageCache.get(e);if(!r)throw new Error("data does not exist");await oa(this.backend,r.gpuData.buffer,r.originalSize,t)}refreshPendingBuffers(){for(let e of this.buffersForUploadingPending)e.destroy();if(this.buffersForUploadingPending=[],this.buffersPending.length!==0)if(this.backend.sessionStatus==="default"){for(let e of this.buffersPending){let t=Ei.get(e.size);if((e.usage&GPUBufferUsage.STORAGE)===GPUBufferUsage.STORAGE){let r=this.freeBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else if((e.usage&GPUBufferUsage.UNIFORM)===GPUBufferUsage.UNIFORM){let r=this.freeUniformBuffers.get(e.size)||[];t===void 0||r.length>=t?e.destroy():r.push(e)}else e.destroy()}this.buffersPending=[]}else{let e=this.capturedPendingBuffers.get(this.backend.currentSessionId);e||(e=[],this.capturedPendingBuffers.set(this.backend.currentSessionId,e));for(let t of this.buffersPending)e.push(t);this.buffersPending=[]}}dispose(){this.freeBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.freeUniformBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache.forEach(e=>{e.gpuData.buffer.destroy()}),this.capturedPendingBuffers.forEach(e=>{e.forEach(t=>{t.destroy()})}),this.storageCache=new Map,this.freeBuffers=new Map,this.freeUniformBuffers=new Map,this.capturedPendingBuffers=new Map}onReleaseSession(e){let t=this.capturedPendingBuffers.get(e);t&&(t.forEach(r=>{r.destroy()}),this.capturedPendingBuffers.delete(e))}},fd=(...e)=>new Ds(...e)}),Ns,he,ve=D(()=>{"use strict";Ns=class{constructor(e){Object.assign(this,e)}get cacheKey(){return this.key||(this.key=Object.getOwnPropertyNames(this).sort().map(e=>`${this[e]}`).join(";")),this.key}},he=e=>new Ns(e)}),Us,Wt,A,Nr,md,gd,yd,te=D(()=>{"use strict";Us=class{static calcMatMulShape(e,t){return e[1]!==t[0]?void 0:[e[0],t[1]]}},Wt=class{static calcShape(e,t,r=!1){let i=e.length,a=t.length;if(i===0)return t;if(a===0)return e;let n=Math.max(e.length,t.length),s=new Array(n);if(r){if(i<2||a<2)return;let l=Us.calcMatMulShape([e[i-2],e[i-1]],[t[a-2],t[a-1]]);if(l===void 0)return;[s[n-2],s[n-1]]=l}for(let l=r?3:1;l<=n;l++){let d=i-l<0?1:e[i-l],p=a-l<0?1:t[a-l];if(d!==p&&d>1&&p>1)return;let h=Math.max(d,p);if(d&&p)s[n-l]=Math.max(d,p);else{if(h>1)return;s[n-l]=0}}return s}static isValidBroadcast(e,t){let r=e.length,i=t.length;if(r>i)return!1;for(let a=1;a<=r;a++)if(e[r-a]!==1&&e[r-a]!==t[i-a])return!1;return!0}},A=class Or{static size(t){return Or.getSizeFromDimensionRange(t,0,t.length)}static convertShape(t,r=4){let i=t.length;if(i===0)return[];let a=new Array(i),n=i-1;for(;n>=0;){if(t[n]%r===0){a[n]=t[n]/r;break}if(r%t[n]!==0)throw new Error("cannot convert shape");a[n]=1,r/=t[n],n--}for(n--;n>=0;n--)a[n]=t[n];return a}static sizeFromDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeFromDimension as Tensor has ${t.length} dimensions.`);return Or.getSizeFromDimensionRange(t,r,t.length)}static sizeToDimension(t,r){if(r<0||r>t.length)throw new Error(`invalid dimension of ${r} for sizeToDimension as Tensor has ${t.length} dimensions.`);return Or.getSizeFromDimensionRange(t,0,r)}static getSizeFromDimensionRange(t,r,i){let a=1;for(let n=r;n<i;n++){if(t[n]<0)throw new Error("cannot get valid size from specified dimension range. Most likely the range contains negative values in them.");a*=t[n]}return a}static computeStrides(t){let r=t.length;if(r===0)return[];if(r===1)return[1];let i=new Array(r);i[r-1]=1,i[r-2]=t[r-1];for(let a=r-3;a>=0;--a)i[a]=i[a+1]*t[a+1];return i}static normalizeAxis(t,r){if(t<-r&&t>=r)throw new Error("unsupported axis for this operation.");return t<0?t+r:t}static normalizeAxes(t,r){return t.map(i=>this.normalizeAxis(i,r??t.length))}static sortBasedOnPerm(t,r){return r?r.map(i=>t[i]):t.slice().reverse()}static padShape(t,r){let i=t.length;return t.map((a,n)=>a+r[n]+r[n+i])}static areEqual(t,r){return t.length!==r.length?!1:t.every((i,a)=>i===r[a])}},Nr=class Jt{static adjustPoolAttributes(t,r,i,a,n,s){if(!t&&i.length!==r.length-2)throw new Error("length of specified kernel shapes should be 2 less than length of input dimensions");if(t)for(let l=0;l<r.length-2;l++)l>=i.length?i.push(r[l+2]):i[l]=r[l+2];for(let l=0;l<i.length;l++)if(l<a.length){if(a[l]<0)throw new Error("strides should be greater than or equal to 1")}else a.push(1);for(let l=0;l<i.length;l++)if(l<n.length){if(n[l]<0)throw new Error("dilations should be greater than or equal to 1")}else n.push(1);for(let l=0;l<i.length*2;l++)if(l<s.length){if(s[l]<0)throw new Error("pad should be greater than or equal to 1")}else s.push(0);for(let l=0;l<i.length;l++){if(i[l]<=0)throw new Error("kernel shapes need to be greater than 0");if(s[l]>=i[l]||s[l+i.length]>=i[l])throw new Error("pads should be smaller than kernel")}}static adjustPadsBasedOnAutoPad(t,r,i,a,n,s,l){if(l){if(n.length!==2*(t.length-2))throw new Error("length of pads should be twice the length of data dimensions");if(r.length!==t.length-2)throw new Error("length of strides should be the length of data dimensions");if(a.length!==t.length-2)throw new Error("length of kernel shapes should be the length of data dimensions");for(let d=0;d<t.length-2;d++)Jt.adjustPadAndReturnShape(t[d+(s?1:2)],r[d],i[d],a[d],n,d,d+t.length-2,l)}}static computePoolOutputShape(t,r,i,a,n,s,l){if(r.length<=0)throw new Error("input shape must be of size greater than 0");let d=[r[0],r[1]];return Jt.computeShapeHelper(t,r,d,i,a,n,s,l),d}static computeConvOutputShape(t,r,i,a,n,s,l){if(t.length<=0||r.length<=0)throw new Error("invalid input tensor dims or invalid filter tensor dims");let d=[t[0],r[0]];return Jt.computeShapeHelper(!1,t,d,i,a,n,s,l),d}static computeShapeHelper(t,r,i,a,n,s,l,d){if(t)for(let p=0;p<r.length-2;p++)i.push(1);else for(let p=0;p<r.length-2;p++)i.push(Jt.adjustPadAndReturnShape(r[p+2],a[p],n[p],s[p],l,p,p+r.length-2,d))}static adjustPadAndReturnShape(t,r,i,a,n,s,l,d){let p=i*(a-1)+1;if(d&&d!=="NOTSET")switch(d){case"VALID":return n[s]=0,n[l]=0,Math.floor((t-p)/r+1);case"SAME_LOWER":case"SAME_UPPER":if(i!==1)throw new Error("Dilation not supported for SAME_UPPER or SAME_LOWER");{let h=((t+r-1)/r-1)*r+a-t;return n[s]=Math.floor(d==="SAME_LOWER"?(h+1)/2:h/2),n[l]=h-n[s],Math.floor((t+h-a)/r+1)}default:throw new Error("Unsupported AutoPad type")}else return Math.floor((t+n[s]+n[l]-p)/r+1)}},md=class{static getShapeOfGemmResult(e,t,r,i,a){if(e.length!==2||r.length!==2)throw new Error("shape need to be of size 2");let n,s,l;t?(n=e[1],s=e[0]):(n=e[0],s=e[1]);let d=-1;if(i?(l=r[0],d=1):(l=r[1],d=0),r[d]!==s)throw new Error("dimension mismatch");if(n<=0||l<=0||s<=0)throw new Error("invalid shape specified");if(a&&!Wt.isValidBroadcast(a,[n,l]))throw new Error("gemm: invalid bias shape for broadcast");return[n,l,s]}},gd=-34028234663852886e22,yd=34028234663852886e22}),qt,Sr,xe,ze,F,_e,ua,Ut,ht,G,kr,B,H,Ma,Ws,wd,rr,re=D(()=>{"use strict";Q(),te(),qt=64,Sr=(e,t)=>{if(t===3)throw new Error("vec3 has same alignment as vec4, use vec4 instead");switch(e){case 10:return t>1?`vec${t}<f16>`:"f16";case 1:return t>1?`vec${t}<f32>`:"f32";case 6:return t>1?`vec${t}<i32>`:"i32";case 12:return t>1?`vec${t}<u32>`:"u32";case 7:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","i32"];case 13:if(t>1)throw new Error("currently not supported vecX of uint64 yet");return["vec2<u32>","u32"];case 9:if(t!==4)throw new Error("bool must be vec4");return["u32","vec4<bool>"];case 22:return"i32";case 21:return"u32";default:throw new Error(`Unknown data type: ${e}`)}},xe=(e,t=1)=>{let r=Sr(e,t);return typeof r=="string"?r:r[0]},ze=(e,t=1)=>{let r=Sr(e,t);return typeof r=="string"?r:r[1]},F=(...e)=>{let t=[];return e.forEach(r=>{r.length!==0&&t.push({type:12,data:r},{type:12,data:A.computeStrides(r)})}),t},_e=e=>e%4===0?4:e%2===0?2:1,ua=(e="f32",t,r="0")=>!t||t===1?`${e}(${r})`:`vec${t}<${e}>(${r})`,Ut=(e,t,r)=>e==="f32"?r:t===1?`f32(${r})`:`vec${t}<f32>(${r})`,ht=(e,t)=>t===4?`(${e}.x + ${e}.y + ${e}.z + ${e}.w)`:t===2?`(${e}.x + ${e}.y)`:t===3?`(${e}.x + ${e}.y + ${e}.z)`:e,G=(e,t,r,i)=>e.startsWith("uniforms.")&&r>4?typeof t=="string"?i==="f16"?`${e}[(${t}) / 8][(${t}) % 8 / 4][(${t}) % 8 % 4]`:`${e}[(${t}) / 4][(${t}) % 4]`:i==="f16"?`${e}[${Math.floor(t/8)}][${Math.floor(t%8/4)}][${t%8%4}]`:`${e}[${Math.floor(t/4)}][${t%4}]`:r>1?`${e}[${t}]`:e,kr=(e,t,r,i,a)=>{let n=typeof r=="number",s=n?r:r.length,l=[...new Array(s).keys()],d=s<2?"u32":s<=4?`vec${s}<u32>`:`array<u32, ${s}>`,p=Sr(t,a),h=typeof p=="string"?p:p[1],u=typeof p=="string"?p:p[0],m={indices:d,value:h,storage:u,tensor:t},$=R=>typeof R=="string"?R:`${R}u`,g={offsetToIndices:!1,indicesToOffset:!1,broadcastedIndicesToOffset:!1,set:!1,setByIndices:!1,get:!1,getByIndices:!1},y=n?"uniforms.":"",x=`${y}${e}_shape`,b=`${y}${e}_strides`,_="";for(let R=0;R<s-1;R++)_+=`
    let dim${R} = current / ${G(b,R,s)};
    let rest${R} = current % ${G(b,R,s)};
    indices[${R}] = dim${R};
    current = rest${R};
    `;_+=`indices[${s-1}] = current;`;let S=s<2?"":`
  fn o2i_${e}(offset: u32) -> ${m.indices} {
    var indices: ${m.indices};
    var current = offset;
    ${_}
    return indices;
  }`,E=R=>(g.offsetToIndices=!0,s<2?R:`o2i_${e}(${R})`),T=[];if(s>=2)for(let R=s-1;R>=0;R--)T.push(`${G(b,R,s)} * (indices[${R}])`);let I=s<2?"":`
  fn i2o_${e}(indices: ${m.indices}) -> u32 {
    return ${T.join("+")};
  }`,C=R=>(g.indicesToOffset=!0,s<2?R:`i2o_${e}(${R})`),P=(...R)=>s===0?"0u":`${m.indices}(${R.map($).join(",")})`,L=(R,N)=>s<2?`${R}`:`${G(R,N,s)}`,W=(R,N,ee)=>s<2?`${R}=${ee};`:`${G(R,N,s)}=${ee};`,X={},Z=(R,N)=>{g.broadcastedIndicesToOffset=!0;let ee=`${N.name}broadcastedIndicesTo${e}Offset`;if(ee in X)return`${ee}(${R})`;let fe=[];for(let be=s-1;be>=0;be--){let Ee=N.indicesGet("outputIndices",be+N.rank-s);fe.push(`${L(b,be)} * (${Ee} % ${L(x,be)})`)}return X[ee]=`fn ${ee}(outputIndices: ${N.type.indices}) -> u32 {
             return ${fe.length>0?fe.join("+"):"0u"};
           }`,`${ee}(${R})`},J=(R,N)=>(()=>{if(m.storage===m.value)return`${e}[${R}]=${N};`;if(m.storage==="vec2<u32>"&&m.value==="i32")return`${e}[${R}]=vec2<u32>(u32(${N}), select(0u, 0xFFFFFFFFu, ${N} < 0));`;if(m.storage==="vec2<u32>"&&m.value==="u32")return`${e}[${R}]=vec2<u32>(u32(${N}), 0u);`;if(m.storage==="u32"&&m.value==="vec4<bool>")return`${e}[${R}]=dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(${N}));`;throw new Error(`not supported combination of storage type ${m.storage} and value type ${m.value} yet`)})(),se=R=>(()=>{if(m.storage===m.value)return`${e}[${R}]`;if(m.storage==="vec2<u32>"&&m.value==="i32")return`i32(${e}[${R}].x)`;if(m.storage==="vec2<u32>"&&m.value==="u32")return`u32(${e}[${R}].x)`;if(m.storage==="u32"&&m.value==="vec4<bool>")return`vec4<bool>(bool(${e}[${R}] & 0xFFu), bool(${e}[${R}] & 0xFF00u), bool(${e}[${R}] & 0xFF0000u), bool(${e}[${R}] & 0xFF000000u))`;throw new Error(`not supported combination of storage type ${m.storage} and value type ${m.value} yet`)})(),ue=s<2?"":`
  fn get_${e}ByIndices(indices: ${m.indices}) -> ${h} {
    return ${se(`i2o_${e}(indices)`)};
  }`,V=s<2?"":(()=>{let R=l.map(ee=>`d${ee}: u32`).join(", "),N=l.map(ee=>`d${ee}`).join(", ");return`
  fn get_${e}(${R}) -> ${h} {
    return get_${e}ByIndices(${P(N)});
  }`})(),de=(...R)=>{if(R.length!==s)throw new Error(`indices length must be ${s}`);let N=R.map($).join(",");return s===0?se("0u"):s===1?se(N[0]):(g.get=!0,g.getByIndices=!0,g.indicesToOffset=!0,`get_${e}(${N})`)},oe=R=>s<2?se(R):(g.getByIndices=!0,g.indicesToOffset=!0,`get_${e}ByIndices(${R})`),j=s<2?"":`
  fn set_${e}ByIndices(indices: ${m.indices}, value: ${h}) {
    ${J(`i2o_${e}(indices)`,"value")}
  }`,ie=s<2?"":(()=>{let R=l.map(ee=>`d${ee}: u32`).join(", "),N=l.map(ee=>`d${ee}`).join(", ");return`
  fn set_${e}(${R}, value: ${h}) {
    set_${e}ByIndices(${P(N)}, value);
  }`})();return{impl:()=>{let R=[],N=!1;return g.offsetToIndices&&(R.push(S),N=!0),g.indicesToOffset&&(R.push(I),N=!0),g.broadcastedIndicesToOffset&&(Object.values(X).forEach(ee=>R.push(ee)),N=!0),g.set&&(R.push(ie),N=!0),g.setByIndices&&(R.push(j),N=!0),g.get&&(R.push(V),N=!0),g.getByIndices&&(R.push(ue),N=!0),!n&&N&&R.unshift(`const ${x} = ${m.indices}(${r.join(",")});`,`const ${b} = ${m.indices}(${A.computeStrides(r).join(",")});`),R.join(`
`)},type:m,offsetToIndices:E,indicesToOffset:C,broadcastedIndicesToOffset:Z,indices:P,indicesGet:L,indicesSet:W,set:(...R)=>{if(R.length!==s+1)throw new Error(`indices length must be ${s}`);let N=R[s];if(typeof N!="string")throw new Error("value must be string");let ee=R.slice(0,s).map($).join(",");return s===0?J("0u",N):s===1?J(ee[0],N):(g.set=!0,g.setByIndices=!0,g.indicesToOffset=!0,`set_${e}(${ee}, ${N})`)},setByOffset:J,setByIndices:(R,N)=>s<2?J(R,N):(g.setByIndices=!0,g.indicesToOffset=!0,`set_${e}ByIndices(${R}, ${N});`),get:de,getByOffset:se,getByIndices:oe,usage:i,name:e,strides:b,shape:x,rank:s}},B=(e,t,r,i=1)=>kr(e,t,r,"input",i),H=(e,t,r,i=1)=>kr(e,t,r,"output",i),Ma=(e,t,r,i=1)=>kr(e,t,r,"internal",i),Ws=class{constructor(e,t){this.normalizedDispatchGroup=e,this.limits=t,this.internalVariables=[],this.variables=[],this.uniforms=[],this.variableIndex=0}guardAgainstOutOfBoundsWorkgroupSizes(e){return`if (global_idx >= ${typeof e=="number"?`${e}u`:e}) { return; }`}mainStart(e=qt){let t=typeof e=="number"?e:e[0],r=typeof e=="number"?1:e[1],i=typeof e=="number"?1:e[2];if(t>this.limits.maxComputeWorkgroupSizeX||r>this.limits.maxComputeWorkgroupSizeY||i>this.limits.maxComputeWorkgroupSizeZ)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup size [${this.limits.maxComputeWorkgroupSizeX}, ${this.limits.maxComputeWorkgroupSizeY}, ${this.limits.maxComputeWorkgroupSizeZ}].`);if(t*r*i>this.limits.maxComputeInvocationsPerWorkgroup)throw new Error(`workgroup size [${t}, ${r}, ${i}] exceeds the maximum workgroup invocations ${this.limits.maxComputeInvocationsPerWorkgroup}.`);let a=this.normalizedDispatchGroup[1]===1&&this.normalizedDispatchGroup[2]===1,n=a?`@builtin(global_invocation_id) global_id : vec3<u32>,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(local_invocation_id) local_id : vec3<u32>`:`@builtin(global_invocation_id) global_id : vec3<u32>,
                                             @builtin(local_invocation_id) local_id : vec3<u32>,
    @builtin(local_invocation_index) local_idx : u32,
    @builtin(workgroup_id) workgroup_id : vec3<u32>,
    @builtin(num_workgroups) num_workgroups : vec3<u32>`,s=a?`let global_idx = global_id.x;
         let workgroup_index = workgroup_id.x;`:`let workgroup_index = workgroup_id.z * num_workgroups[0] * num_workgroups[1] +
             workgroup_id.y * num_workgroups[0] + workgroup_id.x;
         let global_idx = workgroup_index * ${t*r*i}u + local_idx;`;return`@compute @workgroup_size(${t}, ${r}, ${i})
  fn main(${n}) {
    ${s}
  `}appendVariableUniforms(e){e.rank!==0&&(e.shape.startsWith("uniforms.")&&this.uniforms.push({name:e.shape.replace("uniforms.",""),type:"u32",length:e.rank}),e.strides.startsWith("uniforms.")&&this.uniforms.push({name:e.strides.replace("uniforms.",""),type:"u32",length:e.rank}))}declareVariable(e,t){if(e.usage==="internal")throw new Error("cannot use internal variable with declareVariable(). use registerInternalVariables() instead.");this.variables.push(e),this.appendVariableUniforms(e);let r=e.usage==="input"?"read":"read_write",i=e.type.storage;return`@group(0) @binding(${t}) var<storage, ${r}> ${e.name}: array<${i}>;`}declareVariables(...e){return e.map(t=>this.declareVariable(t,this.variableIndex++)).join(`
`)}registerInternalVariable(e){if(e.usage!=="internal")throw new Error("cannot use input or output variable with registerInternalVariable(). use declareVariables() instead.");this.internalVariables.push(e),this.appendVariableUniforms(e)}registerInternalVariables(...e){return e.forEach(t=>this.registerInternalVariable(t)),this}registerUniform(e,t,r=1){return this.uniforms.push({name:e,type:t,length:r}),this}registerUniforms(e){return this.uniforms=this.uniforms.concat(e),this}uniformDeclaration(){if(this.uniforms.length===0)return"";let e=[];for(let{name:t,type:r,length:i}of this.uniforms)if(i&&i>4)r==="f16"?e.push(`@align(16) ${t}:array<mat2x4<${r}>, ${Math.ceil(i/8)}>`):e.push(`${t}:array<vec4<${r}>, ${Math.ceil(i/4)}>`);else{let a=i==null||i===1?r:`vec${i}<${r}>`;e.push(`${t}:${a}`)}return`
      struct Uniforms { ${e.join(", ")} };
      @group(0) @binding(${this.variableIndex}) var<uniform> uniforms: Uniforms;`}get additionalImplementations(){return this.uniformDeclaration()+this.variables.map(e=>e.impl()).join(`
`)+this.internalVariables.map(e=>e.impl()).join(`
`)}get variablesInfo(){if(this.uniforms.length===0)return;let e=t=>[12,10,1,6][["u32","f16","f32","i32"].indexOf(t)];return this.uniforms.map(t=>[e(t.type),t.length??1])}},wd=(e,t)=>new Ws(e,t),rr=(e,t)=>{let r=e.length,i=[];for(let a=0;a<r;a++){let n=r-1-a,s=e[n]||1;(t[t.length-1-a]||1)>1&&s===1&&i.unshift(n)}return i}}),qs,Ci,Ls,Vs,js,Me,$d,_d,yt=D(()=>{"use strict";Q(),te(),ve(),re(),qs=e=>{if(!e||e.length!==1)throw new Error("Transpose requires 1 input.")},Ci=(e,t)=>t&&t.length!==e?[...new Array(e).keys()].reverse():t,Ls=(e,t)=>A.sortBasedOnPerm(e,Ci(e.length,t)),Vs=(e,t,r,i)=>{let a=`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`;for(let n=0;n<t;++n)a+=r.indicesSet("a",e[n],`i[${n}]`);return a+="return a;}"},js=(e,t)=>{let r=[],i=[];for(let a=0;a<e.length;++a)e[a]!==1&&r.push(e[a]),e[t[a]]!==1&&i.push(t[a]);return{newShape:r,newPerm:i}},Me=(e,t)=>{let r=e.dataType,i=e.dims.length,a=Ci(i,t),n=Ls(e.dims,a),{newShape:s,newPerm:l}=js(e.dims,a),d=A.areEqual(l,[2,3,1]),p=A.areEqual(l,[3,1,2]),h=s.length===2&&l[0]>l[1]||d||p,u=h?s:e.dims,m=n;h&&(u=d?[s[0],s[1]*s[2]]:p?[s[0]*s[1],s[2]]:s,m=[u[1],u[0]]);let $=B("a",r,u.length),g=H("output",r,m.length),y=16,x;return h?x=b=>`
  ${b.registerUniform("output_size","u32").declareVariables($,g)}
  var<workgroup> tile : array<array<${g.type.value}, ${y+1}>, ${y}>;
  ${b.mainStart([y,y,1])}
    let stride = (uniforms.output_shape[1] - 1) / ${y} + 1;
    let workgroup_id_x = workgroup_index % stride;
    let workgroup_id_y = workgroup_index / stride;
    let input_col = workgroup_id_y * ${y}u + local_id.x;
    let input_row = workgroup_id_x * ${y}u + local_id.y;
    if (input_row < uniforms.a_shape[0] && input_col < uniforms.a_shape[1]) {
      tile[local_id.y][local_id.x] = ${$.getByIndices(`${$.type.indices}(input_row, input_col)`)};
    }
    workgroupBarrier();

    let output_col = workgroup_id_x * ${y}u + local_id.x;
    let output_row = workgroup_id_y * ${y}u + local_id.y;
    if (output_row < uniforms.output_shape[0] && output_col < uniforms.output_shape[1]) {
      ${g.setByIndices(`${g.type.indices}(output_row, output_col)`,"tile[local_id.x][local_id.y]")}
    }
  }`:x=b=>`
  ${b.registerUniform("output_size","u32").declareVariables($,g)}

  ${Vs(a,i,$,g)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${g.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${g.setByOffset("global_idx",$.getByIndices("aIndices"))}
  }`,{name:h?"TransposeShared":"Transpose",shaderCache:{hint:`${t}`,inputDependencies:["rank"]},getRunData:()=>{let b=A.size(n);return{outputs:[{dims:n,dataType:e.dataType}],dispatchGroup:h?{x:Math.ceil(m[1]/y),y:Math.ceil(m[0]/y)}:{x:Math.ceil(b/64)},programUniforms:[{type:12,data:b},...F(u,m)]}},getShaderSource:x}},$d=(e,t)=>{qs(e.inputs),e.compute(Me(e.inputs[0],t.perm))},_d=e=>he({perm:e.perm})}),Fs,Gs,Hs,Ks,Ys,Zs,Qs,Xs,Js,eo,qe,vd,bd,xd,Sd,kd,Ed,Td,Cd,Id,zd,um=D(()=>{"use strict";Q(),te(),re(),Pa(),yt(),Fs={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate * candidate",logSumExp:"bestValue + exp(candidate)",l1:"bestValue + abs(candidate)",l2:"bestValue + candidate * candidate",logSum:"bestValue + candidate"},Gs={max:"select(bestValue, candidate, candidate > bestValue)",min:"select(bestValue, candidate, candidate < bestValue)",mean:"bestValue + candidate",sum:"bestValue + candidate",prod:"bestValue * candidate",sumSquare:"bestValue + candidate",logSumExp:"bestValue + candidate",l1:"bestValue + candidate",l2:"bestValue + candidate",logSum:"bestValue + candidate"},Hs={max:"_A[offset]",min:"_A[offset]",mean:"0",sum:"0",prod:"1",sumSquare:"0",logSumExp:"0",l1:"0",l2:"0",logSum:"0"},Ks={max:"bestValue",min:"bestValue",sum:"bestValue",prod:"bestValue",sumSquare:"bestValue",logSumExp:"log(bestValue)",l1:"bestValue",l2:"sqrt(bestValue)",logSum:"log(bestValue)"},Ys=(e,t)=>{let r=[];for(let i=t-e;i<t;++i)r.push(i);return r},Zs=(e,t)=>{let r=[],i=e.length;for(let n=0;n<i;n++)t.indexOf(n)===-1&&r.push(e[n]);let a=t.map(n=>e[n]);return[r,a]},Qs=(e,t)=>{let r=e.length+t.length,i=[],a=0;for(let n=0;n<r;n++)t.indexOf(n)===-1?i.push(e[a++]):i.push(1);return i},Xs=(e,t)=>{for(let r=0;r<e.length;++r)if(e[e.length-r-1]!==t-1-r)return!1;return!0},Js=(e,t)=>{let r=[];if(!Xs(e,t)){for(let i=0;i<t;++i)e.indexOf(i)===-1&&r.push(i);e.forEach(i=>r.push(i))}return r},eo=(e,t,r,i,a,n,s)=>{let l=r[0].dims,d=A.size(n),p=A.size(s),h=B("_A",r[0].dataType,l),u=H("output",a,n),m=32,$=`
          var<workgroup> aBestValues : array<f32, ${m}>;
       `;return{name:e,shaderCache:t,getShaderSource:g=>`
        ${g.registerUniform("reduceSize","u32").declareVariables(h,u)}
        ${$}
        fn DIV_CEIL(a : u32, b : u32) -> u32 {
          return ((a - 1u) / b + 1u);
         }
         ${g.mainStart(m)}

          let outputIndex = global_idx / ${m};
          let offset = outputIndex * uniforms.reduceSize;

          var bestValue = f32(${Hs[i]});
          let Length = uniforms.reduceSize;
          for (var k = local_idx; k < Length; k = k + ${m}) {
           let candidate = f32(${h.getByOffset("offset + k")});
           bestValue = ${Fs[i]};
          }
          aBestValues[local_idx] = bestValue;
          workgroupBarrier();

         var reduceSize = min(Length, ${m}u);
         for (var currentSize = reduceSize / 2u; reduceSize > 1u;
             currentSize = reduceSize / 2u) {
           let interval = DIV_CEIL(reduceSize, 2u);
           if (local_idx < currentSize) {
            let candidate = aBestValues[local_idx + interval];
            bestValue = ${Gs[i]};
            aBestValues[local_idx] = bestValue;
           }
           reduceSize = interval;
           workgroupBarrier();
         }

         if (local_idx == 0u) {
          ${u.setByOffset("outputIndex",`${i==="mean"?`${u.type.storage}(bestValue / f32(uniforms.reduceSize))`:`${u.type.storage}(${Ks[i]})`}`)};
         }
        }`,getRunData:()=>({outputs:[{dims:n,dataType:a}],dispatchGroup:{x:d},programUniforms:[{type:12,data:p}]})}},qe=(e,t,r,i)=>{let a=e.inputs.length===1?r:la(e.inputs,r),n=a.axes;n.length===0&&!a.noopWithEmptyAxes&&(n=e.inputs[0].dims.map(($,g)=>g));let s=A.normalizeAxes(n,e.inputs[0].dims.length),l=s,d=e.inputs[0],p=Js(l,e.inputs[0].dims.length);p.length>0&&(d=e.compute(Me(e.inputs[0],p),{inputs:[0],outputs:[-1]})[0],l=Ys(l.length,d.dims.length));let[h,u]=Zs(d.dims,l),m=h;a.keepDims&&(m=Qs(h,s)),e.compute(eo(t,{hint:a.cacheKey,inputDependencies:["type"]},[d],i,e.inputs[0].dataType,m,u),{inputs:[d]})},vd=(e,t)=>{qe(e,"ReduceMeanShared",t,"mean")},bd=(e,t)=>{qe(e,"ReduceL1Shared",t,"l1")},xd=(e,t)=>{qe(e,"ReduceL2Shared",t,"l2")},Sd=(e,t)=>{qe(e,"ReduceLogSumExpShared",t,"logSumExp")},kd=(e,t)=>{qe(e,"ReduceMaxShared",t,"max")},Ed=(e,t)=>{qe(e,"ReduceMinShared",t,"min")},Td=(e,t)=>{qe(e,"ReduceProdShared",t,"prod")},Cd=(e,t)=>{qe(e,"ReduceSumShared",t,"sum")},Id=(e,t)=>{qe(e,"ReduceSumSquareShared",t,"sumSquare")},zd=(e,t)=>{qe(e,"ReduceLogSumShared",t,"logSum")}}),Le,to,Ur,la,Ve,ro,io,ao,no,so,oo,uo,lo,po,co,je,Ad,Od,Rd,Bd,Md,Pd,Dd,Nd,Ud,Wd,Pa=D(()=>{"use strict";Q(),te(),ve(),re(),um(),Le=e=>{if(!e||e.length===0||e.length>2)throw new Error("Reduce op requires 1 or 2 inputs.");if(e.length===2&&e[1].dims.length!==1)throw new Error("Invalid axes input dims.")},to=e=>["","",`var value = ${e.getByIndices("input_indices")};`,""],Ur=(e,t,r,i,a,n,s=!1,l=!1)=>{let d=[],p=r[0].dims,h=p.length,u=A.normalizeAxes(a,h),m=!l&&u.length===0;p.forEach((y,x)=>{m||u.indexOf(x)>=0?s&&d.push(1):d.push(y)});let $=d.length,g=A.size(d);return{name:e,shaderCache:t,getShaderSource:y=>{let x=[],b=B("_A",r[0].dataType,h),_=H("output",n,$),S=i(b,_,u),E=S[2];for(let T=0,I=0;T<h;T++)m||u.indexOf(T)>=0?(s&&I++,E=`for(var j${T}: u32 = 0; j${T} < ${p[T]}; j${T}++) {
                  ${S[2].includes("last_index")?`let last_index = j${T};`:""}
                  ${b.indicesSet("input_indices",T,`j${T}`)}
                  ${E}
                }`):(x.push(`${b.indicesSet("input_indices",T,_.indicesGet("output_indices",I))};`),I++);return`

        ${y.registerUniform("output_size","u32").declareVariables(b,_)}

        ${y.mainStart()}
          ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          var input_indices: ${b.type.indices};
          let output_indices = ${_.offsetToIndices("global_idx")};

          ${x.join(`
`)}
          ${S[0]}       // init ops for reduce max/min
          ${S[1]}
          ${E}
          ${S[3]}
          ${S.length===4?_.setByOffset("global_idx","value"):S.slice(4).join(`
`)}
        }`},getRunData:()=>({outputs:[{dims:d,dataType:n}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:[{type:12,data:g},...F(p,d)]})}},la=(e,t)=>{let r=[];return e[1].dims[0]>0&&e[1].getBigInt64Array().forEach(i=>r.push(Number(i))),he({axes:r,keepDims:t.keepDims,noopWithEmptyAxes:t.noopWithEmptyAxes})},Ve=(e,t,r,i)=>{let a=e.inputs,n=a.length===1?r:la(a,r);e.compute(Ur(t,{hint:n.cacheKey,inputDependencies:["rank"]},[a[0]],n.noopWithEmptyAxes&&n.axes.length===0?to:i,n.axes,a[0].dataType,n.keepDims,n.noopWithEmptyAxes),{inputs:[0]})},ro=(e,t)=>{Le(e.inputs),Ve(e,"ReduceLogSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,"value = log(value);"])},io=(e,t)=>{Le(e.inputs),Ve(e,"ReduceL1",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += abs(${r.getByIndices("input_indices")});`,""])},ao=(e,t)=>{Le(e.inputs),Ve(e,"ReduceL2",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += (t * t);`,"value = sqrt(value);"])},no=(e,t)=>{Le(e.inputs),Ve(e,"ReduceLogSumExp",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += exp(${r.getByIndices("input_indices")});`,"value = log(value);"])},so=(e,t)=>{Le(e.inputs),Ve(e,"ReduceMax",t,(r,i,a)=>{let n=[];for(let s=0;s<r.rank;s++)(a.indexOf(s)>=0||a.length===0)&&n.push(r.indicesSet("input_indices",s,0));return[`${n.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = max(value, ${r.getByIndices("input_indices")});`,""]})},oo=(e,t)=>{Le(e.inputs),Ve(e,"ReduceMean",t,(r,i,a)=>{let n=1;for(let s=0;s<r.rank;s++)(a.indexOf(s)>=0||a.length===0)&&(n*=e.inputs[0].dims[s]);return["var sum = f32(0);","",`sum += f32(${r.getByIndices("input_indices")});`,`let value = ${i.type.value}(sum / ${n});`]})},uo=(e,t)=>{Le(e.inputs),Ve(e,"ReduceMin",t,(r,i,a)=>{let n=[];for(let s=0;s<r.rank;s++)(a.indexOf(s)>=0||a.length===0)&&n.push(`input_indices[${s}] = 0;`);return[`${n.join(`
`)}`,`var value = ${r.getByIndices("input_indices")};`,`value = min(value, ${r.getByIndices("input_indices")});`,""]})},lo=(e,t)=>{Le(e.inputs),Ve(e,"ReduceProd",t,(r,i)=>[`var value = ${i.type.storage}(1);`,"",`value *= ${r.getByIndices("input_indices")};`,""])},po=(e,t)=>{Le(e.inputs),Ve(e,"ReduceSum",t,(r,i)=>[`var value = ${i.type.storage}(0);`,"",`value += ${r.getByIndices("input_indices")};`,""])},co=(e,t)=>{Le(e.inputs),Ve(e,"ReduceSumSquare",t,(r,i)=>[`var t = ${i.type.value}(0); var value = ${i.type.value}(0);`,"",`t = ${r.getByIndices("input_indices")}; value += t * t;`,""])},je=(e,t,r)=>{if(t.length===0)return r;let i=1,a=1;for(let n=0;n<t.length;n++)t.indexOf(n)===-1?i*=e[n]:a*=e[n];return a<32&&i>1024},Ad=(e,t)=>{je(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?oo(e,t):vd(e,t)},Od=(e,t)=>{je(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?io(e,t):bd(e,t)},Rd=(e,t)=>{je(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ao(e,t):xd(e,t)},Bd=(e,t)=>{je(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?no(e,t):Sd(e,t)},Md=(e,t)=>{je(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?so(e,t):kd(e,t)},Pd=(e,t)=>{je(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?uo(e,t):Ed(e,t)},Dd=(e,t)=>{je(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?lo(e,t):Td(e,t)},Nd=(e,t)=>{je(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?po(e,t):Cd(e,t)},Ud=(e,t)=>{je(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?co(e,t):Id(e,t)},Wd=(e,t)=>{je(e.inputs[0].dims,t.axes,t.noopWithEmptyAxes)?ro(e,t):zd(e,t)}}),Ii,qd,Ld,da,lm=D(()=>{"use strict";Q(),ve(),Pa(),Ii=e=>{if(!e||e.length===0||e.length>2)throw new Error("ArgMinMaxOp op requires 1 or 2 inputs.");if(e[0].dataType!==1)throw new Error("Invalid input type.")},qd=(e,t)=>{Ii(e.inputs);let r=(i,a,n)=>{let s=[];for(let l=0;l<i.rank;l++)(n.indexOf(l)>=0||n.length===0)&&s.push(`input_indices[${l}] = 0;`);return[`${s.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?"<=":"<"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",a.setByOffset("global_idx","best_index")]};e.compute(Ur("ArgMin",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},Ld=(e,t)=>{Ii(e.inputs);let r=(i,a,n)=>{let s=[];for(let l=0;l<i.rank;l++)(n.indexOf(l)>=0||n.length===0)&&s.push(`input_indices[${l}] = 0;`);return[`${s.join(`
`)}`,`var value = ${i.getByIndices("input_indices")};
var best_index : i32 = 0;`,`if (${i.getByIndices("input_indices")} ${t.selectLastIndex>0?">=":">"} value) {
         value = ${i.getByIndices("input_indices")};
         best_index = i32(last_index);
       }`,"",a.setByOffset("global_idx","best_index")]};e.compute(Ur("argMax",{hint:t.cacheKey,inputDependencies:["rank"]},[e.inputs[0]],r,[t.axis],7,t.keepDims),{inputs:[0]})},da=e=>he(e)}),ho,fo,mo,go,ir,yo,Vd,Da=D(()=>{"use strict";Q(),te(),Ba(),re(),ho=(e,t)=>{let r=e[0],i=e[1],a=e[2],n=e[3],s=e[4],l=e[5];if(s&&l)throw new Error("Attention cannot have both past and attention_bias");if(r.dims.length!==3)throw new Error('Input "input" must have 3 dimensions');let d=r.dims[0],p=r.dims[1],h=r.dims[2];if(a.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimensions');if(i.dims.length!==2)throw new Error('Input "weights" is expected to have 2 dimensions');if(i.dims[0]!==h)throw new Error("Input 1 dimension 0 should have same length as dimension 2 of input 0");if(a.dims[0]!==i.dims[1])throw new Error('Input "bias" dimension 0 should have same length as dimension 1 of input "weights"');let u=a.dims[0]/3,m=u,$=m;if(t.qkvHiddenSizes.length>0){if(t.qkvHiddenSizes.length!==3)throw new Error("qkv_hidden_sizes attribute should have 3 elements");for(let S of t.qkvHiddenSizes)if(S%t.numHeads!==0)throw new Error("qkv_hidden_sizes should be divisible by num_heads");u=t.qkvHiddenSizes[0],m=t.qkvHiddenSizes[1],$=t.qkvHiddenSizes[2]}let g=p;if(u!==m)throw new Error("qkv_hidden_sizes first element should be same as the second");if(a.dims[0]!==u+m+$)throw new Error('Input "bias" dimension 0 should have same length as sum of Q/K/V hidden sizes');let y=0;if(s){if(m!==$)throw new Error('Input "past" expect k_hidden_size == v_hidden_size');if(s.dims.length!==5)throw new Error('Input "past" must have 5 dimensions');if(s.dims[0]!==2)throw new Error('Input "past" first dimension must be 2');if(s.dims[1]!==d)throw new Error('Input "past" second dimension must be batch_size');if(s.dims[2]!==t.numHeads)throw new Error('Input "past" third dimension must be num_heads');if(s.dims[4]!==m/t.numHeads)throw new Error('Input "past" fifth dimension must be k_hidden_size / num_heads');t.pastPresentShareBuffer||(y=s.dims[3])}let x=g+y,b=-1,_=0;if(n)throw new Error("Mask not supported");if(s)throw new Error("past is not supported");if(l){if(l.dims.length!==4)throw new Error('Input "attention_bias" must have 4 dimensions');if(l.dims[0]!==d||l.dims[1]!==t.numHeads||l.dims[2]!==p||l.dims[3]!==x)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:d,sequenceLength:p,pastSequenceLength:y,kvSequenceLength:g,totalSequenceLength:x,maxSequenceLength:b,inputHiddenSize:h,hiddenSize:u,vHiddenSize:$,headSize:Math.floor(u/t.numHeads),vHeadSize:Math.floor($/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:_,scale:t.scale,broadcastResPosBias:!1,passPastInKv:!1,qkvFormat:1}},fo=(e,t,r)=>{let i=_e(r),a=64,n=r/i;n<a&&(a=32);let s=Math.ceil(r/i/a),l=[{type:1,data:1/r},{type:12,data:n},{type:12,data:s}],d=xe(e.dataType,i),p=ze(1,i),h=["type"],u=m=>{let $=H("x",e.dataType,e.dims,i),g=ze(e.dataType),y=[{name:"d_inv",type:"f32"},{name:"d_comp",type:"u32"},{name:"elements_per_thread",type:"u32"}];return`
  var<workgroup> thread_max: array<f32, ${a}>;
  var<workgroup> thread_sum: array<f32, ${a}>;
  ${m.registerUniforms(y).declareVariables($)}
  ${m.mainStart([a,1,1])}
    let local_offset = local_idx * uniforms.elements_per_thread;
    let offset = (global_idx / ${a}) * uniforms.d_comp + local_offset;

    var thread_max_vector = ${p}(-3.402823e+38f);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < uniforms.d_comp; i++) {
      thread_max_vector = max(${p}(x[offset + i]), thread_max_vector);
    }
    thread_max[local_idx] = ${(()=>{switch(i){case 1:return"thread_max_vector";case 2:return"max(thread_max_vector.x, thread_max_vector.y)";case 4:return"max(max(thread_max_vector.x, thread_max_vector.y), max(thread_max_vector.z, thread_max_vector.w))";default:throw new Error(`Unsupported components: ${i}`)}})()};
    workgroupBarrier();

    var max_value =  f32(-3.402823e+38f);
    for (var i = 0u; i < ${a}; i++) {
      max_value = max(thread_max[i], max_value);
    }

    var sum_vector = ${p}(0);
    for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < uniforms.d_comp; i++) {
      sum_vector += exp(${p}(x[offset + i]) - max_value);
    }
    thread_sum[local_idx] = ${(()=>{switch(i){case 1:return"sum_vector";case 2:return"sum_vector.x + sum_vector.y";case 4:return"sum_vector.x + sum_vector.y + sum_vector.z + sum_vector.w";default:throw new Error(`Unsupported components: ${i}`)}})()};
    workgroupBarrier();

    var sum: f32 = 0;
    for (var i = 0u; i < ${a}; i++) {
      sum += thread_sum[i];
    }

    if (sum == 0) {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < uniforms.d_comp; i++) {
        x[offset + i] = ${$.type.value}(${g}(uniforms.d_inv));
      }
    } else {
      for (var i: u32 = 0; i < uniforms.elements_per_thread && i + local_offset < uniforms.d_comp; i++) {
        var f32input = ${p}(x[offset + i]);
        x[offset + i] = ${$.type.value}(exp(f32input - max_value) / sum);
      }
    }
  }`};return{name:"AttentionProbsSoftmax",shaderCache:{hint:`${a};${d};${i}`,inputDependencies:h},getShaderSource:u,getRunData:()=>({outputs:[],dispatchGroup:{x:t},programUniforms:l})}},mo=(e,t,r,i,a,n,s,l)=>{let d=l+n.kvSequenceLength,p=[n.batchSize,n.numHeads,n.sequenceLength,d],h=n.kvNumHeads===void 0&&e>1&&i,u=h?[n.batchSize,n.numHeads,d,n.headSize]:void 0,m=s.scale===0?1/Math.sqrt(n.headSize):s.scale,$=_e(n.headSize),g=n.headSize/$,y=12,x={x:Math.ceil(d/y),y:Math.ceil(n.sequenceLength/y),z:n.batchSize*n.numHeads},b=[{type:12,data:n.sequenceLength},{type:12,data:g},{type:12,data:d},{type:12,data:n.numHeads},{type:1,data:m},{type:12,data:l},{type:12,data:n.kvSequenceLength}],_=h&&i&&A.size(i.dims)>0,S=["type","type"];_&&S.push("type"),a&&S.push("type");let E=[{dims:p,dataType:t.dataType,gpuDataType:0}];h&&E.push({dims:u,dataType:t.dataType,gpuDataType:0});let T=I=>{let C=B("q",t.dataType,t.dims,$),P=B("key",r.dataType,r.dims,$),L=[C,P];if(_){let se=B("past_key",i.dataType,i.dims,$);L.push(se)}a&&L.push(B("attention_bias",a.dataType,a.dims));let W=H("output",t.dataType,p),X=[W];h&&X.push(H("present_key",t.dataType,u,$));let Z=ze(1,$),J=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"alpha",type:"f32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"}];return`
  const TILE_SIZE = ${y}u;

  var<workgroup> tileQ: array<${C.type.storage}, ${y*y}>;
  var<workgroup> tileK: array<${C.type.storage}, ${y*y}>;
  ${I.registerUniforms(J).declareVariables(...L,...X)}
  ${I.mainStart([y,y,1])}
    // x holds the N and y holds the M
    let headIdx = workgroup_id.z;
    let m = workgroup_id.y * TILE_SIZE;
    let n = workgroup_id.x * TILE_SIZE;
    let qOffset = uniforms.M * uniforms.K * headIdx + m * uniforms.K;
    ${_&&h?`
    let kOffset = uniforms.kv_sequence_length * uniforms.K * headIdx;
    let pastKeyOffset = uniforms.past_sequence_length * uniforms.K * headIdx;`:`
    let kOffset = uniforms.N * uniforms.K * headIdx + n * uniforms.K;`}
    ${h?"let presentKeyOffset = headIdx * uniforms.N * uniforms.K;":""}
    var value = ${Z}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (global_id.y < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = q[qOffset + local_id.y * uniforms.K + w + local_id.x];
      }
      if (n + local_id.y < uniforms.N && w + local_id.x < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
      ${_&&h?`
              if (n + local_id.y < uniforms.past_sequence_length) {
                tileK[idx] = past_key[pastKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x];
              } else {
                tileK[idx] =
                         key[kOffset + (n + local_id.y - uniforms.past_sequence_length) * uniforms.K + w + local_id.x];
              }`:"tileK[idx] = key[kOffset + local_id.y * uniforms.K + w + local_id.x];"}
      ${h?"present_key[presentKeyOffset + (n + local_id.y) * uniforms.K + w + local_id.x] = tileK[idx];":""}
      }
      workgroupBarrier();

      for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
        value += ${Z}(tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * local_id.x + k]);
      }

      workgroupBarrier();
    }

    let headOffset = headIdx * uniforms.M * uniforms.N;
    if (global_id.y < uniforms.M && global_id.x < uniforms.N) {
      let outputIdx = headOffset + global_id.y * uniforms.N + global_id.x;
      var sum: f32 = ${(()=>{switch($){case 1:return"value";case 2:return"value.x + value.y";case 4:return"value.x + value.y + value.z + value.w";default:throw new Error(`Unsupported components: ${$}`)}})()};
        output[outputIdx] = ${W.type.value} (sum * uniforms.alpha) + ${a?"attention_bias[outputIdx]":"0.0"};
    }
  }`};return{name:"AttentionProbs",shaderCache:{hint:`${$};${a!==void 0};${i!==void 0};${e}`,inputDependencies:S},getRunData:()=>({outputs:E,dispatchGroup:x,programUniforms:b}),getShaderSource:T}},go=(e,t,r,i,a,n)=>{let s=n+a.kvSequenceLength,l=a.nReps?a.nReps:1,d=a.vHiddenSize*l,p=a.kvNumHeads==null&&e>1&&i,h=p?[a.batchSize,a.numHeads,s,a.headSize]:void 0,u=[a.batchSize,a.sequenceLength,d],m=12,$={x:Math.ceil(a.vHeadSize/m),y:Math.ceil(a.sequenceLength/m),z:a.batchSize*a.numHeads},g=[{type:12,data:a.sequenceLength},{type:12,data:s},{type:12,data:a.vHeadSize},{type:12,data:a.numHeads},{type:12,data:d},{type:12,data:n},{type:12,data:a.kvSequenceLength}],y=p&&i&&A.size(i.dims)>0,x=["type","type"];y&&x.push("type");let b=[{dims:u,dataType:t.dataType,gpuDataType:0}];p&&b.push({dims:h,dataType:t.dataType,gpuDataType:0});let _=S=>{let E=B("probs",t.dataType,t.dims),T=B("v",r.dataType,r.dims),I=[E,T];y&&I.push(B("past_value",i.dataType,i.dims));let C=[H("output",t.dataType,u)];p&&C.push(H("present_value",t.dataType,h));let P=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"v_hidden_size",type:"u32"},{name:"past_sequence_length",type:"u32"},{name:"kv_sequence_length",type:"u32"}];return`
  const TILE_SIZE = ${m}u;
  var<workgroup> tileQ: array<${E.type.value}, ${m*m}>;
  var<workgroup> tileK: array<${E.type.value}, ${m*m}>;
  ${S.registerUniforms(P).declareVariables(...I,...C)}
  ${S.mainStart([m,m,1])}
   let headIdx = workgroup_id.z;
   let m = global_id.y;
   let n = global_id.x;

   let offsetA = headIdx * (uniforms.M * uniforms.K) + m * uniforms.K;
   ${y&&p?`
    let pastValueOffset = headIdx * uniforms.N * uniforms.past_sequence_length + n;
    let vOffset = headIdx * uniforms.N * uniforms.kv_sequence_length + n;
      `:`
   let offsetB = headIdx * uniforms.N * uniforms.K + n;
            `}
    ${p?"let presentValueOffset = headIdx * uniforms.N * uniforms.K + n;":""}
   var value = ${E.type.storage}(0);
   for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileQ[TILE_SIZE * local_id.y + local_id.x] = probs[offsetA + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        var idx = TILE_SIZE * local_id.y + local_id.x;
        ${y&&p?`
        if (w + local_id.y < uniforms.past_sequence_length) {
          tileK[idx] = past_value[pastValueOffset + (w + local_id.y) * uniforms.N];
        } else {
          tileK[idx] = v[vOffset + (w + local_id.y - uniforms.past_sequence_length) * uniforms.N];
        }
      `:`
        tileK[idx] = v[offsetB + (w + local_id.y) * uniforms.N];
      `}
        ${p?"present_value[presentValueOffset + (w + local_id.y) * uniforms.N] = tileK[idx];":""}
      }
     workgroupBarrier();
     for (var k: u32 = 0u; k < TILE_SIZE && w+k < uniforms.K; k++) {
       value += tileQ[TILE_SIZE * local_id.y + k] * tileK[TILE_SIZE * k + local_id.x];
     }
     workgroupBarrier();
   }

   // we need to transpose output from BNSH_v to BSND_v
   let batchIdx = workgroup_id.z / uniforms.num_heads;
   let currentBatchHeadNumber = workgroup_id.z % uniforms.num_heads;
   if (m < uniforms.M && n < uniforms.N) {
     let outputIdx = batchIdx * uniforms.M * uniforms.v_hidden_size + m * uniforms.v_hidden_size
       + currentBatchHeadNumber * uniforms.N + n;
     output[outputIdx] = value;
   }
  }`};return{name:"AttentionScore",shaderCache:{hint:`${i!==void 0};${e}`,inputDependencies:x},getRunData:()=>({outputs:b,dispatchGroup:$,programUniforms:g}),getShaderSource:_}},ir=(e,t,r,i,a,n,s,l,d,p,h)=>{let u=Math.min(e.outputCount,1+(s?1:0)+(l?1:0)),m=p.kvNumHeads!==void 0||u>1?p.pastSequenceLength:0,$=m+p.kvSequenceLength,g=d&&A.size(d.dims)>0?d:void 0,y=[t,r];p.kvNumHeads===void 0&&u>1&&s&&A.size(s.dims)>0&&y.push(s),g&&y.push(g);let x=e.compute(mo(u,t,r,s,g,p,h,m),{inputs:y,outputs:p.kvNumHeads===void 0&&u>1?[-1,1]:[-1]})[0];e.compute(fo(x,p.batchSize*p.numHeads*p.sequenceLength,$),{inputs:[x],outputs:[]});let b=[x,i];p.kvNumHeads===void 0&&u>1&&l&&A.size(l.dims)>0&&b.push(l),e.compute(go(u,x,i,l,p,m),{inputs:b,outputs:p.kvNumHeads===void 0&&u>1?[0,2]:[0]})},yo=(e,t)=>{let r=[t.batchSize,t.numHeads,t.sequenceLength,t.headSize],i=t.sequenceLength,a=t.inputHiddenSize,n=t.headSize,s=12,l={x:Math.ceil(t.headSize/s),y:Math.ceil(t.sequenceLength/s),z:t.batchSize*t.numHeads},d=[e.inputs[0],e.inputs[1],e.inputs[2]],p=[{type:12,data:i},{type:12,data:a},{type:12,data:n},{type:12,data:t.numHeads},{type:12,data:t.headSize},{type:12,data:t.hiddenSize},{type:12,data:t.hiddenSize+t.hiddenSize+t.vHiddenSize}],h=u=>{let m=H("output_q",d[0].dataType,r),$=H("output_k",d[0].dataType,r),g=H("output_v",d[0].dataType,r),y=B("input",d[0].dataType,d[0].dims),x=B("weight",d[1].dataType,d[1].dims),b=B("bias",d[2].dataType,d[2].dims),_=y.type.storage,S=[{name:"M",type:"u32"},{name:"K",type:"u32"},{name:"N",type:"u32"},{name:"num_heads",type:"u32"},{name:"head_size",type:"u32"},{name:"hidden_size",type:"u32"},{name:"ldb",type:"u32"}];return`
  const TILE_SIZE = ${s}u;
  var<workgroup> tileInput: array<${_}, ${s*s}>;
  var<workgroup> tileWeightQ: array<${_}, ${s*s}>;
  var<workgroup> tileWeightK: array<${_}, ${s*s}>;
  var<workgroup> tileWeightV: array<${_}, ${s*s}>;
  ${u.registerUniforms(S).declareVariables(y,x,b,m,$,g)}
  ${u.mainStart([s,s,1])}
    let batchIndex = workgroup_id.z / uniforms.num_heads;
    let headNumber = workgroup_id.z % uniforms.num_heads;
    let m = global_id.y;
    let n = global_id.x;

    let inputOffset = batchIndex * (uniforms.M * uniforms.K) + m * uniforms.K;
    let biasOffsetQ = headNumber * uniforms.head_size;
    let biasOffsetK = uniforms.hidden_size + biasOffsetQ;
    let biasOffsetV = uniforms.hidden_size + biasOffsetK;

    var valueQ = ${_}(0);
    var valueK = ${_}(0);
    var valueV = ${_}(0);
    for (var w: u32 = 0u; w < uniforms.K; w += TILE_SIZE) {
      if (m < uniforms.M && w + local_id.x < uniforms.K) {
        tileInput[TILE_SIZE * local_id.y + local_id.x] = input[inputOffset + w + local_id.x];
      }
      if (n < uniforms.N && w + local_id.y < uniforms.K) {
        let offset = n + (w + local_id.y) * uniforms.ldb;
        tileWeightQ[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetQ + offset];
        tileWeightK[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetK + offset];
        tileWeightV[TILE_SIZE * local_id.y + local_id.x] = weight[biasOffsetV + offset];
      }
      workgroupBarrier();
      for (var k: u32 = 0u; k<TILE_SIZE && w+k < uniforms.K; k++) {
        let inputTileOffset = TILE_SIZE * local_id.y + k;
        let weightTileOffset = TILE_SIZE * k + local_id.x;
        valueQ += tileInput[inputTileOffset] * tileWeightQ[weightTileOffset];
        valueK += tileInput[inputTileOffset] * tileWeightK[weightTileOffset];
        valueV += tileInput[inputTileOffset] * tileWeightV[weightTileOffset];
      }

      workgroupBarrier();
    }

    let headOffset = (m * uniforms.N + n) % uniforms.head_size;
    valueQ += bias[headOffset + biasOffsetQ];
    valueK += bias[headOffset + biasOffsetK];
    valueV += bias[headOffset + biasOffsetV];

    let offset = workgroup_id.z * uniforms.M * uniforms.N;
    if (m < uniforms.M && n < uniforms.N) {
      let outputIdx = offset + m * uniforms.N + n;
      output_q[outputIdx] = valueQ;
      output_k[outputIdx] = valueK;
      output_v[outputIdx] = valueV;
    }
  }`};return e.compute({name:"AttentionPrepare",shaderCache:{inputDependencies:["type","type","type"]},getRunData:()=>({outputs:[{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0},{dims:r,dataType:e.inputs[0].dataType,gpuDataType:0}],dispatchGroup:l,programUniforms:p}),getShaderSource:h},{inputs:d,outputs:[-1,-1,-1]})},Vd=(e,t)=>{let r=ho(e.inputs,t),[i,a,n]=yo(e,r);return ir(e,i,a,n,e.inputs[4],void 0,void 0,void 0,e.inputs[5],r,t)}}),wo,$o,_o,jd,dm=D(()=>{"use strict";He(),Q(),te(),ve(),re(),wo=(e,t)=>{if(!e||e.length!==5)throw new Error("BatchNormalization requires 5 inputs");let r=(i,a,n)=>{let s=a.length;if(s!==i.length)throw new Error(`${n}: num dimensions != ${s}`);a.forEach((l,d)=>{if(l!==i[d])throw new Error(`${n}: dim[${d}] do not match`)})};if(e[0].dims.length>1){let i=t.format==="NHWC"?t.spatial?e[0].dims.slice(-1):e[0].dims.slice(-1).concat(e[0].dims.slice(1,e[0].dims.length-1)):e[0].dims.slice(1,t.spatial?2:void 0);r(e[1].dims,i,"Invalid input scale"),r(e[2].dims,i,"Invalid input B"),r(e[3].dims,i,"Invalid input mean"),r(e[4].dims,i,"Invalid input var")}else r(e[1].dims,[1],"Invalid input scale"),r(e[2].dims,[1],"Invalid input B"),r(e[3].dims,[1],"Invalid input mean"),r(e[4].dims,[1],"Invalid input var")},$o=(e,t)=>{let{epsilon:r,spatial:i,format:a}=t,n=e[0].dims,s=i?_e(n[n.length-1]):1,l=a==="NHWC"&&n.length>1?s:1,d=A.size(n)/s,p=i,h=p?n.length:n,u=B("x",e[0].dataType,e[0].dims,s),m=B("scale",e[1].dataType,e[1].dims,l),$=B("bias",e[2].dataType,e[2].dims,l),g=B("inputMean",e[3].dataType,e[3].dims,l),y=B("inputVar",e[4].dataType,e[4].dims,l),x=H("y",e[0].dataType,h,s),b=()=>{let S="";if(i)S=`let cOffset = ${n.length===1?"0u":a==="NHWC"?`outputIndices[${n.length-1}] / ${s}`:"outputIndices[1]"};`;else if(a==="NCHW")S=`
            ${x.indicesSet("outputIndices","0","0")}
            let cOffset = ${x.indicesToOffset("outputIndices")};`;else{S=`var cIndices = ${m.type.indices}(0);
                       cIndices[0] = outputIndices[${n.length-1}];`;for(let E=1;E<m.rank;E++)S+=`cIndices[${E}] = outputIndices[${E}];`;S+=`let cOffset = ${m.indicesToOffset("cIndices")};`}return S},_=S=>`
  const epsilon = ${r};
  ${S.registerUniform("outputSize","u32").declareVariables(u,m,$,g,y,x)}
  ${S.mainStart()}
  ${S.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
    var outputIndices = ${x.offsetToIndices(`global_idx * ${s}`)};
    ${b()}
    let scale = ${m.getByOffset("cOffset")};
    let bias = ${$.getByOffset("cOffset")};
    let inputMean = ${g.getByOffset("cOffset")};
    let inputVar = ${y.getByOffset("cOffset")};
    let x = ${u.getByOffset("global_idx")};
    let value = (x - inputMean) * inverseSqrt(inputVar + epsilon) * scale + bias;
    ${x.setByOffset("global_idx","value")}
  }`;return{name:"BatchNormalization",shaderCache:{hint:`${t.epsilon}_${t.format}_${i}_${s}`,inputDependencies:p?["rank","type","type","type","type"]:void 0},getShaderSource:_,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p?[{type:12,data:d},...F(n)]:[{type:12,data:d}]})}},_o=e=>he(e),jd=(e,t)=>{let{inputs:r,outputCount:i}=e,a=_o({...t,outputCount:i});if(ge.webgpu.validateInputContent&&wo(r,a),t.trainingMode)throw new Error("BatchNormalization trainingMode is not supported yet.");e.compute($o(r,a))}}),vo,bo,Fd,pm=D(()=>{"use strict";te(),re(),vo=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![320,640,1280].includes(e[0].dims[2]))throw new Error("number of channels should be 320, 640 or 1280");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},bo=e=>{let t=e[0].dims,r=e[0].dims[2],i=A.size(t)/4,a=e[0].dataType,n=B("input",a,t,4),s=B("bias",a,[r],4),l=B("residual",a,t,4),d=H("output",a,t,4);return{name:"BiasAdd",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(i/64)}}),getShaderSource:p=>`
  const channels = ${r}u / 4;
  ${p.declareVariables(n,s,l,d)}

  ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes(i)}
    let value = ${n.getByOffset("global_idx")}
      + ${s.getByOffset("global_idx % channels")} + ${l.getByOffset("global_idx")};
    ${d.setByOffset("global_idx","value")}
  }`}},Fd=e=>{vo(e.inputs),e.compute(bo(e.inputs))}}),xo,le,Gd,Hd,Kd,Yd,Zd,Qd,Xd,Jd,ep,So,tp,rp,ip,ap,er,np,Rr,sp,op,up,lp,dp,pp,cp,hp,fp,mp,gp,yp,wp,$p,_p,vp,zi,bp,pa,ca,xp,Sp,kp,ko,Eo,Ep,Na=D(()=>{"use strict";Q(),te(),ve(),re(),xo=(e,t,r,i,a,n,s)=>{let l=Math.ceil(t/4),d="";typeof a=="string"?d=`${a}(a)`:d=a("a");let p=B("inputData",r,[l],4),h=H("outputData",i,[l],4),u=[{name:"vec_size",type:"u32"}];return s&&u.push(...s),`
      ${e.registerUniforms(u).declareVariables(p,h)}

  ${n??""}

  ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}

    let a = ${p.getByOffset("global_idx")};
    ${h.setByOffset("global_idx",d)}
  }`},le=(e,t,r,i,a,n=e.dataType,s,l)=>{let d=[{type:12,data:Math.ceil(A.size(e.dims)/4)}];return s&&d.push(...s),{name:t,shaderCache:{hint:a,inputDependencies:["type"]},getShaderSource:p=>xo(p,A.size(e.dims),e.dataType,n,r,i,l),getRunData:p=>({outputs:[{dims:e.dims,dataType:n}],dispatchGroup:{x:Math.ceil(A.size(p[0].dims)/64/4)},programUniforms:d})}},Gd=e=>{e.compute(le(e.inputs[0],"Abs","abs"))},Hd=e=>{e.compute(le(e.inputs[0],"Acos","acos"))},Kd=e=>{e.compute(le(e.inputs[0],"Acosh","acosh"))},Yd=e=>{e.compute(le(e.inputs[0],"Asin","asin"))},Zd=e=>{e.compute(le(e.inputs[0],"Asinh","asinh"))},Qd=e=>{e.compute(le(e.inputs[0],"Atan","atan"))},Xd=e=>{e.compute(le(e.inputs[0],"Atanh","atanh"))},Jd=e=>he(e),ep=(e,t)=>{let r;switch(t.to){case 10:r="vec4<f16>";break;case 1:r="vec4<f32>";break;case 12:r="vec4<u32>";break;case 6:r="vec4<i32>";break;case 9:r="vec4<bool>";break;default:throw new RangeError(`not supported type (specified in attribute 'to' from 'Cast' operator): ${t.to}`)}e.compute(le(e.inputs[0],"Cast",r,void 0,t.cacheKey,t.to))},So=e=>{let t,r,i=e.length>=2&&e[1].data!==0,a=e.length>=3&&e[2].data!==0;switch(e[0].dataType){case 1:t=i?e[1].getFloat32Array()[0]:-34028234663852886e22,r=a?e[2].getFloat32Array()[0]:34028234663852886e22;break;case 10:t=i?e[1].getUint16Array()[0]:64511,r=a?e[2].getUint16Array()[0]:31743;break;default:throw new Error("Unsupport data type")}return he({min:t,max:r})},tp=(e,t)=>{let r=t||So(e.inputs),i=ze(e.inputs[0].dataType);e.compute(le(e.inputs[0],"Clip",a=>`clamp(${a}, vec4<${i}>(uniforms.min), vec4<${i}>(uniforms.max))`,void 0,r.cacheKey,void 0,[{type:e.inputs[0].dataType,data:r.min},{type:e.inputs[0].dataType,data:r.max}],[{name:"min",type:i},{name:"max",type:i}]),{inputs:[0]})},rp=e=>{e.compute(le(e.inputs[0],"Ceil","ceil"))},ip=e=>{e.compute(le(e.inputs[0],"Cos","cos"))},ap=e=>{e.compute(le(e.inputs[0],"Cosh","cosh"))},er=e=>he(e),np=(e,t)=>{let r=ze(e.inputs[0].dataType);e.compute(le(e.inputs[0],"Elu",i=>`elu_vf32(${i})`,`
  const elu_alpha_ = ${r}(${t.alpha});

  fn elu_f32(a: ${r}) -> ${r} {
  return select((exp(a) - 1.0) * elu_alpha_, a, a >= 0.0);
  }

  fn elu_vf32(v: vec4<${r}>) -> vec4<${r}> {
  return vec4(elu_f32(v.x), elu_f32(v.y), elu_f32(v.z), elu_f32(v.w));
  }`,t.cacheKey))},Rr=(e="f32")=>`
const r0: ${e} = 0.3275911;
const r1: ${e} = 0.254829592;
const r2: ${e} = -0.284496736;
const r3: ${e} = 1.421413741;
const r4: ${e} = -1.453152027;
const r5: ${e} = 1.061405429;

fn erf_vf32(v: vec4<${e}>) -> vec4<${e}> {
  let absv = abs(v);
  let x = 1.0 / (1.0 + r0 * absv);
  return sign(v) * (1.0 - ((((r5 * x + r4) * x + r3) * x + r2) * x + r1) * x * exp(-absv * absv));
}`,sp=e=>{let t=ze(e.inputs[0].dataType);e.compute(le(e.inputs[0],"Erf",r=>`erf_vf32(${r})`,Rr(t)))},op=e=>{e.compute(le(e.inputs[0],"Exp","exp"))},up=e=>{e.compute(le(e.inputs[0],"Floor","floor"))},lp=e=>{let t=ze(e.inputs[0].dataType);e.compute(le(e.inputs[0],"Gelu",r=>`0.5 * ${r} * (1.0 + erf_vf32(${r} * 0.7071067811865475))`,Rr(t)))},dp=(e,t)=>{let r=ze(e.inputs[0].dataType);e.compute(le(e.inputs[0],"LeakyRelu",i=>`select(leaky_relu_alpha_ * ${i}, ${i}, ${i} >= vec4<${r}>(0.0))`,`const leaky_relu_alpha_ = ${r}(${t.alpha});`,t.cacheKey))},pp=e=>{e.compute(le(e.inputs[0],"Not",t=>`!${t}`))},cp=e=>{e.compute(le(e.inputs[0],"Neg",t=>`-${t}`))},hp=e=>{e.compute(le(e.inputs[0],"Reciprocal",t=>`1.0/${t}`))},fp=e=>{let t=ze(e.inputs[0].dataType);e.compute(le(e.inputs[0],"Relu",r=>`select(vec4<${t}>(0.0), ${r}, ${r} > vec4<${t}>(0.0))`))},mp=e=>{e.compute(le(e.inputs[0],"Sigmoid",t=>`(1.0 / (1.0 + exp(-${t})))`))},gp=e=>he(e),yp=(e,t)=>{let r=ze(e.inputs[0].dataType);e.compute(le(e.inputs[0],"HardSigmoid",i=>`max(vec4<${r}>(0.0), min(vec4<${r}>(1.0), ${t.alpha} * ${i} + vec4<${r}>(${t.beta})))`,void 0,t.cacheKey))},wp=e=>{e.compute(le(e.inputs[0],"Sin","sin"))},$p=e=>{e.compute(le(e.inputs[0],"Sinh","sinh"))},_p=e=>{e.compute(le(e.inputs[0],"Sqrt","sqrt"))},vp=e=>{e.compute(le(e.inputs[0],"Tan","tan"))},zi=e=>`sign(${e}) * (1 - exp(-2 * abs(${e}))) / (1 + exp(-2 * abs(${e})))`,bp=e=>{e.compute(le(e.inputs[0],"Tanh",zi))},pa=(e="f32")=>`
const fast_gelu_a: ${e} = 0.5;
const fast_gelu_b: ${e} = 0.7978845608028654;
const fast_gelu_c: ${e} = 0.035677408136300125;

fn tanh_v(v: vec4<${e}>) -> vec4<${e}> {
  return ${zi("v")};
}
`,ca=e=>`(fast_gelu_a + fast_gelu_a * tanh_v(${e} * (fast_gelu_c * ${e} * ${e} + fast_gelu_b))) * ${e}`,xp=e=>{let t=ze(e.inputs[0].dataType);e.compute(le(e.inputs[0],"FastGelu",ca,pa(t),void 0,e.inputs[0].dataType))},Sp=(e,t)=>{let r=ze(e.inputs[0].dataType);return e.compute(le(e.inputs[0],"ThresholdedRelu",i=>`select(vec4<${r}>(0.0), ${i}, ${i} > thresholded_relu_alpha_)`,`const thresholded_relu_alpha_ = vec4<${r}>(${t.alpha});`,t.cacheKey)),0},kp=e=>{e.compute(le(e.inputs[0],"Log","log"))},ko=(e,t)=>`
const alpha = vec4<${e}>(${t});
const one = ${e}(1.0);
const zero = ${e}(0.0);

fn quick_gelu_impl(x: vec4<${e}>) -> vec4<${e}> {
  let v = x *alpha;
  var x1 : vec4<${e}>;
  for (var i = 0; i < 4; i = i + 1) {
    if (v[i] >= zero) {
      x1[i] = one / (one + exp(-v[i]));
    } else {
      x1[i] = one - one / (one + exp(v[i]));
    }
  }
  return x * x1;
}
`,Eo=e=>`quick_gelu_impl(${e})`,Ep=(e,t)=>{let r=ze(e.inputs[0].dataType);e.compute(le(e.inputs[0],"QuickGelu",Eo,ko(r,t.alpha),t.cacheKey,e.inputs[0].dataType))}}),To,Co,Tp,cm=D(()=>{"use strict";te(),re(),Na(),To=e=>{if(e[0].dims.length!==3)throw new Error("input should have 3 dimensions");if(![2560,5120,10240].includes(e[0].dims[2]))throw new Error("hidden state should be 2560, 5120 or 10240");if(e[1].dims.length!==1)throw new Error("bias is expected to have 1 dimensions");if(e[0].dims[2]!==e[1].dims[0])throw new Error("last dimension of input and bias are not the same")},Co=e=>{let t=e[0].dims.slice();t[2]=t[2]/2;let r=B("input",e[0].dataType,e[0].dims,4),i=B("bias",e[0].dataType,[e[0].dims[2]],4),a=H("output",e[0].dataType,t,4),n=A.size(t)/4,s=xe(e[0].dataType);return{name:"BiasSplitGelu",getRunData:()=>({outputs:[{dims:t,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)}}),getShaderSource:l=>`
  const M_SQRT2 = sqrt(2.0);
  const halfChannels = ${e[0].dims[2]/4/2}u;

  ${l.declareVariables(r,i,a)}

  ${Rr(s)}

  ${l.mainStart()}
    ${l.guardAgainstOutOfBoundsWorkgroupSizes(n)}
    let biasIdx = global_idx % halfChannels;
    let batchIndex = global_idx / halfChannels;
    let inputOffset = biasIdx + batchIndex * halfChannels * 2;
    let valueLeft = input[inputOffset] + bias[biasIdx];
    let valueRight = input[inputOffset + halfChannels] + bias[biasIdx + halfChannels];
    let geluRight = valueRight * 0.5 * (erf_vf32(valueRight / M_SQRT2) + 1);

    ${a.setByOffset("global_idx","valueLeft * geluRight")}
  }`}},Tp=e=>{To(e.inputs),e.compute(Co(e.inputs))}}),Io,zo,Fe,Cp,Ip,zp,Ap,Op,Rp,Bp,Mp,Pp,Dp,hm=D(()=>{"use strict";Q(),te(),re(),Io=(e,t,r,i,a,n,s,l,d,p,h,u)=>{let m,$;typeof l=="string"?m=$=(_,S)=>`${l}((${_}),(${S}))`:typeof l=="function"?m=$=l:(m=l.scalar,$=l.vector);let g=H("outputData",h,i.length,4),y=B("aData",d,t.length,4),x=B("bData",p,r.length,4),b;if(a)if(n){let _=A.size(t)===1,S=A.size(r)===1,E=t.length>0&&t[t.length-1]%4===0,T=r.length>0&&r[r.length-1]%4===0;_||S?b=g.setByOffset("global_idx",$(_?`${y.type.value}(${y.getByOffset("0")}.x)`:y.getByOffset("global_idx"),S?`${x.type.value}(${x.getByOffset("0")}.x)`:x.getByOffset("global_idx"))):b=`
            let outputIndices = ${g.offsetToIndices("global_idx * 4u")};
            let offsetA = ${y.broadcastedIndicesToOffset("outputIndices",g)};
            let offsetB = ${x.broadcastedIndicesToOffset("outputIndices",g)};
            ${g.setByOffset("global_idx",$(s||E?y.getByOffset("offsetA / 4u"):`${y.type.value}(${y.getByOffset("offsetA / 4u")}[offsetA % 4u])`,s||T?x.getByOffset("offsetB / 4u"):`${x.type.value}(${x.getByOffset("offsetB / 4u")}[offsetB % 4u])`))}
          `}else b=g.setByOffset("global_idx",$(y.getByOffset("global_idx"),x.getByOffset("global_idx")));else{if(!n)throw new Error("no necessary to use scalar implementation for element-wise binary op implementation.");let _=(S,E,T="")=>{let I=`aData[indexA${E}][componentA${E}]`,C=`bData[indexB${E}][componentB${E}]`;return`
            let outputIndices${E} = ${g.offsetToIndices(`global_idx * 4u + ${E}u`)};
            let offsetA${E} = ${y.broadcastedIndicesToOffset(`outputIndices${E}`,g)};
            let offsetB${E} = ${x.broadcastedIndicesToOffset(`outputIndices${E}`,g)};
            let indexA${E} = offsetA${E} / 4u;
            let indexB${E} = offsetB${E} / 4u;
            let componentA${E} = offsetA${E} % 4u;
            let componentB${E} = offsetB${E} % 4u;
            ${S}[${E}] = ${T}(${m(I,C)});
          `};h===9?b=`
            var data = vec4<u32>(0);
            ${_("data",0,"u32")}
            ${_("data",1,"u32")}
            ${_("data",2,"u32")}
            ${_("data",3,"u32")}
            outputData[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:b=`
            ${_("outputData[global_idx]",0)}
            ${_("outputData[global_idx]",1)}
            ${_("outputData[global_idx]",2)}
            ${_("outputData[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(y,x,g)}

        ${u??""}

        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${b}
      }`},zo=(e,t,r,i,a,n,s=r.dataType)=>{let l=!A.areEqual(r.dims,i.dims),d=r.dims,p=A.size(r.dims),h=!1,u=!1,m=[l];if(l){let $=Wt.calcShape(r.dims,i.dims,!1);if(!$)throw new Error("Can't perform binary op on the given tensors");d=$,p=A.size(d);let g=A.size(r.dims)===1,y=A.size(i.dims)===1,x=r.dims.length>0&&r.dims[r.dims.length-1]%4===0,b=i.dims.length>0&&i.dims[i.dims.length-1]%4===0;m.push(g),m.push(y),m.push(x),m.push(b);let _=1;for(let S=1;S<d.length;S++){let E=r.dims[r.dims.length-S]??1,T=i.dims[i.dims.length-S]??1;if(E===T)_*=E;else break}_%4===0?(u=!0,h=!0):(g||y||x||b)&&(h=!0)}else h=!0;return m.push(h),{name:e,shaderCache:{hint:t+m.map($=>$.toString()).join("_"),inputDependencies:["rank","rank"]},getShaderSource:$=>Io($,r.dims,i.dims,d,h,l,u,a,r.dataType,i.dataType,s,n),getRunData:()=>({outputs:[{dims:d,dataType:s}],dispatchGroup:{x:Math.ceil(p/64/4)},programUniforms:[{type:12,data:Math.ceil(A.size(d)/4)},...F(r.dims,i.dims,d)]})}},Fe=(e,t,r,i,a,n)=>{e.compute(zo(t,a??"",e.inputs[0],e.inputs[1],r,i,n))},Cp=e=>{Fe(e,"Add",(t,r)=>`${t}+${r}`)},Ip=e=>{Fe(e,"Div",(t,r)=>`${t}/${r}`)},zp=e=>{Fe(e,"Equal",{scalar:(t,r)=>`u32(${t}==${r})`,vector:(t,r)=>`vec4<u32>(${t}==${r})`},void 0,void 0,9)},Ap=e=>{Fe(e,"Mul",(t,r)=>`${t}*${r}`)},Op=e=>{let t=B("input",e.inputs[0].dataType,e.inputs[0].dims).type.value;Fe(e,"Pow",{scalar:(r,i)=>`pow_custom(${r},${i})`,vector:(r,i)=>`pow_vector_custom(${r},${i})`},`
    fn pow_custom(a : ${t}, b : ${t}) -> ${t} {
      if (b == ${t}(0.0)) {
        return ${t}(1.0);
      } else if (a < ${t}(0.0) && f32(b) != floor(f32(b))) {
        return ${t}(pow(f32(a), f32(b))); // NaN
      }
      return select(sign(a), ${t}(1.0), round(f32(abs(b) % ${t}(2.0))) != 1.0) * ${t}(${t==="i32"?"round":""}(pow(f32(abs(a)), f32(b))));
    }
    fn pow_vector_custom(a : vec4<${t}>, b : vec4<${t}>) -> vec4<${t}> {
      // TODO: implement vectorized pow
      return vec4<${t}>(pow_custom(a.x, b.x), pow_custom(a.y, b.y), pow_custom(a.z, b.z), pow_custom(a.w, b.w));
    }
      `)},Rp=e=>{Fe(e,"Sub",(t,r)=>`${t}-${r}`)},Bp=e=>{Fe(e,"Greater",{scalar:(t,r)=>`u32(${t}>${r})`,vector:(t,r)=>`vec4<u32>(${t}>${r})`},void 0,void 0,9)},Mp=e=>{Fe(e,"Less",{scalar:(t,r)=>`u32(${t}<${r})`,vector:(t,r)=>`vec4<u32>(${t}<${r})`},void 0,void 0,9)},Pp=e=>{Fe(e,"GreaterOrEqual",{scalar:(t,r)=>`u32(${t}>=${r})`,vector:(t,r)=>`vec4<u32>(${t}>=${r})`},void 0,void 0,9)},Dp=e=>{Fe(e,"LessOrEqual",{scalar:(t,r)=>`u32(${t}<=${r})`,vector:(t,r)=>`vec4<u32>(${t}<=${r})`},void 0,void 0,9)}}),Ao,Oo,Ro,Bo,Np,Up,fm=D(()=>{"use strict";Q(),te(),ve(),re(),Ao=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");let r=0,i=e[r],a=i.dataType,n=i.dims.length;e.forEach((s,l)=>{if(l!==r){if(s.dataType!==a)throw new Error("input tensors should be one type");if(s.dims.length!==n)throw new Error("input tensors should have the same shape");s.dims.forEach((d,p)=>{if(p!==t&&d!==i.dims[p])throw new Error("non concat dimensions must match")})}})},Oo=(e,t)=>`
  fn calculateInputIndex(index: u32) -> u32 {
    let sizeInConcatAxis = array<u32, ${e}u>(${t});
    for (var i: u32 = 0u; i < ${e}; i += 1u ) {
      if (index < sizeInConcatAxis[i]) {
        return i;
      }
    }
    return ${e}u;
  }`,Ro=(e,t)=>{let r=e.length,i=[];for(let a=0;a<r;++a){let n=t.setByOffset("global_idx",e[a].getByIndices("indices"));r===1?i.push(n):a===0?i.push(`if (inputIndex == ${a}u) { ${n} }`):a===r-1?i.push(`else { ${n} }`):i.push(`else if (inputIndex == ${a}) { ${n} }`)}return i.join(`
`)},Bo=(e,t,r,i)=>{let a=A.size(r),n=new Array(e.length),s=new Array(e.length),l=0,d=[],p=[],h=[{type:12,data:a}];for(let y=0;y<e.length;++y)l+=e[y].dims[t],n[y]=l,p.push(e[y].dims.length),s[y]=B(`input${y}`,i,p[y]),d.push("rank"),h.push({type:12,data:n[y]});for(let y=0;y<e.length;++y)h.push(...F(e[y].dims));h.push(...F(r));let u=H("output",i,r.length),m=u.indicesGet("indices",t),$=Array.from(Array(n.length).keys()).map(y=>`uniforms.sizeInConcatAxis${y}`).join(","),g=y=>`

  ${(()=>{y.registerUniform("outputSize","u32");for(let x=0;x<e.length;x++)y.registerUniform(`sizeInConcatAxis${x}`,"u32");return y.declareVariables(...s,u)})()}

  ${Oo(n.length,$)}

  ${y.mainStart()}
    ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

    var indices = ${u.offsetToIndices("global_idx")};

    let inputIndex = calculateInputIndex(${m});
    if (inputIndex != 0u) {
      let sizeInConcatAxis = array<u32, ${n.length}u>(${$});
      ${m} -= sizeInConcatAxis[inputIndex - 1u];
    }

    ${Ro(s,u)}
  }`;return{name:"Concat",shaderCache:{hint:`${t}`,inputDependencies:d},getRunData:()=>({outputs:[{dims:r,dataType:i}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:h}),getShaderSource:g}},Np=(e,t)=>{let r=e.inputs,i=r[0].dims,a=A.normalizeAxis(t.axis,i.length);Ao(r,a);let n=i.slice();n[a]=r.reduce((l,d)=>l+(d.dims.length>a?d.dims[a]:0),0);let s=r.filter(l=>A.size(l.dims)>0);e.compute(Bo(s,a,n,r[0].dataType),{inputs:s})},Up=e=>he({axis:e.axis})}),ft,mt,gt,Ua,wt=D(()=>{"use strict";Q(),te(),ft=(e,t,r="f32")=>{switch(e.activation){case"Relu":return`value = max(value, ${t}(0.0));`;case"Sigmoid":return`value = (${t}(1.0) / (${t}(1.0) + exp(-value)));`;case"Clip":return`value = clamp(value, ${t}(${r}(uniforms.clip_min)), ${t}(${r}(uniforms.clip_max)));`;case"HardSigmoid":return`value = max(${t}(0.0), min(${t}(1.0), ${r}(uniforms.alpha) * value + ${r}(uniforms.beta)));`;case"LeakyRelu":return`value = select(${r}(uniforms.alpha) * value, value, value >= ${t}(0.0));`;case"Tanh":return`let e2x = exp(-2.0 * abs(value));
              value = sign(value) * (1.0 - e2x) / (1.0 + e2x);
        `;case"":return"";default:throw new Error(`Unsupported activation ${e.activation}`)}},mt=(e,t)=>{e.activation==="Clip"?t.push({type:1,data:e.clipMax},{type:1,data:e.clipMin}):e.activation==="HardSigmoid"?t.push({type:1,data:e.alpha},{type:1,data:e.beta}):e.activation==="LeakyRelu"&&t.push({type:1,data:e.alpha})},gt=(e,t)=>{e.activation==="Clip"?t.push({name:"clip_max",type:"f32"},{name:"clip_min",type:"f32"}):e.activation==="HardSigmoid"?t.push({name:"alpha",type:"f32"},{name:"beta",type:"f32"}):e.activation==="LeakyRelu"&&t.push({name:"alpha",type:"f32"})},Ua=e=>{let t=e?.activation||"";if(t==="HardSigmoid"){let[r,i]=e?.activation_params||[.2,.5];return{activation:t,alpha:r,beta:i}}else if(t==="Clip"){let[r,i]=e?.activation_params||[gd,yd];return{activation:t,clipMax:i,clipMin:r}}else if(t==="LeakyRelu"){let[r]=e?.activation_params||[.01];return{activation:t,alpha:r}}return{activation:t}}}),Ae,Wa,jr=D(()=>{"use strict";Ae=(e,t)=>{switch(e){case 1:return t;case 2:return`vec2<${t}>`;case 3:return`vec3<${t}>`;case 4:return`vec4<${t}>`;default:throw new Error(`${e}-component is not supported.`)}},Wa=e=>`
      ${e?"value = value + getBiasByOutputCoords(coords);":""}
      `}),qa,Wp=D(()=>{"use strict";qa=e=>`
fn getIndexFromCoords4D(coords : vec4<i32>, shape : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
      shape.y * shape.z * shape.w, shape.z * shape.w, shape.w, 1));
}
fn getOutputIndexFromCoords(coords : vec4<i32>) -> i32 {
  return dot(coords, vec4<i32>(
    i32(${e}.x), i32(${e}.y), i32(${e}.z), 1));
}
`}),Mo,Po,Wr,Ai,Do,qr,No,La,Fr=D(()=>{"use strict";Q(),te(),re(),wt(),jr(),Mo=(e,t)=>e?`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          kStart + inputRow,
          globalRowStart / innerElementSize + inputCol${t?", batchIndices":""});
        `:`
        mm_Asub[inputRow][inputCol] = mm_readA(batch,
          globalRow + innerRow,
          kStart / innerElementSize + inputCol${t?", batchIndices":""});
        `,Po=(e,t)=>e?`
        let ACached0 = mm_Asub[k * innerElementSize][localRow];
        let ACached1 = mm_Asub[k * innerElementSize + 1][localRow];
        let ACached2 = mm_Asub[k * innerElementSize + 2][localRow];
        ${t===3?"":"let ACached3 = mm_Asub[k * innerElementSize + 3][localRow];"}
        for (var i = 0; i < rowPerThread; i = i + 1) {
          acc[i] = BCached0 * ACached0[i] + acc[i];
          acc[i] = BCached1 * ACached1[i] + acc[i];
          acc[i] = BCached2 * ACached2[i] + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached3[i] + acc[i];"}
        }`:`
        for (var i = 0; i < rowPerThread; i = i + 1) {
          let ACached = mm_Asub[tileRow + i][k];
          acc[i] = BCached0 * ACached.x + acc[i];
          acc[i] = BCached1 * ACached.y + acc[i];
          acc[i] = BCached2 * ACached.z + acc[i];
          ${t===3?"":"acc[i] = BCached3 * ACached.w + acc[i];"}
        }`,Wr=(e,t,r="f32",i,a=!1,n=32,s=!1,l=32)=>{let d=t[1]*e[1],p=t[0]*e[0],h=a?d:n,u=a?n:d,m=h/t[0],$=n/t[1];if(!((a&&m===4&&e[1]===4||!a&&(m===3||m===4))&&h%t[0]===0&&n%t[1]===0&&e[0]===4))throw new Error(`If transposeA ${a} is true, innerElementSize ${m} and workPerThread[1] ${e[1]} must be 4.
      Otherwise, innerElementSize ${m} must be 3 or 4.
  tileAWidth ${h} must be divisible by workgroupSize[0]${t[0]}. tileInner ${n} must be divisible by workgroupSize[1] ${t[1]}. colPerThread ${e[0]} must be 4.`);return`
var<workgroup> mm_Asub: array<array<vec${m}<${r}>, ${h/m}>, ${u}>;
var<workgroup> mm_Bsub: array<array<vec4<${r}>, ${p/e[0]}>, ${n}>;

const rowPerThread = ${e[1]};
const colPerThread = ${e[0]};
const innerElementSize = ${m};
const tileInner = ${n};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
  let localRow = i32(localId.y);
  let tileRow = localRow * rowPerThread;
  let tileCol = i32(localId.x);

  let globalRow =i32(globalId.y) * rowPerThread;
  let globalCol = i32(globalId.x);
  let batch = ${s?"0":"i32(globalId.z)"};
  ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
  let globalRowStart = i32(workgroupId.y) * ${d};

  let num_tiles = ${s?`${Math.ceil(l/n)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
  var kStart = ${s?`i32(globalId.z) * ${l}`:"0"};

  var acc: array<vec4<${r}>, rowPerThread>;

  // Loop over shared dimension.
  let tileRowB = localRow * ${$};
  for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let inputRow = tileRow + innerRow;
          let inputCol = tileCol;
          ${Mo(a,i)}
      }

      // Load one tile of B into local memory.
      for (var innerRow = 0; innerRow < ${$}; innerRow = innerRow + 1) {
          let inputRow = tileRowB + innerRow;
          let inputCol = tileCol;
          mm_Bsub[inputRow][inputCol] = mm_readB(batch, kStart + inputRow, globalCol${i?", batchIndices":""});
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      for (var k = 0; k < tileInner / innerElementSize; k = k + 1) {
          let BCached0 = mm_Bsub[k * innerElementSize][tileCol];
          let BCached1 = mm_Bsub[k * innerElementSize + 1][tileCol];
          let BCached2 = mm_Bsub[k * innerElementSize + 2][tileCol];
          ${m===3?"":"let BCached3 = mm_Bsub[k * innerElementSize + 3][tileCol];"}

          ${Po(a,m)}
      }

      workgroupBarrier();
  }

  for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      mm_write(batch, globalRow + innerRow, globalCol, acc[innerRow]);
  }
}`},Ai=(e,t)=>e?`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              kStart + inputRow,
              globalRowStart + inputCol${t?", batchIndices":""});
            `:`
            mm_Asub[inputRow][inputCol] = mm_readA(batch,
              globalRowStart + inputRow,
              kStart + inputCol${t?", batchIndices":""});
            `,Do=e=>e?"let ACached = mm_Asub[k][tileRow + innerRow];":"let ACached = mm_Asub[tileRow + innerRow][k];",qr=(e,t,r="f32",i,a=!1,n=32,s=!1,l=32,d=!1)=>{let p=e[1]*t[1],h=e[0]*t[0],u=a?p:n,m=a?n:p;if(!(m%t[1]===0&&u%t[0]===0&&n%t[1]===0))throw new Error(`tileAHight ${m} must be divisible by workgroupSize[1]${t[1]}, tileAWidth ${u} must be divisible by workgroupSize[0]${t[0]}, tileInner ${n} must be divisible by workgroupSize[1]${t[1]}`);let $=m/t[1],g=u/t[0],y=n/t[1],x=d?`
    let localRow = i32(localId.y);
    let localCol = i32(localId.x);
    let globalRowStart = i32(workgroupId.y) * ${p};
    let globalColStart = i32(workgroupId.x) * ${h};

    // Loop over shared dimension.
    for (var t = 0; t < num_tiles; t = t + 1) {
      // Load one tile of A into local memory.
      for (var inputRow = localRow; inputRow < ${m}; inputRow = inputRow + ${t[1]}) {
        for (var inputCol = localCol; inputCol < ${u}; inputCol = inputCol + ${t[0]}) {
          ${Ai(a,i)}
        }
      }
      // Load one tile of B into local memory.
      for (var inputRow = localRow; inputRow < ${n}; inputRow = inputRow + ${t[1]}) {
            for (var inputCol = localCol; inputCol < ${h}; inputCol = inputCol + ${t[0]}) {
          mm_Bsub[inputRow][inputCol] = mm_readB(batch,
            kStart + inputRow,
            globalColStart + inputCol${i?", batchIndices":""});
        }
      }
      kStart = kStart + tileInner;
      workgroupBarrier();

      // Compute acc values for a single thread.
      var BCached : array<${r}, colPerThread>;
      for (var k = 0; k < tileInner; k = k + 1) {
        for (var inner = 0; inner < colPerThread; inner = inner + 1) {
          BCached[inner] = mm_Bsub[k][localCol + inner * ${t[0]}];
        }
        for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
          let ACached = ${a?`mm_Asub[k][localRow + innerRow * ${t[1]}];`:`mm_Asub[localRow + innerRow * ${t[1]}][k];`}
          for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
            acc[innerRow][innerCol] = acc[innerRow][innerCol] +
                ACached * BCached[innerCol];
          }
        }
      }
      workgroupBarrier();
    }
    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      let gRow = globalRowStart + localRow + innerRow * ${t[1]};
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        let gCol = globalColStart + localCol + innerCol * ${t[0]};
        mm_write(batch, gRow, gCol, acc[innerRow][innerCol]);
      }
    }
    `:`
let tileRow = i32(localId.y) * rowPerThread;
let tileCol = i32(localId.x) * colPerThread;

let globalRow = i32(globalId.y) * rowPerThread;
let globalCol = i32(globalId.x) * colPerThread;
let globalRowStart = i32(workgroupId.y) * ${p};

let tileRowA = i32(localId.y) * ${$};
let tileColA = i32(localId.x) * ${g};
let tileRowB = i32(localId.y) * ${y};
// Loop over shared dimension.
for (var t = 0; t < num_tiles; t = t + 1) {
  // Load one tile of A into local memory.
  for (var innerRow = 0; innerRow < ${$}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < ${g}; innerCol = innerCol + 1) {
      let inputRow = tileRowA + innerRow;
      let inputCol = tileColA + innerCol;
      ${Ai(a,i)}
    }
  }

  // Load one tile of B into local memory.
  for (var innerRow = 0; innerRow < ${y}; innerRow = innerRow + 1) {
    for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
      let inputRow = tileRowB + innerRow;
      let inputCol = tileCol + innerCol;
      mm_Bsub[inputRow][inputCol] = mm_readB(batch,
        kStart + inputRow,
        globalCol + innerCol${i?", batchIndices":""});
    }
  }
  kStart = kStart + tileInner;
  workgroupBarrier();

  // Compute acc values for a single thread.
  var BCached : array<${r}, colPerThread>;
  for (var k = 0; k < tileInner; k = k + 1) {
    for (var inner = 0; inner < colPerThread; inner = inner + 1) {
      BCached[inner] = mm_Bsub[k][tileCol + inner];
    }

    for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
      ${Do(a)}
      for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
        acc[innerRow][innerCol] = acc[innerRow][innerCol] + ACached * BCached[innerCol];
      }
    }
  }

  workgroupBarrier();
}

for (var innerRow = 0; innerRow < rowPerThread; innerRow = innerRow + 1) {
  for (var innerCol = 0; innerCol < colPerThread; innerCol = innerCol + 1) {
    mm_write(batch, globalRow + innerRow, globalCol + innerCol,
        acc[innerRow][innerCol]);
  }
}
`;return`
  var<workgroup> mm_Asub : array<array<${r}, ${u}>, ${m}>;
  var<workgroup> mm_Bsub : array<array<${r}, ${h}>, ${n}>;
  const rowPerThread = ${e[1]};
  const colPerThread = ${e[0]};
  const tileInner = ${n};

@compute @workgroup_size(${t[0]}, ${t[1]}, ${t[2]})
fn main(@builtin(local_invocation_id) localId : vec3<u32>,
        @builtin(global_invocation_id) globalId : vec3<u32>,
        @builtin(workgroup_id) workgroupId : vec3<u32>) {
    let batch = ${s?"0":"i32(globalId.z)"};
    ${i?`let batchIndices = ${i.offsetToIndices("u32(batch)")};`:""}
    let num_tiles = ${s?`${Math.ceil(l/n)}`:"(uniforms.dim_inner - 1) / tileInner + 1"};
    var kStart = ${s?`i32(globalId.z) * ${l}`:"0"};

    var acc : array<array<${r}, colPerThread>, rowPerThread>;
    ${x}
  }
`},No=(e,t,r,i,a,n=!1)=>{let[s,l,d]=a,[p,h,u,m]=i,$=rr(s,d),g=rr(l,d),y=xe(i[0].type.tensor),x=()=>{let _=h.rank,S=p.rank,E=`var aIndices: ${h.type.indices};`;for(let T=_-2-1,I=S-1;T>=0;T--,I--)E+=`
aIndices[${T}] = ${S>1?`batchIndices[${I}]`:"batchIndices"};`;return $.forEach(T=>{E+=`
aIndices[${T}] = 0;`}),E+=`
aIndices[${_-2}] = u32(row);
                   aIndices[${_-1}] = u32(colIn);`,E},b=()=>{let _=u.rank,S=p.rank,E=`var bIndices: ${u.type.indices};`;for(let T=_-2-1,I=S-1;T>=0;T--,I--)E+=`
bIndices[${T}] = ${S>1?`batchIndices[${I}]`:"batchIndices"};`;return g.forEach(T=>{E+=`
bIndices[${T}] = 0;`}),E+=`
bIndices[${_-2}] = u32(row);
                   bIndices[${_-1}] = u32(colIn);`,E};return`
    fn mm_readA(batch: i32, row: i32, colIn: i32, batchIndices: ${p.type.indices}) -> ${Ae(e,y)} {
      var value = ${Ae(e,y)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_a_outer && col < uniforms.dim_inner)
      {
        ${x()}
        value = ${h.getByIndices("aIndices")};
      }
      return value;
    }

    fn mm_readB(batch: i32, row: i32, colIn: i32, batchIndices: ${p.type.indices}) -> ${Ae(e,y)} {
      var value = ${Ae(e,y)}(0.0);
      let col = colIn * ${e};
      if(row < uniforms.dim_inner && col < uniforms.dim_b_outer)
      {
        ${b()}
        value = ${u.getByIndices("bIndices")};
      }
      return value;
    }

    fn mm_write(batch: i32, row: i32, colIn: i32, valueIn: ${Ae(e,y)}) {
      let col = colIn * ${e};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
        var value = valueIn;
        let coords = vec3<i32>(batch, row, colIn);
        ${t?`value = value + ${n?"bias[colIn]":`${Ae(e,y)}(bias[row])`};`:""}
        ${r}
        ${m.setByIndices("vec3<u32>(coords)","value")}
      }
    }
    `},La=(e,t,r,i,a=!1,n)=>{let s=e[0].dims,l=e[1].dims,d=s.slice(0,-2),p=l.slice(0,-2),h=i?i.slice(0,-2):r.slice(0,-2),u=A.size(h),m=s[s.length-2],$=s[s.length-1],g=l[l.length-1],y=$%4===0&&g%4===0,x=m<=8?[4,1,1]:[4,4,1],b=[8,8,1],_=[Math.ceil(g/b[0]/x[0]),Math.ceil(m/b[1]/x[1]),Math.ceil(u/b[2]/x[2])],S=y?4:1,E=[...d,m,$/S],T=E.length,I=[...p,$,g/S],C=I.length,P=[u,m,g/S],L=[{type:6,data:m},{type:6,data:g},{type:6,data:$}];mt(t,L),L.push(...F(h,E,I));let W=["rank","rank"],X=e.length>2;X&&(L.push(...F(e[2].dims)),W.push("rank")),L.push(...F(P));let Z=J=>{let se=h.length,ue=Ma("batchDims",e[0].dataType,se,1),V=xe(e[0].dataType),de=B("a",e[0].dataType,T,S),oe=B("b",e[1].dataType,C,S),j=H("result",e[0].dataType,P.length,S),ie=[de,oe];if(X){let be=a?S:1;ie.push(B("bias",e[2].dataType,e[2].dims.length,be))}let R=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"}];gt(t,R);let N=xe(j.type.tensor),ee=ft(t,j.type.value,N),fe=No(S,X,ee,[ue,de,oe,j],[d,p,h],a);return`
  ${J.registerUniforms(R).registerInternalVariables(ue).declareVariables(...ie,j)}
  ${fe}
  ${y?Wr(x,b,V,ue):qr(x,b,V,ue)}
                   `};return{name:"MatMul",shaderCache:{hint:`${x};${t.activation};${y};${a}`,inputDependencies:W},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:_[0],y:_[1],z:_[2]},programUniforms:L}),getShaderSource:Z}}}),Uo,qp,mm=D(()=>{"use strict";Q(),rt(),re(),wt(),jr(),Wp(),Fr(),Uo=(e,t,r,i,a=!1,n,s=4,l=4,d=4,p="f32")=>{let h=L=>{switch(L){case 1:return"resData = x[xIndex];";case 3:return`resData = vec3<${p}>(x[xIndex], x[xIndex + 1], x[xIndex + 2]);`;case 4:return"resData = x[xIndex / 4];";default:throw new Error(`innerElementSize ${L} is not supported.`)}},u=L=>{switch(L){case 1:return"return w[row * i32(uniforms.w_shape[3]) + colIn];";case 4:return"return w[row * i32(uniforms.w_shape[3]) / 4 + colIn];";default:throw new Error(`innerElementSize ${L} is not supported.`)}},m=e?`
    let coord = vec4<i32>(batch, xRow, xCol, xCh);
    `:`
    let coord = vec4<i32>(batch, xCh, xRow, xCol);
    `,$=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,g=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",y=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",x=e?"row":"col",b=e?"col":"row",_=`
    let inChannels = i32(uniforms.w_shape[2]);
    let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
    let outRow = ${x} / outWidth;
    let outCol = ${x} % outWidth;

    let WRow = ${b} / (i32(uniforms.w_shape[1]) * inChannels);
    let WCol = ${b} / inChannels % i32(uniforms.w_shape[1]);
    let xRow = outRow * uniforms.stride[0] + uniforms.dilation[0] * WRow - uniforms.pad[0];
    let xCol = outCol * uniforms.stride[1] + uniforms.dilation[1] * WCol - uniforms.pad[1];
    let xCh = ${b} % inChannels;
    var resData = ${Ae(s,p)}(0.0);
    // The bounds checking is always needed since we use it to pad zero for
    // the 'same' padding type.
    if (xRow >= 0 && xRow < ${g} && xCol >= 0 && xCol < ${y}) {
      ${m}
      let xIndex = getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape));
      ${h(s)}
    }
    return resData;`,S=e?t&&i?`
    let col = colIn * ${s};
    ${_}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
      ${_}
    }
    return ${Ae(s,p)}(0.0);`:i&&r?`
    let col = colIn * ${s};
    ${_}`:`
    let col = colIn * ${s};
    if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
      ${_}
    }
    return ${Ae(s,p)}(0.0);`,E=`${u(l)}`,T=Ae(d,p),I=Ae(e?s:l,p),C=Ae(e?l:s,p),P=ft(n,T,p);return`
    fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${I} {
      ${e?S:E}
    }

    fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${C} {
      ${e?E:S}
    }

    fn mm_write(batch: i32, row : i32, colIn : i32, valueIn : ${T}) {
      let col = colIn * ${d};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer)
      {
      var value = valueIn;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${$}
      ${Wa(a)}
      ${P}
      setOutputAtCoords(coords[0], coords[1], coords[2], coords[3], value);
      }
    }`},qp=(e,t,r,i,a,n,s,l,d)=>{let p=t.format==="NHWC",h=p?e[0].dims[3]:e[0].dims[1],u=r[0],m=p?r[2]:r[3],$=p?r[1]:r[2],g=p?r[3]:r[1],y=p&&(h%4===0||h%3===0)&&g%4===0,x=p?g:m*$,b=p?m*$:g,_=[8,8,1],S=i<=8?[4,1,1]:[4,4,1],E=[Math.ceil(x/_[0]/S[0]),Math.ceil(b/_[1]/S[1]),Math.ceil(u/_[2]/S[2])];ce("verbose",()=>`[conv2d_mm_webgpu] dispatch = ${E}`);let T=y?p&&h%4!==0?3:4:1,I=_[1]*S[1],C=_[0]*S[0],P=Math.max(_[0]*T,_[1]),L=i%I===0,W=a%C===0,X=n%P===0,Z=y?[T,4,4]:[1,1,1],J=[{type:6,data:i},{type:6,data:a},{type:6,data:n},{type:6,data:[t.pads[0],t.pads[1]]},{type:6,data:t.strides},{type:6,data:t.dilations}];mt(t,J),J.push(...F(e[0].dims,e[1].dims));let se=["rank","rank"];s&&(J.push(...F(e[2].dims)),se.push("rank")),J.push(...F(r));let ue=V=>{let de=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"pad",type:"i32",length:2},{name:"stride",type:"i32",length:2},{name:"dilation",type:"i32",length:2}];gt(t,de);let oe=y?4:1,j=xe(e[0].dataType),ie=`
      fn setOutputAtIndex(flatIndex : i32, value : ${y?`vec4<${j}>`:j}) {
        result[flatIndex] = ${y?`vec4<${j}>`:j}(value);
      }
      fn setOutputAtCoords(d0 : i32, d1 : i32, d2 : i32, d3 : i32, value : ${y?`vec4<${j}>`:j}) {
        let flatIndex = getOutputIndexFromCoords(vec4<i32>(d0, d1, d2, d3));
        setOutputAtIndex(flatIndex ${y?"/ 4":""}, value);
      }`,R=B("x",e[0].dataType,e[0].dims.length,T===3?1:T),N=B("w",e[1].dataType,e[1].dims.length,oe),ee=[R,N],fe=H("result",e[0].dataType,r.length,oe);if(s){let be=B("bias",e[2].dataType,e[2].dims.length,oe);ee.push(be),ie+=`
        fn getBiasByOutputCoords(coords : vec4<i32>) -> ${y?`vec4<${j}>`:j} {
          return bias[coords.${p?"w":"y"}${y?"/ 4":""}];
        }`}return`
        ${qa("uniforms.result_strides")}
        //struct Uniforms { xShape : vec4<i32>, wShape : vec4<i32>, outShape : vec4<i32>,
        //  outShapeStrides: vec3<i32>, filterDims : vec2<i32>, pad : vec2<i32>, stride : vec2<i32>,
        //  dilation : vec2<i32>, dimAOuter : i32, dimBOuter : i32, dimInner : i32 };
        ${V.registerUniforms(de).declareVariables(...ee,fe)}
        ${ie}
        ${Uo(p,L,W,X,s,t,Z[0],Z[1],Z[2],j)}
        ${y?Wr(S,_,j,void 0,!p,P):qr(S,_,j,void 0,!p,P,!1,void 0,l)}`};return{name:"Conv2DMatMul",shaderCache:{hint:`${t.cacheKey};${T};${y};${L};${W};${X};${I};${C};${P}`,inputDependencies:se},getRunData:()=>({outputs:[{dims:d?d(r):r,dataType:e[0].dataType}],dispatchGroup:{x:E[0],y:E[1],z:E[2]},programUniforms:J}),getShaderSource:ue}}}),Wo,Oi,Ft,qo,Ri,Lo,Lp,Vp,gm=D(()=>{"use strict";Q(),rt(),te(),re(),wt(),jr(),Wo=e=>{let t=1;for(let r=0;r<e.length;r++)t*=e[r];return t},Oi=e=>typeof e=="number"?[e,e,e]:e,Ft=(e,t)=>t<=1?e:e+(e-1)*(t-1),qo=(e,t,r,i=1)=>{let a=Ft(t,i);return Math.floor((e[0]*(r-1)-r+a)/2)},Ri=(e,t,r,i,a)=>{a==null&&(a=qo(e,t[0],i[0]));let n=[0,0,0,r];for(let s=0;s<3;s++)e[s]+2*a>=t[s]&&(n[s]=Math.trunc((e[s]-t[s]+2*a)/i[s]+1));return n},Lo=(e,t,r,i,a,n,s,l,d,p)=>{let h,u,m,$;if(e==="VALID"&&(e=0),typeof e=="number"){h={top:e,bottom:e,left:e,right:e,front:e,back:e};let g=Ri([t,r,i,1],[l,d,p],1,[a,n,s],e);u=g[0],m=g[1],$=g[2]}else if(Array.isArray(e)){if(!e.every((y,x,b)=>y===b[0]))throw Error(`Unsupported padding parameter: ${e}`);h={top:e[0],bottom:e[1],left:e[2],right:e[3],front:e[4],back:e[5]};let g=Ri([t,r,i,1],[l,d,p],1,[a,n,s],e[0]);u=g[0],m=g[1],$=g[2]}else if(e==="SAME_UPPER"){u=Math.ceil(t/a),m=Math.ceil(r/n),$=Math.ceil(i/s);let g=(u-1)*a+l-t,y=(m-1)*n+d-r,x=($-1)*s+p-i,b=Math.floor(g/2),_=g-b,S=Math.floor(y/2),E=y-S,T=Math.floor(x/2),I=x-T;h={top:S,bottom:E,left:T,right:I,front:b,back:_}}else throw Error(`Unknown padding parameter: ${e}`);return{padInfo:h,outDepth:u,outHeight:m,outWidth:$}},Lp=(e,t,r,i,a,n=!1,s="channelsLast")=>{let l,d,p,h,u;if(s==="channelsLast")[l,d,p,h,u]=e;else if(s==="channelsFirst")[l,u,d,p,h]=e;else throw new Error(`Unknown dataFormat ${s}`);let[m,,$,g,y]=t,[x,b,_]=Oi(r),[S,E,T]=Oi(i),I=Ft($,S),C=Ft(g,E),P=Ft(y,T),{padInfo:L,outDepth:W,outHeight:X,outWidth:Z}=Lo(a,d,p,h,x,b,_,I,C,P),J=n?m*u:m,se=[0,0,0,0,0];return s==="channelsFirst"?se=[l,J,W,X,Z]:s==="channelsLast"&&(se=[l,W,X,Z,J]),{batchSize:l,dataFormat:s,inDepth:d,inHeight:p,inWidth:h,inChannels:u,outDepth:W,outHeight:X,outWidth:Z,outChannels:J,padInfo:L,strideDepth:x,strideHeight:b,strideWidth:_,filterDepth:$,filterHeight:g,filterWidth:y,effectiveFilterDepth:I,effectiveFilterHeight:C,effectiveFilterWidth:P,dilationDepth:S,dilationHeight:E,dilationWidth:T,inShape:e,outShape:se,filterShape:t}},Vp=(e,t,r,i,a,n)=>{let s=n==="channelsLast",l=s?e[0].dims[3]:e[0].dims[1],d=!1,p=[64,1,1],h={x:r.map((_,S)=>S)},u=[Math.ceil(Wo(h.x.map(_=>r[_]))/p[0]),1,1];ce("verbose",()=>`[conv3d_naive_webgpu] dispatch = ${u}`);let m=d?s&&l%4!==0?3:4:1,$=A.size(r),g=[{type:12,data:$},{type:12,data:i},{type:12,data:a},{type:12,data:t.strides},{type:12,data:t.dilations}];mt(t,g),g.push(...F(e[0].dims,e[1].dims));let y=["rank","rank"],x=e.length===3;x&&(g.push(...F(e[2].dims)),y.push("rank")),g.push(...F(r));let b=_=>{let S=[{name:"output_size",type:"u32"},{name:"filter_dims",type:"u32",length:i.length},{name:"pads",type:"u32",length:a.length},{name:"strides",type:"u32",length:t.strides.length},{name:"dilations",type:"u32",length:t.dilations.length}];gt(t,S);let E=d?4:1,T=xe(e[0].dataType),I=B("x",e[0].dataType,e[0].dims.length,m===3?1:m),C=B("W",e[1].dataType,e[1].dims.length,E),P=[I,C],L=H("result",e[0].dataType,r.length,E),W="";if(x){let J=B("bias",e[2].dataType,e[2].dims.length,E);P.push(J),W+=`
        fn getBiasByOutputCoords(coords : array<u32, 5>) -> ${d?`vec4<${T}>`:T} {
          return bias[${s?G("coords",4,5):G("coords",1,5)}${d?"/ 4":""}];
        }`}let X=Ae(m,T),Z=ft(t,X,T);return`
            ${W}
            fn getX(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${I.getByIndices("aIndices")};
            }
            fn getW(d0 : u32, d1 : u32, d2 : u32, d3 : u32, d4 : u32) -> f32 {
              let aIndices = array<u32, 5>(d0, d1, d2, d3, d4);
              return ${C.getByIndices("aIndices")};
            }
          ${_.registerUniforms(S).declareVariables(...P,L)}
          ${_.mainStart()}
          ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
              let coords = ${L.offsetToIndices("global_idx")};
              let batch = ${G("coords",0,I.rank)};
              let d2 = ${s?G("coords",I.rank-1,I.rank):G("coords",1,I.rank)};
              let xFRCCorner = vec3<u32>(${s?G("coords",1,I.rank):G("coords",2,I.rank)},
              ${s?G("coords",2,I.rank):G("coords",3,I.rank)},
              ${s?G("coords",3,I.rank):G("coords",4,I.rank)}) * uniforms.strides - uniforms.pads;
              let xFCorner = xFRCCorner.x;
              let xRCorner = xFRCCorner.y;
              let xCCorner = xFRCCorner.z;
              let xShapeY = ${s?G("uniforms.x_shape",1,I.rank):G("uniforms.x_shape",2,I.rank)};
              let xShapeZ = ${s?G("uniforms.x_shape",2,I.rank):G("uniforms.x_shape",3,I.rank)};
              let xShapeW = ${s?G("uniforms.x_shape",3,I.rank):G("uniforms.x_shape",4,I.rank)};
              let xShapeU = ${s?G("uniforms.x_shape",4,I.rank):G("uniforms.x_shape",1,I.rank)};
              let inputDepthNearestVec4 = (xShapeU / 4) * 4;
              let inputDepthVec4Remainder = xShapeU % 4;

              var value = 0.0;
              for (var wF = 0u; wF < uniforms.filter_dims[0]; wF++) {
                let xF = xFCorner + wF * uniforms.dilations[0];
                if (xF < 0 || xF >= xShapeY) {
                  continue;
                }

                for (var wR = 0u; wR < uniforms.filter_dims[1]; wR++) {
                  let xR = xRCorner + wR * uniforms.dilations[1];
                  if (xR < 0 || xR >= xShapeZ) {
                    continue;
                  }

                  for (var wC = 0u; wC < uniforms.filter_dims[2]; wC++) {
                    let xC = xCCorner + wC * uniforms.dilations[2];
                    if (xC < 0 || xC >= xShapeW) {
                      continue;
                    }

                    for (var d1 = 0u; d1 < inputDepthNearestVec4; d1 += 4) {
                      ${s?`let xValues = vec4<f32>(
                               getX(batch, xF, xR, xC, d1),
                               getX(batch, xF, xR, xC, d1 + 1),
                               getX(batch, xF, xR, xC, d1 + 2),
                               getX(batch, xF, xR, xC, d1 + 3));
                            `:`let xValues = vec4<f32>(
                               getX(batch, d1, xF, xR, xC),
                               getX(batch, d1 + 1, xF, xR, xC),
                               getX(batch, d1 + 2, xF, xR, xC),
                               getX(batch, d1 + 3, xF, xR, xC));
                            `}
                            let wValues = vec4<f32>(
                              getW(d2, d1, wF, wR, wC),
                              getW(d2, d1 + 1, wF, wR, wC),
                              getW(d2, d1 + 2, wF, wR, wC),
                              getW(d2, d1 + 3, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                    if (inputDepthVec4Remainder == 1) {
                        ${s?`value += getX(batch, xF, xR, xC, inputDepthNearestVec4)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`:`value += getX(batch, inputDepthNearestVec4, xF, xR, xC)
                          * getW(d2, inputDepthNearestVec4, wF, wR, wC);`}
                    } else if (inputDepthVec4Remainder == 2) {
                      ${s?`let xValues = vec2<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1));
                      `:`let xValues = vec2<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC));
                    `}
                    let wValues = vec2<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC));
                      value += dot(xValues, wValues);
                    } else if (inputDepthVec4Remainder == 3) {
                      ${s?`let xValues = vec3<f32>(
                        getX(batch, xF, xR, xC, inputDepthNearestVec4),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 1),
                        getX(batch, xF, xR, xC, inputDepthNearestVec4 + 2));
                      `:`let xValues = vec3<f32>(
                        getX(batch, inputDepthNearestVec4, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 1, xF, xR, xC),
                        getX(batch, inputDepthNearestVec4 + 2, xF, xR, xC));
                    `}
                    let wValues = vec3<f32>(
                      getW(d2, inputDepthNearestVec4, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 1, wF, wR, wC),
                      getW(d2, inputDepthNearestVec4 + 2, wF, wR, wC));
                      value += dot(xValues, wValues);
                    }
                  }
                }
              }
              ${x?"value = value + getBiasByOutputCoords(coords)":""};
              ${Z}
              result[global_idx] = f32(value);
          }`};return{name:"Conv3DNaive",shaderCache:{hint:`${t.cacheKey};${s};${m};${x}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:u[0],y:u[1],z:u[2]},programUniforms:g}),getShaderSource:b}}}),jp,Fp,ym=D(()=>{"use strict";Q(),te(),re(),wt(),jp=(e,t,r,i)=>{let a=e.length>2,n=a?"value += b[output_channel];":"",s=e[0].dims,l=e[1].dims,d=t.format==="NHWC",p=d?r[3]:r[1],h=p/t.group,u=d&&h>=4?_e(p):1,m=A.size(r)/u,$=[{type:12,data:m},{type:12,data:t.dilations},{type:12,data:[t.strides[0],t.strides[1]]},{type:12,data:[t.pads[0],t.pads[1]]},{type:12,data:h}];mt(t,$),$.push(...F(s,[l[0],l[1],l[2],l[3]/u]));let g=a?["rank","rank","rank"]:["rank","rank"];$.push(...F([r[0],r[1],r[2],r[3]/u]));let y=x=>{let b=H("output",e[0].dataType,r.length,u),_=xe(b.type.tensor),S=ft(t,b.type.value,_),E=B("x",e[0].dataType,s.length),T=B("w",e[1].dataType,l.length,u),I=[E,T];a&&I.push(B("b",e[2].dataType,e[2].dims,u));let C=[{name:"output_size",type:"u32"},{name:"dilations",type:"u32",length:t.dilations.length},{name:"strides",type:"u32",length:2},{name:"pads",type:"u32",length:2},{name:"output_channels_per_group",type:"u32"}];gt(t,C);let P=d?`
      for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[0]; wHeight++) {
        let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

        if (xHeight < 0u || xHeight >= uniforms.x_shape[1]) {
          continue;
        }

        for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[1]; wWidth++) {
          let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
          if (xWidth < 0u || xWidth >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[2]; wInChannel++) {
            let input_channel = in_channel_offset + wInChannel;
            let xVal = ${E.get("batch","xHeight","xWidth","input_channel")};
            let wVal = ${T.get("wHeight","wWidth","wInChannel","output_channel")};
            value += xVal * wVal;
          }
        }
      }
      `:`
      for (var wInChannel: u32 = 0u; wInChannel < uniforms.w_shape[1]; wInChannel++) {
        let input_channel = in_channel_offset + wInChannel;
        for (var wHeight: u32 = 0u; wHeight < uniforms.w_shape[2]; wHeight++) {
          let xHeight = xRCCorner.x + wHeight * uniforms.dilations[0];

          if (xHeight < 0u || xHeight >= uniforms.x_shape[2]) {
            continue;
          }

          for (var wWidth: u32 = 0u; wWidth < uniforms.w_shape[3]; wWidth++) {
            let xWidth = xRCCorner.y + wWidth * uniforms.dilations[1];
            if (xWidth < 0u || xWidth >= uniforms.x_shape[3]) {
              continue;
            }

            let xVal = ${E.get("batch","input_channel","xHeight","xWidth")};
            let wVal = ${T.get("output_channel","wInChannel","wHeight","wWidth")};
            value += xVal * wVal;
          }
        }
      }
      `;return`
  ${x.registerUniforms(C).declareVariables(...I,b)}

  ${x.mainStart()}
    ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let outputIndices = ${b.offsetToIndices("global_idx")};
    let batch: u32 = outputIndices[0];
    let output_channel: u32 = outputIndices[${d?3:1}];
    let xRCCorner: vec2<u32> = vec2<u32>(outputIndices[${d?1:2}], outputIndices[${d?2:3}]) * uniforms.strides - uniforms.pads;
    let group_id: u32 = output_channel * ${u} / uniforms.output_channels_per_group;
    var in_channel_offset = group_id * uniforms.w_shape[${d?2:1}];

    var value: ${b.type.value} = ${b.type.value}(0);
    ${P}
    ${n}
    ${S}
    ${b.setByOffset("global_idx","value")}
  }`};return{name:"GroupedConv",shaderCache:{hint:`${t.cacheKey}_${u}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:$}),getShaderSource:y}},Fp=(e,t,r,i)=>{let a=e.length>2,n=_e(r[3]),s=_e(r[2]),l=A.size(r)/n/s,d=[e[0].dims[0],e[0].dims[1],e[0].dims[2],e[0].dims[3]/n],p=[e[1].dims[0],e[1].dims[1],e[1].dims[2],e[1].dims[3]/n],h=[r[0],r[1],r[2],r[3]/n],u=[{type:12,data:l},{type:6,data:[t.strides[0],t.strides[1]]},{type:6,data:[t.pads[0],t.pads[1]]}];mt(t,u),u.push(...F(d,p,h));let m=(s-1)*t.strides[1]+p[1],$=g=>{let y=H("output",e[0].dataType,h.length,n),x=xe(y.type.tensor),b=ft(t,y.type.value,x),_=B("x",e[0].dataType,d.length,n),S=B("w",e[1].dataType,p.length,n),E=[_,S];a&&E.push(B("b",e[2].dataType,e[2].dims,n));let T=a?"value += b[output_channel];":"",I=[{name:"output_size",type:"u32"},{name:"strides",type:"i32",length:2},{name:"pads",type:"i32",length:2}];return gt(t,I),`
  ${g.registerUniforms(I).declareVariables(...E,y)}
  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let width0 = uniforms.output_shape[3];
    let output_channel = global_idx % width0;
    var index1 = global_idx / width0;
    let width1 = uniforms.output_shape[2] / ${s}u;
    let col = (index1 % width1) * ${s}u;
    index1 = index1 / width1;
    let row = index1 % uniforms.output_shape[1];
    let batch = index1 / uniforms.output_shape[1];

    let x_corner = vec2<i32>(i32(row), i32(col)) * uniforms.strides - uniforms.pads;

    var x_vals: array<${_.type.value}, ${m}>;
    var values: array<${y.type.value}, ${s}>;
    let input_channel = output_channel;
    // Use constant instead of uniform can give better performance for w's height/width.
    for (var w_height: u32 = 0u; w_height < ${p[0]}; w_height++) {
      let x_height = x_corner.x + i32(w_height);
      if (x_height >= 0 && u32(x_height) < uniforms.x_shape[1]) {
        for (var i = 0; i < ${m}; i++) {
          let x_width = x_corner.y + i;
          if (x_width >= 0 && u32(x_width) < uniforms.x_shape[2]) {
            x_vals[i] = ${_.get("batch","u32(x_height)","u32(x_width)","input_channel")};
          } else {
            x_vals[i] = ${_.type.value}(0);
          }
        }
        for (var w_width: u32 = 0u; w_width < ${p[1]}; w_width++) {
          let w_val = ${S.get("w_height","w_width","0","output_channel")};
          for (var i = 0u; i < ${s}u; i++) {
            values[i] = fma(x_vals[i * u32(uniforms.strides[1]) + w_width], w_val, values[i]);
          }
        }
      }
    }

    for (var i = 0u; i < ${s}u; i++) {
      var value = values[i];
      ${T}
      ${b}
      ${y.set("batch","row","col + i","output_channel","value")};
    }
  }`};return{name:"GroupedConv-Vectorize",shaderCache:{hint:`${t.cacheKey};${n};${s};${m};${p[0]};${p[1]}`,inputDependencies:a?["rank","rank","type"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:i?i(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(l/64)},programUniforms:u}),getShaderSource:$}}}),ha,Vo,Gp,Hp=D(()=>{"use strict";Q(),te(),Fr(),re(),wt(),ha=(e,t,r,i,a=!1,n)=>{let s=e[0].dims,l=e[1].dims,d=s[s.length-2],p=l[l.length-1],h=s[s.length-1],u=_e(p),m=_e(h),$=_e(d),g=A.size(r)/u/$,y=e.length>2,x=i?i.slice(0,-2):r.slice(0,-2),b=[A.size(x),d,p],_=[{type:12,data:g},{type:12,data:d},{type:12,data:p},{type:12,data:h}];mt(t,_),_.push(...F(x,s,l)),y&&_.push(...F(e[2].dims)),_.push(...F(b));let S=E=>{let T=Ma("batch_dims",e[0].dataType,x.length),I=B("a",e[0].dataType,s.length,m),C=B("b",e[1].dataType,l.length,u),P=H("output",e[0].dataType,b.length,u),L=xe(P.type.tensor),W=ft(t,P.type.value,L),X=[I,C],Z="";if(y){let ie=a?u:1;X.push(B("bias",e[2].dataType,e[2].dims.length,ie)),Z=`${a?`value += bias[col / ${ie}];`:`value += ${P.type.value}(bias[row + i]);`}`}let J=s.slice(0,-2),se=l.slice(0,-2),ue=rr(J,x),V=rr(se,x),de=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"}];gt(t,de);let oe=(ie,R)=>{let N=ie.rank,ee=ie.name;if(N===2)return`var ${ee}_indices = ${ie.type.indices}(0u, 0u);`;let fe=T.rank,be=`var ${ee}_indices: ${ie.type.indices};`;for(let Ee=N-2-1,Re=fe-1;Ee>=0;Ee--,Re--)be+=`
${ee}_indices[${Ee}] = ${fe>1?`batch_indices[${Re}]`:"batch_indices"};`;return R.forEach(Ee=>{be+=`
${ee}_indices[${Ee}] = 0;`}),be+=`${ee}_indices[${N-2}] = 0u;
                     ${ee}_indices[${N-1}] = 0u;`,be},j=()=>{let ie=`var a_data: ${I.type.value};`;for(let R=0;R<m;R++)ie+=`
              let b_data${R} = b[(b_offset + (k + ${R}) * uniforms.N + col) / ${u}];`;for(let R=0;R<$;R++){ie+=`a_data = a[(a_offset + (row + ${R}) * uniforms.K + k) / ${m}];`;for(let N=0;N<m;N++)ie+=`
            values[${R}] = fma(${C.type.value}(a_data${m===1?"":`[${N}]`}), b_data${N}, values[${R}]);
`}return ie};return`
  ${E.registerUniforms(de).registerInternalVariables(T).declareVariables(...X,P)}
  ${E.mainStart()}
    ${E.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let col = (global_idx % (uniforms.N / ${u})) * ${u};
    var index1 = global_idx / (uniforms.N / ${u});
    let stride1 = uniforms.M / ${$};
    let row = (index1 % stride1) * ${$};
    let batch = index1 / stride1;

    ${r.length===2?"":`let batch_indices = ${T.offsetToIndices("batch")};`}
    ${oe(I,ue)}
    let a_offset = ${I.indicesToOffset("a_indices")};
    ${oe(C,V)}
    let b_offset = ${C.indicesToOffset("b_indices")};
    var values: array<${P.type.value}, ${$}>;
    for (var k: u32 = 0u; k < uniforms.K; k = k + ${m}) {
      ${j()}
    }
    for (var i = 0u; i < ${$}u; i++) {
      var value = values[i];
      ${Z}
      ${W}
      let cur_indices = ${P.type.indices}(batch, row + i, col);
      let offset = ${P.indicesToOffset("cur_indices")};
      ${P.setByOffset(`offset / ${u}`,"value")};
    }
  }
  `};return{name:"MatMulNaive",shaderCache:{hint:`${t.activation};${u};${m};${$};${a}`,inputDependencies:y?["rank","rank","rank"]:["rank","rank"]},getRunData:()=>({outputs:[{dims:n?n(r):r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(g/64)},programUniforms:_}),getShaderSource:S}},Vo=e=>{if(!e||e.length!==2)throw new Error("MatMul requires 2 inputs.");if(e[0].dims[e[0].dims.length-1]!==e[1].dims[e[1].dims.length-2])throw new Error("shared dimension does not match.")},Gp=e=>{Vo(e.inputs);let t=Wt.calcShape(e.inputs[0].dims,e.inputs[1].dims,!0);if(!t)throw new Error("Can't use matmul on the given tensors");let r=t[t.length-1],i=e.inputs[0].dims[e.inputs[0].dims.length-1];r<8&&i<8?e.compute(ha(e.inputs,{activation:""},t)):e.compute(La(e.inputs,{activation:""},t))}}),jo,Er,Fo,Tr,fa,Bi,Go,Ho,ma,wm=D(()=>{"use strict";te(),mm(),gm(),Fr(),ym(),wt(),Hp(),yt(),jo=(e,t,r,i,a,n)=>{let s=e[0],l=e.slice(n?1:2,n?3:4),d=l.length,p=t[0],h=t.slice(2).map((m,$)=>m+(m-1)*(r[$]-1)),u=l.map((m,$)=>m+i[$]+i[$+d]).map((m,$)=>Math.floor((m-h[$]+a[$])/a[$]));return u.splice(0,0,s),u.splice(n?3:1,0,p),u},Er=[2,3,1,0],Fo=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length>5)throw new Error("greater than 5D is not supported");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[1]*t.group;if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");if(e.length===3&&(e[2].dims.length!==1||e[1].dims[0]!==e[2].dims[0]))throw new Error("invalid bias");let a=e[0].dims.length-2;if(t.dilations.length!==a)throw new Error(`dilations should be ${a}D`);if(t.strides.length!==a)throw new Error(`strides should be ${a}D`);if(t.pads.length!==a*2)throw new Error(`pads should be ${a*2}D`);if(t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape")},Tr=(e,t)=>{let r=e.kernelShape.slice();r.length<t[1].dims.length-2&&r.push(...Array(t[1].dims.length-2-r.length).fill(0));for(let n=2;n<t[1].dims.length;++n)r[n-2]===0&&(r[n-2]=t[1].dims[n]);let i=e.pads.slice();Nr.adjustPadsBasedOnAutoPad(t[0].dims,e.strides,e.dilations,r,i,e.format==="NHWC",e.autoPad);let a=Object.assign({},e);return Object.assign(a,{kernelShape:r,pads:i}),a},fa=e=>{let t=Ua(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],a=e.dilations,n=e.group,s=e.kernel_shape,l=e.pads,d=e.strides,p=e.w_is_const();return{autoPad:i,format:r,dilations:a,group:n,kernelShape:s,pads:l,strides:d,wIsConst:p,...t,cacheKey:`${e.format};${t.activation};`}},Bi=(e,t,r,i)=>{let a=r.format==="NHWC",n=jo(t[0].dims,t[1].dims,r.dilations,r.pads,r.strides,a);if(r.group!==1){let I=[t[0]];if(a){let C=e.kernelCustomData.wT??e.compute(Me(t[1],Er),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=C),I.push(C)}else I.push(t[1]);t.length===3&&I.push(t[2]),!e.adapterInfo.isArchitecture("ampere")&&a&&t[1].dims[0]===r.group&&t[1].dims[1]===1&&r.dilations[0]===1&&r.dilations[1]===1?e.compute(Fp(I,r,n,i),{inputs:I}):e.compute(jp(I,r,n,i),{inputs:I});return}let s=t.length===3,l=t[0].dims[a?1:2],d=t[0].dims[a?2:3],p=t[0].dims[a?3:1],h=t[1].dims[2],u=t[1].dims[3],m=n[a?1:2],$=n[a?2:3],g=n[a?3:1],y=a&&h===l&&u===d&&r.pads[0]===0&&r.pads[1]===0;if(y||h===1&&u===1&&r.dilations[0]===1&&r.dilations[1]===1&&r.strides[0]===1&&r.strides[1]===1&&r.pads[0]===0&&r.pads[1]===0){let I=n[0],C,P,L,W=[];if(a){let J=e.kernelCustomData.wT??e.compute(Me(t[1],Er),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];if(r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=J),y){let se=l*d*p;C=t[0].reshape([1,I,se]),P=J.reshape([1,se,g]),L=[1,I,g]}else C=t[0].reshape([I,l*d,p]),P=J.reshape([1,p,g]),L=[I,m*$,g];W.push(C),W.push(P)}else C=t[0].reshape([I,p,l*d]),P=t[1].reshape([1,g,p]),L=[I,g,m*$],W.push(P),W.push(C);s&&W.push(t[2]);let X=L[2],Z=W[0].dims[W[0].dims.length-1];X<8&&Z<8?e.compute(ha(W,r,n,L,a,i),{inputs:W}):e.compute(La(W,r,n,L,a,i),{inputs:W});return}let x=!0,b=e.kernelCustomData.wT??e.compute(Me(t[1],Er),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=b);let _=[t[0],b];s&&_.push(t[2]);let S=a?m*$:g,E=a?g:m*$,T=h*u*p;e.compute(qp(_,r,n,S,E,T,s,x,i),{inputs:_})},Go=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let a=[0,t.pads[0],0,t.pads[1]],n=[1].concat(t.strides),s=[1].concat(t.dilations),l=[1].concat(t.kernelShape),d=Tr({...t,pads:a,strides:n,dilations:s,kernelShape:l},i);Bi(e,i,d,p=>r?[p[0],p[2],p[3]]:[p[0],p[1],p[3]])},Ho=(e,t,r)=>{let i=r.format==="NHWC"?"channelsLast":"channelsFirst",a=Tr(r,t),n=r.autoPad==="NOTSET"?r.pads:r.autoPad,s=Lp(t[0].dims,t[1].dims,r.strides,r.dilations,n,!1,i);e.compute(Vp(t,a,s.outShape,[s.filterDepth,s.filterHeight,s.filterWidth],[s.padInfo.front,s.padInfo.top,s.padInfo.left],i))},ma=(e,t)=>{if(Fo(e.inputs,t),e.inputs[0].dims.length===3)Go(e,t);else if(e.inputs[0].dims.length===5)Ho(e,e.inputs,t);else{let r=Tr(t,e.inputs);Bi(e,e.inputs,r)}}}),Ko,Kp,$m=D(()=>{"use strict";Q(),rt(),re(),wt(),jr(),Wp(),Fr(),Ko=(e,t=!1,r,i,a=4)=>{let n=x=>{switch(x){case 1:return"return w[getIndexFromCoords4D(coord, vec4<i32>(uniforms.w_shape))];";case 4:return`
            let coord1 = vec4<i32>(coordX, coordY, col + 1, rowInner);
            let coord2 = vec4<i32>(coordX, coordY, col + 2, rowInner);
            let coord3 = vec4<i32>(coordX, coordY, col + 3, rowInner);
            let v0 = w[getIndexFromCoords4D(coord, vec4<i32>(uniforms.w_shape))];
            let v1 = w[getIndexFromCoords4D(coord1, vec4<i32>(uniforms.w_shape))];
            let v2 = w[getIndexFromCoords4D(coord2, vec4<i32>(uniforms.w_shape))];
            let v3 = w[getIndexFromCoords4D(coord3, vec4<i32>(uniforms.w_shape))];
            return ${i}(v0, v1, v2, v3);
            `;default:throw new Error(`innerElementSize ${x} is not supported.`)}},s=e?`
      let coord = vec4<i32>(batch, iXR, iXC, xCh);
      `:`
      let coord = vec4<i32>(batch, xCh, iXR, iXC);
      `,l=e?`
    let coords = vec4<i32>(
      batch,
      row / outWidth,
      row % outWidth,
      col);
    `:`
    let coords = vec4<i32>(
      batch,
      row,
      col / outWidth,
      col % outWidth);
    `,d=e?"i32(uniforms.x_shape[1])":"i32(uniforms.x_shape[2])",p=e?"i32(uniforms.x_shape[2])":"i32(uniforms.x_shape[3])",h=e?"row":"col",u=e?"col":"row",m=`
      let inChannels = ${e?"i32(uniforms.x_shape[3])":"i32(uniforms.x_shape[1])"};
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      let outRow = ${h} / outWidth;
      let outCol = ${h} % outWidth;

      let WRow = ${u} / (uniforms.filter_dims[1] * inChannels);
      let WCol = ${u} / inChannels % uniforms.filter_dims[1];
      let xR = f32(outRow - uniforms.pads[0] + uniforms.dilations[0] * WRow) / f32(uniforms.strides[0]);
      let xC = f32(outCol - uniforms.pads[1] + uniforms.dilations[1] * WCol) / f32(uniforms.strides[1]);
      if (xR < 0.0 || xR >= f32(${d}) || fract(xR) > 0.0) {
        return ${i}(0.0);
      }
      if (xC < 0.0 || xC >= f32(${p}) || fract(xC) > 0.0) {
        return ${i}(0.0);
      }
      let iXR = i32(xR);
      let iXC = i32(xC);
      let xCh = ${u} % inChannels;
      ${s}
      return x[getIndexFromCoords4D(coord, vec4<i32>(uniforms.x_shape))/${a}];`,$=e?`
      let col = colIn * ${a};
      if (row < uniforms.dim_a_outer && col < uniforms.dim_inner) {
        ${m}
      }
      return ${i}(0.0);`:`
      let col = colIn * ${a};
      if (row < uniforms.dim_inner && col < uniforms.dim_b_outer) {
        ${m}
      }
      return ${i}(0.0);`,g=`
      let col = colIn * ${a};
      let inChannels = ${e?"i32(uniforms.x_shape[3])":"i32(uniforms.x_shape[1])"};
      let coordX = uniforms.filter_dims[0] - 1 - row / (uniforms.filter_dims[1] * inChannels);
      let coordY = uniforms.filter_dims[1] - 1 - (row / inChannels) % uniforms.filter_dims[1];
      if (${e?"row < uniforms.dim_inner && col < uniforms.dim_b_outer":"row < uniforms.dim_inner && col < uniforms.dim_a_outer"}  && coordX >= 0 && coordY >= 0) {
        let rowInner = row % inChannels;
        let coord = vec4<i32>(coordX, coordY, col, rowInner);
        ${n(a)}
      }
      return ${i}(0.0);
      `,y=ft(r,i);return`
  fn mm_readA(batch: i32, row : i32, colIn : i32) -> ${i} {
    ${e?$:g}
  }

  fn mm_readB(batch: i32, row : i32, colIn : i32) -> ${i} {
    ${e?g:$}
  }

  fn mm_write(batch: i32, row : i32, colIn : i32, valueInput : ${i}) {
    let col = colIn * ${a};
    if (row < uniforms.dim_a_outer && col < uniforms.dim_b_outer) {
      var value = valueInput;
      let outWidth = ${e?"i32(uniforms.result_shape[2])":"i32(uniforms.result_shape[3])"};
      ${l}
      ${Wa(t)}
      ${y}
      result[getIndexFromCoords4D(coords, vec4<i32>(uniforms.result_shape))/${a}] = value;
    }
  }`},Kp=(e,t,r,i,a,n,s,l)=>{let d=t.format==="NHWC",p=d?e[0].dims[3]:e[0].dims[1],h=r[0],u=d?r[2]:r[3],m=d?r[1]:r[2],$=d?r[3]:r[1],g=d&&p%4===0&&p%3&&$%4===0,y=d?$:u*m,x=d?u*m:$,b=[8,8,1],_=i<=8?[4,1,1]:[4,4,1],S=[Math.ceil(y/b[0]/_[0]),Math.ceil(x/b[1]/_[1]),Math.ceil(h/b[2]/_[2])];ce("verbose",()=>`[conv_backprop_mm_webgpu] dispatch = ${S}`);let E=g?4:1,T=Math.max(b[0]*E,b[1]),I=g?4:1,C=[t.kernelShape[d?1:2],t.kernelShape[d?2:3]],P=[C[0]+(t.dilations[0]<=1?0:(C[0]-1)*(t.dilations[0]-1)),C[1]+(t.dilations[1]<=1?0:(C[1]-1)*(t.dilations[1]-1))],L=[P[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),P[1]-1-Math.floor((t.pads[1]+t.pads[3])/2)],W=[{type:6,data:i},{type:6,data:a},{type:6,data:n},{type:6,data:t.strides},{type:6,data:t.dilations},{type:6,data:C},{type:6,data:L}];mt(t,W),W.push(...F(e[0].dims,e[1].dims));let X=["rank","rank"];s&&(W.push(...F(e[2].dims)),X.push("rank")),W.push(...F(r));let Z=J=>{let se=B("x",e[0].dataType,e[0].dims.length,I),ue=B("w",e[1].dataType,e[1].dims.length,1),V=H("result",e[0].dataType,r.length,I),de=[se,ue],oe="";if(s){let R=B("bias",e[2].dataType,e[2].dims.length,I);de.push(R),oe+=`
          fn getBiasByOutputCoords(coords : vec4<i32>) -> ${R.type.value} {
            return bias[coords.${d?"w":"y"}${g?"/ 4":""}];
          }`}let j=[{name:"dim_a_outer",type:"i32"},{name:"dim_b_outer",type:"i32"},{name:"dim_inner",type:"i32"},{name:"strides",type:"i32",length:2},{name:"dilations",type:"i32",length:2},{name:"filter_dims",type:"i32",length:C.length},{name:"pads",type:"i32",length:L.length}];gt(t,j);let ie=xe(e[0].dataType,1);if(ie!=="f16"&&ie!=="f32")throw new Error(`elemType ${ie} is not supported.`);return`
        ${qa("uniforms.result_strides")}
        ${J.registerUniforms(j).declareVariables(...de,V)};
        ${oe}
        ${Ko(d,s,t,se.type.value,E)}
        ${g?Wr(_,b,ie,void 0,!d,T):qr(_,b,ie,void 0,!d,T,!1,void 0,l)}`};return{name:"Conv2DTransposeMatMul",shaderCache:{hint:`${t.cacheKey};${_};${b};${g}`,inputDependencies:X},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:S[0],y:S[1],z:S[2]},programUniforms:W}),getShaderSource:Z}}}),Yo,ga,_m=D(()=>{"use strict";Q(),rt(),te(),re(),Yo=(e,t,r,i,a,n=!1,s,l,d=!1)=>{let p=d?1:2,h=d?2:3,u=d?3:1,m=n?2:1,$=`
  fn setOutputAtIndex(flatIndex : u32, value : ${n?`vec4<${s}>`:s}) {
    result[flatIndex] = ${n?`vec4<${s}>`:s}(value);
  }`;i&&($+=`
    fn getBiasByOutputCoords(coords : vec4<u32>) -> ${n?`vec4<${s}>`:s} {
      return bias[coords.${d?"w":"y"}${n?"/ 4":""}];
    }`);let g=n?4:1,y=B("W",t[1].dataType,t[1].dims.length,g),x=B("Dy",t[0].dataType,t[0].dims.length,g),b=[x,y];i&&b.push(B("bias",t[2].dataType,[r[u]].length,g));let _=H("result",t[0].dataType,r.length,g),S=`{
        let batch: u32 = ${a?"global_id.z":"workgroup_id.z"} / uniforms.result_shape[1];
        let r = ${a?"global_id.z":"workgroup_id.z"} % uniforms.result_shape[1];
        let c = ${a?"global_id.y":"workgroup_id.y"} * ${m};
        let d1: u32 = ${a?"global_id.x":"workgroup_id.x"} * 4;

        let dyCorner = vec2<i32>(i32(r), i32(c)) - vec2<i32>(uniforms.pads);

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        var dotProd: array<vec4<${s}>, ${m}>;
        for (var i = 0; i < ${m}; i++) {
          dotProd[i] = vec4<${s}>(0.0);
        }
        for (var wR: u32 = 0; wR < uniforms.filter_dims[0]; wR = wR + 1) {
          var dyR = (${s}(dyCorner.x) + ${s}(wR)) / ${s}(uniforms.strides.x);
          let wRPerm = uniforms.filter_dims[0] - 1 - wR;
          if (dyR < 0.0 || dyR >= ${s}(uniforms.Dy_shape[1]) ||
              fract(dyR) > 0.0 || wRPerm < 0) {
            continue;
          }
          let idyR: u32 = u32(dyR);

          for (var wC: u32 = 0; wC < uniforms.filter_dims[1]; wC = wC + 1) {
            let dyC = (${s}(dyCorner.y) + ${s}(wC)) / ${s}(uniforms.strides.y);
            let dyC2 = (${s}(dyCorner.y) + 1.0 + ${s}(wC)) / ${s}(uniforms.strides.y);
            let wCPerm = uniforms.filter_dims[1] - 1 - wC;
            if (wCPerm < 0) {
              continue;
            }
            var bDyCVal = true;
            var bDyCVal2 = true;
            if (dyC < 0.0 || dyC >= ${s}(uniforms.Dy_shape[2]) ||
                fract(dyC) > 0.0) {
              bDyCVal = false;
            }
            if (dyC2 < 0.0 || dyC2 >= ${s}(uniforms.Dy_shape[2]) ||
                fract(dyC2) > 0.0) {
              bDyCVal2 = false;
            }

            let idyC: u32 = u32(dyC);
            let idyC2: u32 = u32(dyC2);
            if (bDyCVal && bDyCVal2) {
              let d2Length = uniforms.Dy_shape[3];
              for (var d2 :u32 = 0; d2 < d2Length; d2 = d2 + 4) {
                let wValue0 = ${y.get("u32(wRPerm)","u32(wCPerm)","d1","d2")};
                let wValue1 = ${y.get("u32(wRPerm)","u32(wCPerm)","d1 + 1","d2")};
                let wValue2 = ${y.get("u32(wRPerm)","u32(wCPerm)","d1 + 2","d2")};
                let wValue3 = ${y.get("u32(wRPerm)","u32(wCPerm)","d1 + 3","d2")};

                var xValue = ${x.get("batch","idyR","idyC","d2")};
                let tmpval = vec4<${s}>(dot(xValue, wValue0),
                                      dot(xValue, wValue1),
                                      dot(xValue, wValue2),
                                      dot(xValue, wValue3));
                dotProd[0] = dotProd[0] + tmpval;

                xValue =  ${x.get("batch","idyR","idyC2","d2")};

                dotProd[1] = dotProd[1] + vec4<${s}>(dot(xValue, wValue0),
                                                    dot(xValue, wValue1),
                                                    dot(xValue, wValue2),
                                                    dot(xValue, wValue3));
              }
            } else if (bDyCVal) {
              let d2Length = uniforms.Dy_shape[${u}];
              for (var d2: u32 = 0; d2 < d2Length; d2 = d2 + 4) {
                let wValue0 = ${y.get("u32(wRPerm)","u32(wCPerm)","d1","d2")};
                let wValue1 = ${y.get("u32(wRPerm)","u32(wCPerm)","d1 + 1","d2")};
                let wValue2 = ${y.get("u32(wRPerm)","u32(wCPerm)","d1 + 2","d2")};
                let wValue3 = ${y.get("u32(wRPerm)","u32(wCPerm)","d1 + 3","d2")};

                var xValue = ${x.get("batch","idyR","idyC","d2")};
                let tmpval = vec4<${s}>(dot(xValue, wValue0),
                                      dot(xValue, wValue1),
                                      dot(xValue, wValue2),
                                      dot(xValue, wValue3));
                dotProd[0] = dotProd[0] + tmpval;
              }
            } else if (bDyCVal2) {
              let d2Length = uniforms.Dy_shape[3];
              for (var d2: u32 = 0; d2 < d2Length; d2 = d2 + 4) {
                let wValue0 = ${y.get("u32(wRPerm)","u32(wCPerm)","d1","d2")};
                let wValue1 = ${y.get("u32(wRPerm)","u32(wCPerm)","d1 + 1","d2")};
                let wValue2 = ${y.get("u32(wRPerm)","u32(wCPerm)","d1 + 2","d2")};
                let wValue3 = ${y.get("u32(wRPerm)","u32(wCPerm)","d1 + 3","d2")};

                var xValue = ${x.get("batch","idyR","idyC2","d2")};
                let tmpval = vec4<${s}>(dot(xValue, wValue0),
                                      dot(xValue, wValue1),
                                      dot(xValue, wValue2),
                                      dot(xValue, wValue3));
                dotProd[1] = dotProd[1] + tmpval;
              }
            }
          }
        }

        for (var i: u32 = 0; i < ${m}; i = i + 1) {
          let value = dotProd[i] + ${i?"bias[c+i]":`vec4<${s}>(0.0)`};
          ${_.set("batch","r","c + i","d1","value")};
        }
      }`,E=`
          let outputIndices = ${_.offsetToIndices("global_idx")};
          let batch = ${_.indicesGet("outputIndices",0)};
          let d1 = ${_.indicesGet("outputIndices",u)};
          let r = ${_.indicesGet("outputIndices",p)};
          let c = ${_.indicesGet("outputIndices",h)};
          let dyCorner = vec2<i32>(i32(r), i32(c)) - uniforms.pads;
          let dyRCorner = dyCorner.x;
          let dyCCorner = dyCorner.y;
          let groupId = d1 / uniforms.output_channels_per_group;
          let wOutChannel = d1 - groupId * uniforms.output_channels_per_group;
          // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
          // ? = to be determined. : = across all values in that axis.
          var dotProd = ${s}(0.0);
          for (var wR: u32 = 0; wR < uniforms.effective_filter_dims.x; wR = wR + 1) {
            if (wR % uniforms.dilations.x != 0) {
              continue;
            }
            let dyR = (${s}(dyRCorner) + ${s}(wR)) / ${s}(uniforms.strides[0]);
            let wRPerm = uniforms.filter_dims.x - 1 - wR / uniforms.dilations.x;
            if (dyR < 0.0 || dyR >= ${s}(uniforms.Dy_shape[${p}]) || fract(dyR) > 0.0 ||
                wRPerm < 0) {
              continue;
            }
            let idyR: u32 = u32(dyR);

            for (var wC: u32 = 0; wC < uniforms.effective_filter_dims.y; wC = wC + 1) {
              if (wC % uniforms.dilations.y != 0) {
                continue;
              }
              let dyC = (${s}(dyCCorner) + ${s}(wC)) / ${s}(uniforms.strides.y);
              let wCPerm = uniforms.filter_dims.y - 1 - wC / uniforms.dilations.y;
              if (dyC < 0.0 || dyC >= ${s}(uniforms.Dy_shape[${h}]) ||
                  fract(dyC) > 0.0 || wCPerm < 0) {
                continue;
              }
              let idyC: u32 = u32(dyC);
              var inputChannel = groupId * uniforms.input_channels_per_group;
              for (var d2: u32 = 0; d2 < uniforms.input_channels_per_group; d2 = d2 + 1) {
                let xValue = ${d?x.get("batch","idyR","idyC","inputChannel"):x.get("batch","inputChannel","idyR","idyC")};
                let wValue = ${y.get("inputChannel","wOutChannel","u32(wRPerm)","u32(wCPerm)")};
                dotProd = dotProd + xValue * wValue;
                inputChannel = inputChannel + 1;
              }
            }
          }
          let value = dotProd + ${i?"bias[d1]":`${s}(0.0)`};
          ${_.setByOffset("global_idx","value")};
        `;return`
  ${e.registerUniforms(l).declareVariables(...b,_)}
  ${$}

    ${e.mainStart()}
    ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")};
  ${n?S:E}}`},ga=(e,t,r)=>{let i=e.length>2,a=t.outputShape,n=A.size(a),s=[Math.ceil(n/64),1,1];ce("verbose",()=>`[conv2d_backprop_webgpu] dispatch = ${s}`);let l=t.format==="NHWC",d=["rank","rank"],p=[t.strides[0],t.strides[1]],h=[t.kernelShape[l?1:2],t.kernelShape[l?2:3]],u=[t.dilations[0],t.dilations[1]],m=[h[0]+(t.dilations[0]<=1?0:(t.kernelShape[l?1:2]-1)*(t.dilations[0]-1)),h[1]+(t.dilations[1]<=1?0:(t.kernelShape[l?2:3]-1)*(t.dilations[1]-1))],$=[m[0]-1-Math.floor((t.pads[0]+t.pads[2])/2),m[1]-1-Math.floor(t.pads[1]+t.pads[3])/2],g=!1,y=t.group,x=e[1].dims,b=x[0]/y,_=x[1],S=[{type:12,data:n},{type:12,data:p},{type:12,data:h},{type:12,data:u},{type:12,data:m},{type:6,data:$},{type:12,data:b},{type:12,data:_},...F(e[0].dims,e[1].dims)];i&&(S.push(...F(e[2].dims)),d.push("rank")),S.push(...F(a));let E=s[1]===1&&s[2]===1,T=I=>{let C=[{name:"output_size",type:"u32"},{name:"strides",type:"u32",length:p.length},{name:"filter_dims",type:"u32",length:h.length},{name:"dilations",type:"u32",length:h.length},{name:"effective_filter_dims",type:"u32",length:m.length},{name:"pads",type:"i32",length:$.length},{name:"input_channels_per_group",type:"u32"},{name:"output_channels_per_group",type:"u32"}],P=xe(e[0].dataType);return`${Yo(I,e,a,i,E,g,P,C,l)}`};return{name:"ConvTranspose2D",shaderCache:{hint:`${t.cacheKey};`,inputDependencies:d},getRunData:()=>({dispatchGroup:{x:s[0],y:s[1],z:s[2]},outputs:[{dims:r?r(a):a,dataType:e[0].dataType}],programUniforms:S}),getShaderSource:T}}}),Zo,Qo,Xo,Mi,Yp,Jo,eu,tu,ru,Zp,vm=D(()=>{"use strict";$m(),_m(),wt(),yt(),Zo=(e,t,r,i,a,n)=>(e-1)*t+r+(i-1)*a+1-n,Qo=(e,t,r,i,a)=>{let n=Math.floor(e/2);t==="SAME_UPPER"?(r[i]=n,r[a]=e-n):t==="SAME_LOWER"&&(r[i]=e-n,r[a]=n)},Xo=(e,t,r,i,a,n,s,l,d,p)=>{let h=e.length-2,u=p.length===0;d.length<h&&d.push(...Array(h-d.length).fill(0));let m=e[0],$=t[l?3:1]*a;for(let g=0,y=e.length-h-(l?1:0);g<h;++g,++y){let x=e[y],b=u?x*s[g]:p[g],_=Zo(x,s[g],n[g],t[y],r[g],b);Qo(_,i,n,g,g+h),u&&p.push(s[g]*(x-1)+d[g]+(t[y]-1)*r[g]+1-n[g]-n[g+h])}p.splice(0,0,m),p.splice(l?3:1,0,$)},Mi=(e,t)=>{let r=e.kernelShape.slice();if(e.kernelShape.length===0||e.kernelShape.reduce((u,m)=>u*m,1)===0){r.length=0;for(let u=2;u<t[1].dims.length;++u)r.push(t[1].dims[u])}let i=e.format==="NHWC";r.splice(0,0,t[1].dims[0]),r.splice(i?3:1,0,t[1].dims[1]);let a=e.pads.slice(),n=e.outputShape.slice(),s=e.outputPadding.slice(),l=t[0].dims,d=e.dilations.slice();if(d.reduce((u,m)=>u+m,0)===0){let u=t[0].dims.length-2;d=new Array(u).fill(1)}let p=e.strides.slice();if(p.reduce((u,m)=>u+m,0)===0){let u=t[0].dims.length-2;p=new Array(u).fill(1)}Xo(l,r,d,e.autoPad,e.group,a,p,i,s,n);let h=Object.assign({},e);return Object.assign(h,{kernelShape:r,pads:a,outputPadding:s,outputShape:n,dilations:d,strides:p}),h},Yp=e=>{let t=Ua(e),r=e.format,i=["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][typeof e.autoPad>"u"?0:e.autoPad],a=e.dilations,n=e.group,s=e.kernelShape,l=e.pads,d=e.strides,p=e.wIsConst(),h=e.outputPadding,u=e.outputShape;return{autoPad:i,format:r,dilations:a,group:n,kernelShape:s,outputPadding:h,outputShape:u,pads:l,strides:d,wIsConst:p,...t,cacheKey:`${e.format};${t.activation};`}},Jo=(e,t)=>{if(!e||e.length!==2&&e.length!==3)throw new Error("Conv requires 2 or 3 inputs");if(e[0].dims.length!==4&&e[0].dims.length!==3)throw new Error("currently only support 2-dimensional conv");if(e[0].dims.length!==e[1].dims.length)throw new Error("filter does not have same dimension as input");let r=e[0].dims[t.format==="NHWC"?e[0].dims.length-1:1],i=e[1].dims[0];if(r!==i)throw new Error("FILTER_IN_CHANNEL should be equal to DATA_CHANNEL");let a=e[1].dims[1]*t.group;if(e.length===3&&(e[2].dims.length!==1||e[2].dims[0]!==a))throw new Error("invalid bias");let n=e[0].dims.length-2;if(t.dilations.reduce((s,l)=>s+l,0)>0&&t.dilations.length!==n)throw new Error(`dilations should be ${n}D`);if(t.strides.reduce((s,l)=>s+l,0)>0&&t.strides.length!==n)throw new Error(`strides should be ${n}D`);if(t.pads.reduce((s,l)=>s+l,0)>0&&t.pads.length!==n*2)throw new Error(`pads should be ${n*2}D`);if(t.outputPadding.length!==n&&t.outputPadding.length!==0)throw new Error(`output_padding should be ${n}D`);if(t.kernelShape.reduce((s,l)=>s+l,0)>0&&t.kernelShape.length!==0&&t.kernelShape.length!==e[1].dims.length-2)throw new Error("invalid kernel shape");if(t.outputShape.length!==0&&t.outputShape.length!==e[0].dims.length-2)throw new Error("invalid output shape")},eu=[2,3,1,0],tu=(e,t,r)=>{let i=Mi(r,t),a=r.format==="NHWC",n=i.outputShape,s=n[a?3:1],l=t[0].dims[a?3:1];if(i.group!==1||s===1&&l===1){e.compute(ga(t,i));return}let d=n[a?1:2],p=n[a?2:3],h=t[1].dims[2],u=t[1].dims[3],m=a?d*p:s,$=a?s:d*p,g=h*u*l,y=!0,x=e.kernelCustomData.wT??e.compute(Me(t[1],eu),{inputs:[1],outputs:[r.wIsConst?-2:-1]})[0];r.wIsConst&&!e.kernelCustomData.wT&&(e.kernelCustomData.wT=x);let b=[t[0],x],_=t.length===3;_&&(!a&&t[2].dims.length===1?b.push(t[2].reshape([t[2].dims[0],1,1])):b.push(t[2])),e.compute(Kp(b,i,n,m,$,g,_,y),{inputs:b})},ru=(e,t)=>{let r=t.format==="NHWC",i=[e.inputs[0].reshape(r?[e.inputs[0].dims[0],1,e.inputs[0].dims[1],e.inputs[0].dims[2]]:[e.inputs[0].dims[0],e.inputs[0].dims[1],1,e.inputs[0].dims[2]]),e.inputs[1].reshape([e.inputs[1].dims[0],e.inputs[1].dims[1],1,e.inputs[1].dims[2]])];e.inputs.length===3&&i.push(e.inputs[2]);let a=t.kernelShape;(a.length===0||a[0]===0)&&(a=[e.inputs[1].dims[2]]);let n=t.dilations;(n.length===0||n[0]===0)&&(n=[1]);let s=t.strides;(s.length===0||s[0]===0)&&(s=[1]);let l=t.pads;l.length===0&&(l=[0,0]),l=[0,l[0],0,l[1]],s=[1].concat(s),n=[1].concat(n),a=[1].concat(a);let d=Mi({...t,pads:l,strides:s,dilations:n,kernelShape:a},i);e.compute(ga(i,d,p=>r?[p[0],p[2],p[3]]:[p[0],p[1],p[3]]))},Zp=(e,t)=>{Jo(e.inputs,t),e.inputs[0].dims.length===3?ru(e,t):tu(e,e.inputs,t)}}),iu,Qp,Xp,bm=D(()=>{"use strict";Q(),te(),ve(),re(),iu=(e,t,r,i)=>{let a=A.size(t),n=t.length,s=B("input",e,n),l=H("output",e,n),d=r.dataType===6?r.getInt32Array()[0]:Number(r.getBigInt64Array()[0]),p=A.normalizeAxis(d,n),h=u=>{let m=` i32(${s.indicesGet("inputIndices","uniforms.axis")}) `,$=G("uniforms.input_shape","uniforms.axis",n),g=i.reverse?m+(i.exclusive?" + 1":""):"0",y=i.reverse?$:m+(i.exclusive?"":" + 1");return`
                ${u.registerUniform("outputSize","u32").registerUniform("axis","u32").declareVariables(s,l)}
                ${u.mainStart()}
                  ${u.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
                  var inputIndices = ${l.offsetToIndices("global_idx")};
                  var sum = ${l.type.value}(0);
                  let first : i32 = ${g};
                  let last : i32 = ${y};
                  for (var i : i32 = first; i < last; i++) {
                    ${s.indicesSet("inputIndices","uniforms.axis","u32(i)")};
                    sum = sum + ${s.getByIndices("inputIndices")};
                  }
                  ${l.setByOffset("global_idx","sum")};
                }`};return{name:"CumSum",shaderCache:{hint:i.cacheKey,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:t,dataType:e}],dispatchGroup:{x:Math.ceil(a/64)},programUniforms:[{type:12,data:a},{type:12,data:p},...F(t,t)]}),getShaderSource:h}},Qp=(e,t)=>{let r=e.inputs[0].dims,i=e.inputs[0].dataType,a=e.inputs[1];e.compute(iu(i,r,a,t),{inputs:[0]})},Xp=e=>{let t=e.exclusive===1,r=e.reverse===1;return he({exclusive:t,reverse:r})}}),au,nu,su,Jp,ec,xm=D(()=>{"use strict";Q(),te(),ve(),re(),au=e=>{if(!e||e.length!==1)throw new Error("DepthToSpace requires 1 input.");if(e[0].dims.length!==4)throw new Error("DepthToSpace requires 4D input.")},nu=(e,t,r,i)=>{let a=[];a.push(`fn perm(i: ${i.type.indices}) -> ${r.type.indices} {
    var a: ${r.type.indices};`);for(let n=0;n<t;++n)a.push(r.indicesSet("a",e[n],`i[${n}]`));return a.push("return a;}"),a.join(`
`)},su=(e,t)=>{let r,i,a,n,s,l,d=t.format==="NHWC",p=t.blocksize,h=t.mode==="DCR";d?([r,i,a,n]=e.dims,s=h?[r,i,a,p,p,n/p**2]:[r,i,a,n/p**2,p,p],l=h?[0,1,3,2,4,5]:[0,1,4,2,5,3]):([r,i,a,n]=[e.dims[0],e.dims[2],e.dims[3],e.dims[1]],s=h?[r,p,p,n/p**2,i,a]:[r,n/p**2,p,p,i,a],l=h?[0,3,4,1,5,2]:[0,1,4,2,5,3]);let u=e.reshape(s),m=u.dims.length,$=e.dataType,g=B("a",$,m),y=H("output",$,m),x=b=>`
  ${b.registerUniform("output_size","u32").declareVariables(g,y)}

  ${nu(l,m,g,y)}

  ${b.mainStart()}
    ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let indices = ${y.offsetToIndices("global_idx")};
    let aIndices = perm(indices);

    ${y.setByOffset("global_idx",g.getByIndices("aIndices"))}
  }`;return{name:"DepthToSpace",shaderCache:{hint:`${e.dims};${t.blocksize};${t.mode}`,inputDependencies:["rank"]},getRunData:b=>{let _=d?[r,i*p,a*p,n/p**2]:[r,n/p**2,i*p,a*p],S=A.size(_),E=u.dims,T=A.sortBasedOnPerm(E,l);return{outputs:[{dims:_,dataType:b[0].dataType}],dispatchGroup:{x:Math.ceil(S/64)},programUniforms:[{type:12,data:S},...F(E,T)]}},getShaderSource:x}},Jp=(e,t)=>{au(e.inputs),e.compute(su(e.inputs[0],t))},ec=e=>he({blocksize:e.blocksize,mode:e.mode,format:e.format})}),Cr,Gt,Pi,ou,uu,lu,du,Di,pu,tc,rc,Sm=D(()=>{"use strict";Q(),te(),ve(),re(),Cr="[a-zA-Z]|\\.\\.\\.",Gt="("+Cr+")+",Pi="^"+Gt+"$",ou="("+Gt+",)*"+Gt,uu="^"+ou+"$",lu=class{constructor(e=-1){this.symbolToIndices=new Map,this.inputIndex=e}addSymbol(e,t){let r=this.symbolToIndices.get(e);r===void 0?r=[t]:r.push(t),this.symbolToIndices.set(e,r)}},du=class{constructor(e,t){this.equation=t,this.hasEllipsis=!1,this.symbolToInfo=new Map,this.lhs=new Array,this.outputDims=[];let[r,i]=t.includes("->")?t.split("->",2):[t,""];if(!r.match(RegExp(uu)))throw new Error("Invalid LHS term");if(r.split(",").forEach((a,n)=>{let s=e[n].dims.slice();if(!a.match(RegExp(Pi)))throw new Error("Invalid LHS term");let l=this.processTerm(a,!0,s,n);this.lhs.push(l)}),i==="")i+=[...this.symbolToInfo.entries()].filter(([a,n])=>n.count===1||a==="...").map(([a])=>a).join("");else if(!i.match(RegExp(Gt)))throw new Error("Invalid RHS");i.match(RegExp(Cr,"g"))?.forEach(a=>{if(a==="...")this.outputDims=this.outputDims.concat(this.ellipsisDims);else{let n=this.symbolToInfo.get(a);if(n===void 0)throw new Error("Invalid RHS symbol");this.outputDims.push(n.dimValue)}}),this.rhs=this.processTerm(i,!1,this.outputDims)}addSymbol(e,t,r){let i=this.symbolToInfo.get(e);if(i!==void 0){if(i.dimValue!==t&&i.count!==1)throw new Error("Dimension mismatch");i.count++,i.inputIndices.push(r)}else i={count:1,dimValue:t,inputIndices:[r]};this.symbolToInfo.set(e,i)}processTerm(e,t,r,i=-1){let a=r.length,n=!1,s=[],l=0;if(!e.match(RegExp(Pi))&&!t&&e!=="")throw new Error("Invalid LHS term");let d=e.match(RegExp(Cr,"g")),p=new lu(i);return d?.forEach((h,u)=>{if(h==="..."){if(n)throw new Error("Only one ellipsis is allowed per input term");n=!0;let m=a-d.length+1;if(m<0)throw new Error("Ellipsis out of bounds");if(s=r.slice(l,l+m),this.hasEllipsis){if(this.ellipsisDims.length!==s.length||this.ellipsisDims.toString()!==s.toString())throw new Error("Ellipsis dimensions mismatch")}else if(t)this.hasEllipsis=!0,this.ellipsisDims=s;else throw new Error("Ellipsis must be specified in the LHS");for(let $=0;$<s.length;$++){let g=String.fromCharCode(48+$);p.addSymbol(g,u+$),this.addSymbol(g,r[l++],i)}}else p.addSymbol(h,u+(this.hasEllipsis?this.ellipsisDims.length-1:0)),this.addSymbol(h,r[l++],i)}),p}},Di=e=>e+"_max",pu=(e,t,r,i)=>{let a=e.map(p=>p.length).map((p,h)=>B(`input${h}`,t,p)),n=A.size(i),s=H("output",t,i.length),l=[...r.symbolToInfo.keys()].filter(p=>!r.rhs.symbolToIndices.has(p)),d=p=>{let h=[],u="var prod = 1.0;",m="var sum = 0.0;",$="sum += prod;",g=[],y=[],x=[],b=[],_=r.symbolToInfo.size===r.rhs.symbolToIndices.size;r.symbolToInfo.forEach((E,T)=>{if(r.rhs.symbolToIndices.has(T)){let I=r.rhs.symbolToIndices.get(T)?.[0];I!==void 0&&r.lhs.forEach((C,P)=>{if(E.inputIndices.includes(P)){let L=C.symbolToIndices.get(T);if(L===void 0)throw new Error("Invalid symbol error");L.forEach(W=>{h.push(`${a[P].indicesSet(`input${P}Indices`,W,s.indicesGet("outputIndices",I))}`)})}})}else r.lhs.forEach((I,C)=>{if(E.inputIndices.includes(C)){let P=I.symbolToIndices.get(T);if(P===void 0)throw new Error("Invalid symbol error");P.forEach(L=>{g.push(`${a[C].indicesSet(`input${C}Indices`,L,`${T}`)}`)}),b.push(`prod *= ${a[C].getByIndices(`input${C}Indices`)};`)}}),y.push(`for(var ${T}: u32 = 0; ${T} < uniforms.${Di(T)}; ${T}++) {`),x.push("}")});let S=_?[...h,`let sum = ${a.map((E,T)=>E.getByIndices(`input${T}Indices`)).join(" * ")};`]:[...h,m,...y,...g,u,...b,$,...x];return`
            ${p.registerUniforms(l.map(E=>({name:`${Di(E)}`,type:"u32"}))).registerUniform("outputSize","u32").declareVariables(...a,s)}

            ${p.mainStart()}
            ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
            var outputIndices = ${s.offsetToIndices("global_idx")};
            ${a.map((E,T)=>`var input${T}Indices: ${a[T].type.indices};`).join(`
`)}
            ${S.join(`
`)};
            ${s.setByOffset("global_idx","sum")};
          }`};return{name:"Einsum",shaderCache:{hint:r.equation,inputDependencies:e.map(()=>"rank")},getRunData:()=>{let p=l.filter(u=>r.symbolToInfo.has(u)).map(u=>({type:12,data:r.symbolToInfo.get(u)?.dimValue||0}));p.push({type:12,data:n});let h=e.map((u,m)=>[...F(u)]).reduce((u,m)=>u.concat(m),p);return h.push(...F(i)),{outputs:[{dims:i,dataType:t}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:h}},getShaderSource:d}},tc=(e,t)=>{let r=new du(e.inputs,t.equation),i=r.outputDims,a=e.inputs.map((n,s)=>n.dims);e.compute(pu(a,e.inputs[0].dataType,r,i))},rc=e=>{let t=e.equation.replace(/\s+/g,"");return he({equation:t})}}),cu,Ni,hu,fu,ic,km=D(()=>{"use strict";Q(),te(),re(),cu=e=>{if(!e||e.length!==2)throw new Error("Expand requires 2 input.");let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=r.length<t.length?0:r.length-t.length,a=t.length<r.length?0:t.length-r.length;for(;i<r.length&&a<t.length;++i,++a)if(r[i]!==t[a]&&r[i]!==1&&t[a]!==1)throw new Error("Expand requires shape to be broadcastable to input")},Ni=(e,t)=>{let r=e.length-t.length,i=[];for(let a=0;a<r;++a)i.push(e[a]);for(let a=0;a<t.length;++a)i.push(t[a]===1?e[a+r]:t[a]);return i},hu=(e,t)=>e.length>t.length?Ni(e,t):Ni(t,e),fu=e=>{let t=e[0].dims,r=Array.from(e[1].getBigInt64Array(),Number),i=hu(t,r),a=e[0].dataType,n=a===9?4:1,s=Math.ceil(A.size(i)/n),l=p=>{let h=B("input",a,t.length,n),u=H("output",a,i.length,n),m;if(a===9){let $=(g,y,x="")=>`
          let outputIndices${y} = ${u.offsetToIndices(`outputOffset + ${y}u`)};
          let offset${y} = ${h.broadcastedIndicesToOffset(`outputIndices${y}`,u)};
          let index${y} = offset${y} / 4u;
          let component${y} = offset${y} % 4u;
          ${g}[${y}] = ${x}(${h.getByOffset(`index${y}`)}[component${y}]);
        `;m=`
        let outputOffset = global_idx * ${n};
        var data = vec4<u32>(0);
        ${$("data",0,"u32")}
        ${$("data",1,"u32")}
        ${$("data",2,"u32")}
        ${$("data",3,"u32")}
        ${u.setByOffset("global_idx","data")}
      }`}else m=`
        let outputIndices = ${u.offsetToIndices("global_idx")};
        let inputOffset = ${h.broadcastedIndicesToOffset("outputIndices",u)};
        ${u.setByOffset("global_idx",h.getByOffset("inputOffset"))}
      }`;return`
    ${p.registerUniform("vec_size","u32").declareVariables(h,u)}
    ${p.mainStart()}
    ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
    ${m}`},d=[{type:12,data:s},...F(t,i)];return{name:"Expand",shaderCache:{hint:`${i.length}`,inputDependencies:["rank"]},getShaderSource:l,getRunData:()=>({outputs:[{dims:i,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:d})}},ic=e=>{cu(e.inputs),e.compute(fu(e.inputs),{inputs:[0]})}}),mu,ac,Em=D(()=>{"use strict";Q(),te(),re(),Na(),mu=e=>{let t=e[0].dataType,r=A.size(e[0].dims),i=A.size(e[1].dims),a=i%4===0,n=s=>{let l=B("x",t,[1],4),d=B("bias",t,[1],4),p=H("y",t,[1],4),h=[{name:"output_vec_size",type:"u32"},{name:"bias_size",type:"u32"}],u=$=>`
      let bias${$}_offset: u32 = (global_idx * 4 + ${$}) % uniforms.bias_size;
      let bias${$} = ${d.getByOffset(`bias${$}_offset / 4`)}[bias${$}_offset % 4];`,m=a?`
      let bias = ${d.getByOffset("global_idx % (uniforms.bias_size / 4)")};`:`${u(0)}${u(1)}${u(2)}${u(3)}
      let bias = ${l.type.value}(bias0, bias1, bias2, bias3);`;return`${s.registerUniforms(h).declareVariables(l,d,p)}

    ${pa(ze(t))}

    ${s.mainStart(qt)}
      ${s.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_vec_size")}

      let x = ${l.getByOffset("global_idx")};
      ${m}
      let x_in = x + bias;
      ${p.setByOffset("global_idx",ca("x_in"))}
    }`};return{name:"FastGeluWithBias",shaderCache:{hint:`${a}`,inputDependencies:["type","type"]},getShaderSource:n,getRunData:s=>({outputs:[{dims:s[0].dims,dataType:s[0].dataType}],programUniforms:[{type:12,data:Math.ceil(r/4)},{type:12,data:i}],dispatchGroup:{x:Math.ceil(r/qt/4)}})}},ac=e=>{e.inputs.length<2||A.size(e.inputs[1].dims)===0?xp(e):e.compute(mu(e.inputs))}}),gu,yu,nc,sc,Tm=D(()=>{"use strict";Q(),te(),ve(),re(),gu=e=>{if(!e||e.length!==2)throw new Error("Gather requires 2 inputs.")},yu=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r.length,n=A.normalizeAxis(t.axis,a),s=r.slice(0);s.splice(n,1,...i);let l=r[n],d=e[0].dataType===9?4:1,p=Math.ceil(A.size(s)/d),h=[{type:12,data:p},{type:6,data:l},{type:12,data:n},...F(e[0].dims,e[1].dims,s)],u=m=>{let $=B("data",e[0].dataType,e[0].dims.length,d),g=B("inputIndices",e[1].dataType,e[1].dims.length),y=H("output",e[0].dataType,s.length,d),x=_=>{let S=i.length,E=`var indicesIndices${_}  = ${g.type.indices}(0);`;for(let T=0;T<S;T++)E+=`${S>1?`indicesIndices${_}[${T}]`:`indicesIndices${_}`} = ${s.length>1?`outputIndices${_}[uniforms.axis + ${T}]`:`outputIndices${_}`};`;E+=`
          var idx${_} = ${g.getByIndices(`indicesIndices${_}`)};
          if (idx${_} < 0) {
            idx${_} = idx${_} + uniforms.axisDimLimit;
          }
          var dataIndices${_} : ${$.type.indices};
        `;for(let T=0,I=0;T<a;T++)T===n?(E+=`${a>1?`dataIndices${_}[${T}]`:`dataIndices${_}`} = u32(idx${_});`,I+=S):(E+=`${a>1?`dataIndices${_}[${T}]`:`dataIndices${_}`} = ${s.length>1?`outputIndices${_}[${I}]`:`outputIndices${_}`};`,I++);return E},b;if(e[0].dataType===9){let _=(S,E,T="")=>`
          let outputIndices${E} = ${y.offsetToIndices(`outputOffset + ${E}u`)};
          ${x(E)};
          let offset${E} = ${$.indicesToOffset(`dataIndices${E}`)};
          let index${E} = offset${E} / 4u;
          let component${E} = offset${E} % 4u;
          ${S}[${E}] = ${T}(${$.getByOffset(`index${E}`)}[component${E}]);
        `;b=`
        let outputOffset = global_idx * ${d};
        var value = vec4<u32>(0);
        ${_("value",0,"u32")}
        ${_("value",1,"u32")}
        ${_("value",2,"u32")}
        ${_("value",3,"u32")}
        ${y.setByOffset("global_idx","value")}
      `}else b=`
      let outputIndices = ${y.offsetToIndices("global_idx")};
      ${x("")};
      let value = ${$.getByIndices("dataIndices")};
      ${y.setByOffset("global_idx","value")};
      `;return`
      ${m.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables($,g,y)}
      ${m.mainStart()}
        ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        ${b}
      }`};return{name:"Gather",shaderCache:{hint:t.cacheKey,inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:s,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:h}),getShaderSource:u}},nc=e=>he({axis:e.axis}),sc=(e,t)=>{let r=e.inputs;gu(r),e.compute(yu(e.inputs,t))}}),wu,$u,oc,uc,Cm=D(()=>{"use strict";Q(),te(),ve(),re(),wu=(e,t)=>{if(e.length<3||e.length>4)throw new Error("GatherBlockQuantized requires 3 or 4 inputs.");let r=A.normalizeAxis(t.quantizeAxis,e[0].dims.length),i=t.blockSize,a=e[0],n=e[2],s=e.length===4?e[3]:void 0;if(n.dims.length!==a.dims.length||!a.dims.map((l,d)=>d===r?Math.ceil(l/i)===n.dims[d]:l===n.dims[d]).reduce((l,d)=>l&&d,!0))throw new Error("Scales must have the same rank as the input tensor and the dims should match except on gatherAxis.");if(s){if(s.dataType!==a.dataType)throw new Error("Zero point must have the same data type as the input tensor.");if(s.dims.length!==n.dims.length||!s.dims.map((l,d)=>l===n.dims[d]).reduce((l,d)=>l&&d,!0))throw new Error("Zero point must have the same rank as the input tensor and the dims should match except on quantizeAxis.")}},$u=(e,t)=>{let r=e[0].dims,i=e[1].dims,a=r.length,n=A.normalizeAxis(t.gatherAxis,a),s=A.normalizeAxis(t.quantizeAxis,a),l=r.slice(0);l.splice(n,1,...i);let d=A.size(l),p=e[2].dataType,h=e[0].dataType===22,u=[{type:12,data:d},{type:12,data:s},{type:12,data:n},{type:12,data:t.blockSize},...F(...e.map(($,g)=>$.dims),l)],m=$=>{let g=B("data",e[0].dataType,e[0].dims.length),y=B("inputIndices",e[1].dataType,e[1].dims.length),x=B("scales",e[2].dataType,e[2].dims.length),b=e.length>3?B("zeroPoint",e[3].dataType,e[3].dims.length):void 0,_=H("output",p,l.length),S=[g,y,x];b&&S.push(b);let E=[{name:"output_size",type:"u32"},{name:"quantize_axis",type:"u32"},{name:"gather_axis",type:"u32"},{name:"block_size",type:"u32"}];return`
        ${$.registerUniforms(E).declareVariables(...S,_)}
        ${$.mainStart()}
        let output_indices = ${_.offsetToIndices("global_idx")};
        var indices_indices = ${y.type.indices}(0);
        ${i.length>1?`
          for (var i: u32 = 0; i < ${i.length}; i++) {
            let index = ${_.indicesGet("output_indices","uniforms.gather_axis + i")};
            ${y.indicesSet("indices_indices","i","index")};
          }`:`indices_indices = ${_.indicesGet("output_indices","uniforms.gather_axis")};`};
        var data_indices = ${g.type.indices}(0);
        for (var i: u32 = 0; i < uniforms.gather_axis; i++) {
          let index = ${_.indicesGet("output_indices","i")};
          ${g.indicesSet("data_indices","i","index")};
        }
        var index_from_indices = ${y.getByIndices("indices_indices")};
        if (index_from_indices < 0) {
          index_from_indices += ${r[n]};
        }
        ${g.indicesSet("data_indices","uniforms.gather_axis","u32(index_from_indices)")};
        for (var i = uniforms.gather_axis + 1; i < ${l.length}; i++) {
          let index = ${_.indicesGet("output_indices",`i + ${i.length} - 1`)};
          ${g.indicesSet("data_indices","i","index")};
        }
        let data_offset = ${g.indicesToOffset("data_indices")};
        let data_index = data_offset % 8;
        // Convert 4-bit packed data to 8-bit packed data.
        let packed_4bit_quantized_data = ${g.getByOffset("data_offset / 8")};
        let packed_8bit_quantized_data = (packed_4bit_quantized_data >> (4 * (data_index % 2))) & 0x0f0f0f0f;
        let quantized_data_vec = ${h?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_quantized_data));
        let quantized_data = quantized_data_vec[data_index / 2];
        var scale_indices = data_indices;
        let quantize_axis_index = ${x.indicesGet("data_indices","uniforms.quantize_axis")} / uniforms.block_size;
        ${x.indicesSet("scale_indices","uniforms.quantize_axis","quantize_axis_index")};
        var scale = ${x.getByIndices("scale_indices")};
        ${b?`
              let zero_point_indices = scale_indices;
              let zero_point_offset = ${b.indicesToOffset("zero_point_indices")};
              let zero_point_index = zero_point_offset % 8;
              let packed_4bit_zero_points = ${b.getByOffset("zero_point_offset / 8")};
              let packed_8bit_zero_points = (packed_4bit_zero_points >> (4 * (zero_point_index % 2))) & 0x0f0f0f0f;
              let zero_point_vec = ${h?"unpack4xI8":"unpack4xU8"}(u32(packed_8bit_zero_points));
              let zero_point = zero_point_vec[zero_point_index / 2];`:"var zero_point = 0"};
        let dequantized_data = ${ze(p)}(quantized_data - zero_point) * scale;
        ${_.setByOffset("global_idx","dequantized_data")};
    }`};return{name:"GatherBlockQuantized",shaderCache:{hint:`${t.cacheKey};${e.filter(($,g)=>g!==1).map($=>$.dims.join("_")).join(";")}`,inputDependencies:Array.from({length:e.length},($,g)=>"rank")},getRunData:()=>({outputs:[{dims:l,dataType:p}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:u}),getShaderSource:m}},oc=(e,t)=>{let r=e.inputs;wu(r,t),e.compute($u(e.inputs,t))},uc=e=>he({blockSize:e.blockSize,gatherAxis:e.gatherAxis,quantizeAxis:e.quantizeAxis})}),_u,vu,lc,dc,Im=D(()=>{"use strict";Q(),te(),ve(),re(),_u=e=>{if(!e||e.length!==2)throw new Error("GatherElements requires 2 inputs.");if(e[0].dims.length<1)throw new Error("GatherElements requires that the data input be rank >= 1.");if(e[0].dims.length!==e[1].dims.length)throw new Error(`GatherElements requires that the data input and
                     indices input tensors be of same rank.`)},vu=(e,t)=>{let r=e[0].dims,i=e[0].dataType,a=r.length,n=e[1].dims,s=e[1].dataType,l=A.normalizeAxis(t.axis,a),d=r[l],p=n.slice(0),h=A.size(p),u=B("input",i,a),m=B("indicesInput",s,n.length),$=H("output",i,p.length),g=[{type:12,data:h},{type:6,data:d},{type:12,data:l}];return g.push(...F(r,n,p)),{name:"GatherElements",shaderCache:{inputDependencies:["rank","rank"]},getRunData:()=>({outputs:[{dims:p,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:g}),getShaderSource:y=>`
      ${y.registerUniform("outputSize","u32").registerUniform("axisDimLimit","i32").registerUniform("axis","u32").declareVariables(u,m,$)}
      ${y.mainStart()}
      ${y.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

      let outputIndices = ${$.offsetToIndices("global_idx")};

      var idx = ${m.getByOffset("global_idx")};
      if (idx < 0) {
        idx = idx + uniforms.axisDimLimit;
      }
      var inputIndices = ${u.type.indices}(outputIndices);
      ${u.indicesSet("inputIndices","uniforms.axis","u32(idx)")};
      let value = ${u.getByIndices("inputIndices")};

      ${$.setByOffset("global_idx","value")};
  }`}},lc=e=>he({axis:e.axis}),dc=(e,t)=>{let r=e.inputs;_u(r),e.compute(vu(e.inputs,t))}}),bu,xu,pc,cc,zm=D(()=>{"use strict";Q(),te(),re(),bu=e=>{if(!e)throw new Error("Input is missing");if(e.length<2||e.length>3)throw new Error("Invaid input number.");if(e.length===3&&e[2].dims.length>2)throw new Error("Invalid input shape of C");if(e[0].dataType!==e[1].dataType||e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("Input types are mismatched")},xu=(e,t)=>{let r=e[0].dims.slice(),i=e[1].dims.slice(),[a,n,s]=md.getShapeOfGemmResult(r,t.transA,i,t.transB,e.length===3?e[2].dims:void 0),l=[a,n];if(!l)throw new Error("Can't use gemm on the given tensors");let d=A.size(l),p=[{type:12,data:d},{type:12,data:a},{type:12,data:n},{type:12,data:s},{type:1,data:t.alpha},{type:1,data:t.beta}],h=["type","type"];e.length===3&&(p.push(...F(e[2].dims)),h.push("rank")),p.push(...F(l));let u=m=>{let $="";t.transA&&t.transB?$="value += a[k * uniforms.M + m] * b[n * uniforms.K + k];":t.transA&&!t.transB?$="value += a[k * uniforms.M + m] * b[k * uniforms.N + n];":!t.transA&&t.transB?$="value += a[m * uniforms.K + k] * b[n * uniforms.K + k];":!t.transA&&!t.transB&&($="value += a[m * uniforms.K + k] * b[k * uniforms.N + n];");let g=t.alpha===1?"":"value *= uniforms.alpha;",y=B("a",e[0].dataType,e[0].dims),x=B("b",e[1].dataType,e[1].dims),b=y.type.value,_=null,S=[y,x];e.length===3&&(_=B("c",e[2].dataType,e[2].dims.length),S.push(_));let E=H("output",e[0].dataType,l.length);S.push(E);let T=[{name:"output_size",type:"u32"},{name:"M",type:"u32"},{name:"N",type:"u32"},{name:"K",type:"u32"},{name:"alpha",type:"f32"},{name:"beta",type:"f32"}];return`
  ${m.registerUniforms(T).declareVariables(...S)}

  ${m.mainStart()}
    ${m.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

    let m = global_idx / uniforms.N;
    let n = global_idx % uniforms.N;

    var value = ${b}(0);
    for (var k: u32 = 0u; k < uniforms.K; k++) {
      ${$}
    }

    ${g}
    ${_!=null?`let cOffset = ${_.broadcastedIndicesToOffset("vec2(m, n)",E)}; value += ${b}(uniforms.beta) * ${_.getByOffset("cOffset")};`:""}
    output[global_idx] = value;
  }`};return{name:"Gemm",shaderCache:{hint:`${t.cacheKey}`,inputDependencies:h},getRunData:()=>({outputs:[{dims:l,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:u}},pc=e=>{let t=e.transA,r=e.transB,i=e.alpha,a=e.beta;return{transA:t,transB:r,alpha:i,beta:a,cacheKey:`${e.transA};${e.transB};${e.alpha===1}`}},cc=(e,t)=>{bu(e.inputs),e.compute(xu(e.inputs,t))}}),Oe,Su,hc,Ui,ku,tr,fc,mc=D(()=>{"use strict";Q(),te(),ve(),Ba(),Da(),re(),yt(),Oe=(e,t)=>e.length>t&&e[t].dims.length>0?e[t]:void 0,Su=(e,t)=>{let r=e[0],i=Oe(e,1),a=Oe(e,2),n=Oe(e,3),s=Oe(e,4),l=Oe(e,5),d=Oe(e,6),p=Oe(e,7);if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let h=r.dims[0],u=r.dims[1],m=r.dims.length===3?r.dims[2]:t.numHeads*r.dims[4],$=u,g=0,y=0,x=Math.floor(m/t.numHeads);if(d&&p&&A.size(d.dims)&&A.size(p.dims)){if(d.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(d.dims[0]!==h||d.dims[1]!==t.numHeads||d.dims[3]!==x)throw new Error('Input "past_key" shape (batch_size, num_heads, past_sequence_length, head_size)');if(p.dims[0]!==h||p.dims[1]!==t.numHeads||p.dims[3]!==x)throw new Error('Input "past_value" shape (batch_size, num_heads, past_sequence_length, head_size)');if(d.dims[2]!==p.dims[2])throw new Error('Input "past_key" and "past_value" shall have same dim 2 (past_sequence_length)');if(p.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');g=d.dims[2],y=d.dims[2]}else if(d&&A.size(d.dims)||p&&A.size(p.dims))throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let b;if(i&&A.size(i.dims)>0){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(i.dims[2]!==r.dims[2])throw new Error('Input "query" and "key" shall have same dim 2 (hidden_size)');b=2,$=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==x)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(a)throw new Error('Expect "value" be none when "key" has packed kv format.');b=5,$=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==x)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');b=0,$=i.dims[2]}}else{if(r.dims.length!==5)throw new Error('Input "query" is expected to have 5 dimensions when key is empty');if(r.dims[2]!==t.numHeads||r.dims[3]!==3)throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');b=3}if(n&&A.size(n.dims)>0){if(n.dims.length!==1)throw new Error('Input "bias" is expected to have 1 dimension');if(i&&i.dims.length===5&&i.dims[3]===2)throw new Error("bias is not allowed for packed kv.")}let _=g+$,S=0;if(s&&A.size(s.dims)>0){S=8;let C=s.dims;throw C.length===1?C[0]===h?S=1:C[0]===3*h+2&&(S=3):C.length===2&&C[0]===h&&C[1]===_&&(S=5),S===8?new Error('Input "key_padding_mask" shape shall be (batch_size) or (batch_size, total_sequence_length)'):new Error("Mask not supported")}let E=!1,T=m;if(a&&A.size(a.dims)>0){if(a.dims.length!==3&&a.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(a.dims.length===3){if($!==a.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');T=a.dims[2]}else{if($!==a.dims[2])throw new Error('Input "key" and "value" shall have the same dim 2 (kv_sequence_length)');T=a.dims[1]*a.dims[3],E=!0}}let I=!1;if(s&&A.size(s.dims)>0)throw new Error("Key padding mask is not supported");if(l&&A.size(l.dims)>0){if(l.dims.length!==4)throw new Error('Input "attention_bias" is expected to have 4 dimensions');if(l.dims[0]!==h||l.dims[1]!==t.numHeads||l.dims[2]!==u||l.dims[3]!==_)throw new Error('Expect "attention_bias" shape (batch_size, num_heads, sequence_length, total_sequence_length)')}return{batchSize:h,sequenceLength:u,pastSequenceLength:g,kvSequenceLength:$,totalSequenceLength:_,maxSequenceLength:y,inputHiddenSize:0,hiddenSize:m,vHiddenSize:T,headSize:x,vHeadSize:Math.floor(T/t.numHeads),numHeads:t.numHeads,isUnidirectional:!1,pastPresentShareBuffer:!1,maskFilterValue:t.maskFilterValue,maskType:S,scale:t.scale,broadcastResPosBias:I,passPastInKv:E,qkvFormat:b}},hc=e=>he({...e}),Ui=he({perm:[0,2,1,3]}),ku=(e,t,r,i,a,n,s)=>{let l=[i,a,n],d=A.size(l),p=[{type:12,data:d},{type:12,data:s},{type:12,data:n}],h=u=>{let m=H("qkv_with_bias",t.dataType,l),$=B("qkv",t.dataType,l),g=B("bias",r.dataType,l),y=[{name:"output_size",type:"u32"},{name:"bias_offset",type:"u32"},{name:"hidden_size",type:"u32"}];return`
  ${u.registerUniforms(y).declareVariables($,g,m)}
  ${u.mainStart()}
    ${u.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    let bias_offset_idx = (global_idx % uniforms.hidden_size) + uniforms.bias_offset;

    qkv_with_bias[global_idx] = qkv[global_idx] + bias[bias_offset_idx];
  }`};return e.compute({name:"MultiHeadAttentionAddBias",shaderCache:{inputDependencies:["type","type"]},getRunData:()=>({outputs:[{dims:l,dataType:t.dataType,gpuDataType:0}],dispatchGroup:{x:Math.ceil(d/64)},programUniforms:p}),getShaderSource:h},{inputs:[t,r],outputs:[-1]})[0]},tr=(e,t,r,i,a,n,s,l)=>{let d=n;if(s&&A.size(s.dims)>0){if(i===1)throw new Error("AddBiasReshape is not implemented. Please export your model with packed QKV or KV");return d=ku(e,n,s,t,i,r*a,l),d=d.reshape([t,i,r,a]),r===1||i===1?d:e.compute(Me(d,Ui.perm),{inputs:[d],outputs:[-1]})[0]}else return n.dims.length===3&&(d=n.reshape([t,i,r,a])),r===1||i===1?d:e.compute(Me(d,Ui.perm),{inputs:[d],outputs:[-1]})[0]},fc=(e,t)=>{let r=Su(e.inputs,t),i=e.inputs[0],a=Oe(e.inputs,1),n=Oe(e.inputs,2),s=Oe(e.inputs,3),l=Oe(e.inputs,4),d=Oe(e.inputs,5),p=Oe(e.inputs,6),h=Oe(e.inputs,7);if(i.dims.length===5)throw new Error("Packed QKV is not implemented");if(a?.dims.length===5)throw new Error("Packed KV is not implemented");let u=a&&n&&a.dims.length===4&&n.dims.length===4,m=tr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,i,s,0);if(u)return ir(e,m,a,n,l,void 0,p,h,d,r,t);if(!a||!n)throw new Error("key and value must be provided");let $=tr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.headSize,a,s,r.hiddenSize),g=tr(e,r.batchSize,r.numHeads,r.kvSequenceLength,r.vHeadSize,n,s,2*r.hiddenSize);ir(e,m,$,g,l,void 0,p,h,d,r,t)}}),Wi,Eu,Tu,ya,gc,yc=D(()=>{"use strict";Q(),te(),re(),Wi=e=>Array.from(e.getBigInt64Array(),Number),Eu=e=>{if(!e||e.length!==2)throw new Error("Tile requires 2 inputs.");if(e[0].dataType!==1&&e[0].dataType!==10&&e[0].dataType!==6&&e[0].dataType!==12)throw new Error("Tile only support float, float16, int32, and uint32 data types");if(e[1].dataType!==7)throw new Error("Tile `repeats` input should be of int64 data type");if(e[1].dims.length!==1)throw new Error("Tile `repeats` input should be 1-D");if(Wi(e[1]).length!==e[0].dims.length)throw new Error("Tile `repeats` input should have same number of elements as rank of input data tensor")},Tu=(e,t)=>{let r=[];for(let i=0;i<e.length;++i)r.push(e[i]*t[i]);return r},ya=(e,t)=>{let r=e[0].dims,i=t??Wi(e[1]),a=Tu(r,i),n=A.size(a),s=e[0].dataType,l=B("input",s,r.length),d=H("output",s,a.length),p=h=>`
      const inputShape = ${l.indices(...r)};
      ${h.registerUniform("output_size","u32").declareVariables(l,d)}
      ${h.mainStart()}
      ${h.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let output_indices = ${d.offsetToIndices("global_idx")};
      var input_indices: ${l.type.indices};
      for (var i = 0; i < ${r.length}; i++) {
        let input_dim_i = ${l.indicesGet("uniforms.input_shape","i")};
        let input_dim_value = ${d.indicesGet("output_indices","i")}  % input_dim_i;

        ${l.indicesSet("input_indices","i","input_dim_value")}
      }
      ${d.setByOffset("global_idx",l.getByIndices("input_indices"))}
    }`;return{name:"Tile",shaderCache:{hint:`${i}`,inputDependencies:["rank"]},getRunData:()=>({outputs:[{dims:a,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(n/64)},programUniforms:[{type:12,data:n},...F(e[0].dims,a)]}),getShaderSource:p}},gc=e=>{Eu(e.inputs),e.compute(ya(e.inputs),{inputs:[0]})}}),Cu,qi,wc,Iu,Li,$c,Am=D(()=>{"use strict";Q(),te(),ve(),Da(),re(),mc(),yc(),yt(),Cu=(e,t)=>{let r=e[0],i=e[1],a=e[2],n=e[3],s=e[4];if(r.dims.length!==3&&r.dims.length!==5)throw new Error("Input query is expected to have 3 or 5 dimensions");let l=!1,d=r.dims[0],p=r.dims[1],h=r.dims.length===3?l?r.dims[2]/3:r.dims[2]:t.numHeads*r.dims[4],u=p,m=0,$=0,g=Math.floor(h/t.numHeads),y=n&&n.dims.length!==0,x=s&&s.dims.length!==0,b=!0;if(y&&x){if(n.dims.length!==4)throw new Error('Input "past_key" is expected to have 4 dimensions');if(s.dims.length!==4)throw new Error('Input "past_value" is expected to have 4 dimensions');b?(m=n.dims[1],$=n.dims[1]):(m=n.dims[2],$=n.dims[2])}else if(y||x)throw new Error('Input "past_key" and "past_value" shall be both present or both absent');let _;if(i){if(r.dims.length!==3)throw new Error('Input "query" is expected to have 3 dimensions when key is given');if(i.dims.length<3||i.dims.length>5)throw new Error('Input "key" is expected to have 3, 4, or 5 dimensions');if(r.dims[0]!==i.dims[0])throw new Error('Input "query" and "key" shall have same dim 0 (batch size)');if(i.dims.length===3){if(r.dims[2]%i.dims[2]!==0)throw new Error('Dimension 2 of "query" should be a multiple of "key"');_=2,u=i.dims[1]}else if(i.dims.length===5){if(i.dims[2]!==t.numHeads||i.dims[3]!==2||i.dims[4]!==g)throw new Error('Expect "key" shape (batch_size, kv_sequence_length, num_heads, 2, head_size) for packed kv');if(a)throw new Error('Expect "value" be none when "key" has packed kv format.');_=5,u=i.dims[1]}else{if(i.dims[1]!==t.numHeads||i.dims[3]!==g)throw new Error('Expect "key" shape (batch_size, num_heads, kv_sequence_length, head_size) for past_key');_=0,u=i.dims[2]}}else{if(r.dims.length!==3&&r.dims.length!==5)throw new Error('Input "query" is expected to have 3 or 5 dimensions when key is empty');if(r.dims.length===5&&(r.dims[2]!==t.numHeads||r.dims[3]!==3))throw new Error('Expect "query" shape (batch_size, kv_sequence_length, num_heads, 3, head_size) for packed kv');_=3}let S=0,E=!1,T=h;if(a){if(a.dims.length!==3&&a.dims.length!==4)throw new Error('Input "value" is expected to have 3 or 4 dimensions');if(r.dims[0]!==a.dims[0])throw new Error('Input "query" and "value" shall have same dim 0 (batch_size)');if(a.dims.length===3){if(u!==a.dims[1])throw new Error('Input "key" and "value" shall have the same dim 1 (kv_sequence_length)');T=a.dims[2]}else{if(u!==a.dims[2])throw new Error('Input "past_key" and "past_value" shall have the same dim 2 (kv_sequence_length)');T=a.dims[1]*a.dims[3],E=!0}}let I=m+u;return{batchSize:d,sequenceLength:p,pastSequenceLength:m,kvSequenceLength:u,totalSequenceLength:I,maxSequenceLength:$,inputHiddenSize:0,hiddenSize:h,vHiddenSize:T,headSize:g,vHeadSize:Math.floor(T/t.kvNumHeads),numHeads:t.numHeads,kvNumHeads:t.kvNumHeads,nReps:t.numHeads/t.kvNumHeads,pastPresentShareBuffer:!1,maskType:S,scale:t.scale,broadcastResPosBias:!1,passPastInKv:E,qkvFormat:_,isPastkvBSNH:b}},qi=(e,t,r,i)=>{let a=[i.batchSize,i.totalSequenceLength,i.kvNumHeads,i.headSize],n=4,s=A.size(a)/n,l=i.totalSequenceLength,d=H("present_kv",r,a.length,n),p=B("new_kv",e.dataType,e.dims.length,n),h=t?B("past_kv",t.dataType,t.dims.length,n):void 0,u=Math.ceil(i.headSize/n),m={x:l,y:e.dims[0],z:1},$=t?["rank","rank"]:["rank"],g=[{type:12,data:s},{type:12,data:i.pastSequenceLength},{type:12,data:i.kvSequenceLength},{type:12,data:i.totalSequenceLength}],y=[p];h?(g.push(...F(e.dims),...F(t.dims),...F(a)),y.push(h)):g.push(...F(e.dims),...F(a));let x=[{name:"output_size",type:"u32"},{name:"past_seqlen",type:"u32"},{name:"new_seqlen",type:"u32"},{name:"present_seqlen",type:"u32"}],b=`      let past_batch_stride = uniforms.past_seqlen * num_heads * H;
        var past_head_stride = uniforms.past_seqlen * H;
        if (is_bsnh) {
          past_head_stride = H;
        }
        let in_offset = b * past_batch_stride + s * row_stride + n * past_head_stride + h;
        present_kv[out_offset] = past_kv[in_offset];`,_=`      let new_batch_stride = uniforms.new_seqlen * num_heads * H;
        let new_row_stride = num_heads * H;
        let new_head_stride = H;
        let in_offset = b * new_batch_stride + (s - past_seqlen) * new_row_stride + n * new_head_stride + h;
        present_kv[out_offset] = new_kv[in_offset];`,S=t?`if (s < past_seqlen) {
        ${b}
        } else if (s < past_seqlen + uniforms.new_seqlen) {
        ${_}
        }`:`if (s < past_seqlen + uniforms.new_seqlen) {
          ${_}
        }`,E=T=>`

  ${T.registerUniforms(x).declareVariables(...y,d)}
  ${T.mainStart([u,i.kvNumHeads,1])}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
    var indices = ${d.offsetToIndices("global_idx")};
    let h = local_id.x;
    let n = local_id.y;
    let s = workgroup_id.x;
    let b = workgroup_id.y;
    let num_heads = ${i.kvNumHeads}u;
    let H = ${u}u;

    let present_seqlen = uniforms.present_seqlen;
    let present_batch_stride = present_seqlen * num_heads * H;
    var row_stride = H;
    let is_bsnh = ${i.isPastkvBSNH};

    if (is_bsnh) {
      row_stride = num_heads * H;
    }
    var present_head_stride = present_seqlen * H;
    if (is_bsnh) {
      present_head_stride = H;
    }

    let past_seqlen = uniforms.past_seqlen;

    let out_offset = b * present_batch_stride + s * row_stride + n * present_head_stride + h;
    ${S}
  }`;return{name:"ConcatPastNew",shaderCache:{hint:`${i.kvNumHeads}${u}${!!t}`,inputDependencies:$},getRunData:()=>({outputs:[{dims:a,dataType:r}],dispatchGroup:m,programUniforms:g}),getShaderSource:E}},wc=e=>he({...e}),Iu=he({perm:[0,2,1,3]}),Li=(e,t,r,i,a)=>{let n=t,s=i.kvNumHeads,l=i.nReps;return t.dims.length===3&&i.kvSequenceLength!==0&&(n=t.reshape([i.batchSize,i.kvSequenceLength,s,i.headSize])),r?n=e.compute(qi(n,r,n.dataType,i),{inputs:[n,r],outputs:[i.isPastkvBSNH?a:-1]})[0]:n=e.compute(qi(n,void 0,n.dataType,i),{inputs:[n],outputs:[i.isPastkvBSNH?a:-1]})[0],l!==1&&(n=e.compute(ya([n],[1,1,1,l]),{inputs:[n],outputs:[-1]})[0],n=n.reshape([i.batchSize,i.totalSequenceLength,s*l,i.headSize])),e.compute(Me(n,Iu.perm),{inputs:[n],outputs:[-1]})[0]},$c=(e,t)=>{let r=Cu(e.inputs,t);if(e.inputs[0].dims.length===5)throw new Error("Packed QKV is not implemented");if(e.inputs[1]?.dims.length===5)throw new Error("Packed KV is not implemented");let i=tr(e,r.batchSize,r.numHeads,r.sequenceLength,r.headSize,e.inputs[0],void 0,0),a=e.inputs[3]&&e.inputs[3].dims.length!==0?e.inputs[3]:void 0,n=e.inputs[4]&&e.inputs[4].dims.length!==0?e.inputs[4]:void 0,s=Li(e,e.inputs[1],a,r,1),l=Li(e,e.inputs[2],n,r,2);ir(e,i,s,l,void 0,void 0,void 0,void 0,void 0,r,t)}}),Vi,zu,Au,_c,Om=D(()=>{"use strict";Q(),te(),yt(),re(),Vi=(e,t,r,i,a,n,s,l)=>{let d=_e(n),p=d===1?"f32":`vec${d}f`,h=d===1?"vec2f":`mat2x${d}f`,u=a*s,m=[a,s,n/d],$=[a,s,2],g=["rank","type","type"],y=[];y.push(...F(m,$));let x=b=>{let _=B("x",t.dataType,3,d),S=B("scale",r.dataType,r.dims),E=B("bias",i.dataType,i.dims),T=H("output",1,3,2),I=[_,S,E,T],C=64;return`
  var<workgroup> workgroup_shared : array<${h}, ${C}>;
  const workgroup_size = ${C}u;
  ${b.declareVariables(...I)}
  ${b.mainStart(C)}
    let batch = workgroup_index / uniforms.x_shape[1];
    let channel = workgroup_index % uniforms.x_shape[1];
    let hight = uniforms.x_shape[2];
    // initialize workgroup memory
    var sum = ${p}(0);
    var squared_sum = ${p}(0);
    for (var h = local_idx; h < hight; h += workgroup_size) {
      let value = ${p}(${_.get("batch","channel","h")});
      sum += value;
      squared_sum += value * value;
    }
    workgroup_shared[local_idx] = ${h}(sum, squared_sum);
    workgroupBarrier();

    for (var currSize = workgroup_size >> 1;  currSize > 0; currSize = currSize >> 1) {
      if (local_idx < currSize) {
        workgroup_shared[local_idx] = workgroup_shared[local_idx] + workgroup_shared[local_idx + currSize];
      }
      workgroupBarrier();
    }
    if (local_idx == 0) {
      let sum_final = ${ht("workgroup_shared[0][0]",d)} / f32(hight * ${d});
      let squared_sum_final = ${ht("workgroup_shared[0][1]",d)} / f32(hight * ${d});

      let inv_std_dev = inverseSqrt(squared_sum_final - sum_final * sum_final + f32(${l}));
      let channel_scale = inv_std_dev * f32(scale[channel]);
      let channel_shift = f32(bias[channel]) - sum_final * channel_scale;
      output[workgroup_index] = vec2f(channel_scale, channel_shift);
    }
  }`};return e.compute({name:"InstanceNormComputeChannelScaleShift",shaderCache:{hint:`${d};${l}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:$,dataType:1}],dispatchGroup:{x:u},programUniforms:y}),getShaderSource:x},{inputs:[t,r,i],outputs:[-1]})[0]},zu=(e,t,r)=>{let i=t[0].dims,a=i,n=2,s=i[0],l=i[1],d=A.sizeFromDimension(i,n),p=_e(d),h=A.size(a)/p,u=Vi(e,t[0],t[1],t[2],s,d,l,r.epsilon),m=[s,l,d/p],$=[s,l],g=["type","none"],y=x=>{let b=B("x",t[0].dataType,m.length,p),_=B("scale_shift",1,$.length,2),S=H("output",t[0].dataType,m.length,p),E=[b,_,S];return`
  ${x.registerUniform("output_size","u32").declareVariables(...E)}
  ${x.mainStart()}
  ${x.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
      let outputIndices = ${S.offsetToIndices("global_idx")};
      let batch = outputIndices[0];
      let channel = outputIndices[1];
      let scale_shift = ${_.getByIndices("vec2<u32>(batch, channel)")};
      let value = ${b.getByOffset("global_idx")} * ${S.type.value}(scale_shift.x) + ${S.type.value}(scale_shift.y);
      ${S.setByOffset("global_idx","value")};
  }`};e.compute({name:"InstanceNormalization",shaderCache:{hint:`${p}`,inputDependencies:g},getRunData:()=>({outputs:[{dims:a,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(h/64)},programUniforms:[{type:12,data:h},...F(m,$,m)]}),getShaderSource:y},{inputs:[t[0],u]})},Au=(e,t,r)=>{let i=t[0].dims,a=i,n=i[0],s=i[i.length-1],l=A.sizeFromDimension(i,1)/s,d=_e(s),p=A.size(a)/d,h=[{type:12,data:l},{type:12,data:Math.floor(s/d)}],u=["type","type"],m=[0,i.length-1];for(let x=0;x<i.length-2;x++)m.push(x+1);let $=e.compute(Me(e.inputs[0],m),{inputs:[e.inputs[0]],outputs:[-1]})[0],g=Vi(e,$,t[1],t[2],n,l,s,r.epsilon),y=x=>{let b=xe(t[0].dataType),_=d===1?"vec2f":`mat${d}x2f`,S=I=>{let C=I===0?"x":"y",P=d===1?"f32":`vec${d}f`;switch(d){case 1:return`${b}(${P}(scale.${C}))`;case 2:return`vec2<${b}>(${P}(scale[0].${C}, scale[1].${C}))`;case 4:return`vec4<${b}>(${P}(scale[0].${C}, scale[1].${C}, scale[2].${C}, scale[3].${C}))`;default:throw new Error(`Not supported compoents ${d}`)}},E=B("input",t[0].dataType,t[0].dims,d),T=H("output",t[0].dataType,a,d);return`
  @group(0) @binding(0) var<storage, read> input : array<${E.type.storage}>;
  @group(0) @binding(1) var<storage, read> scale_input : array<${_}>;
  @group(0) @binding(2) var<storage, read_write> output : array<${T.type.storage}>;
  struct Uniforms {H: u32, C : u32};
  @group(0) @binding(3) var<uniform> uniforms: Uniforms;

  ${x.mainStart()}
    let current_image_number = global_idx / (uniforms.C * uniforms.H);
    let current_channel_number = global_idx % uniforms.C;

    let scale_offset = current_image_number * uniforms.C + current_channel_number;
    let scale = scale_input[scale_offset];
    output[global_idx] = fma(input[global_idx], ${S(0)}, ${S(1)});
  }`};e.compute({name:"InstanceNormalizationNHWC",shaderCache:{hint:`${d}`,inputDependencies:u},getRunData:()=>({outputs:[{dims:a,dataType:t[0].dataType}],dispatchGroup:{x:Math.ceil(p/64)},programUniforms:h}),getShaderSource:y},{inputs:[t[0],g]})},_c=(e,t)=>{t.format==="NHWC"?Au(e,e.inputs,t):zu(e,e.inputs,t)}}),Ou,Ru,vc,Rm=D(()=>{"use strict";Q(),te(),re(),Ou=e=>{if(!e||e.length<2)throw new Error("layerNorm requires at least 2 inputs.")},Ru=(e,t,r)=>{let i=t.simplified,a=e[0].dims,n=e[1],s=!i&&e[2],l=a,d=A.normalizeAxis(t.axis,a.length),p=A.sizeToDimension(a,d),h=A.sizeFromDimension(a,d),u=A.size(n.dims),m=s?A.size(s.dims):0;if(u!==h||s&&m!==h)throw new Error(`Size of X.shape()[axis:] == ${h}.
       Size of scale and bias (if provided) must match this.
       Got scale size of ${u} and bias size of ${m}`);let $=[];for(let T=0;T<a.length;++T)T<d?$.push(a[T]):$.push(1);let g=_e(h),y=["type","type"],x=[{type:12,data:p},{type:1,data:h},{type:12,data:Math.floor(h/g)},{type:1,data:t.epsilon}];s&&y.push("type");let b=r>1,_=r>2,S=T=>{let I=xe(e[0].dataType),C=[B("x",e[0].dataType,e[0].dims,g),B("scale",n.dataType,n.dims,g)];s&&C.push(B("bias",s.dataType,s.dims,g)),C.push(H("output",e[0].dataType,l,g)),b&&C.push(H("mean_data_output",1,$)),_&&C.push(H("inv_std_output",1,$));let P=[{name:"norm_count",type:"u32"},{name:"norm_size",type:"f32"},{name:"norm_size_vectorized",type:"u32"},{name:"epsilon",type:"f32"}];return`
  ${T.registerUniforms(P).declareVariables(...C)}
  ${T.mainStart()}
    ${T.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.norm_count")}
    let offset = global_idx * uniforms.norm_size_vectorized;
    var mean_vector = ${ua("f32",g)};
    var mean_square_vector = ${ua("f32",g)};

    for (var h: u32 = 0u; h < uniforms.norm_size_vectorized; h++) {
      let value = ${Ut(I,g,"x[h + offset]")};
      mean_vector += value;
      mean_square_vector += value * value;
    }
    let mean = ${ht("mean_vector",g)} / uniforms.norm_size;
    let inv_std_dev = inverseSqrt(${ht("mean_square_vector",g)} / uniforms.norm_size ${i?"":"- mean * mean"} + uniforms.epsilon);

    for (var j: u32 = 0; j < uniforms.norm_size_vectorized; j++) {
      let f32input = ${Ut(I,g,"x[j + offset]")};
      let f32scale = ${Ut(I,g,"scale[j]")};
      output[j + offset] = ${C[0].type.value}((f32input ${i?"":"- mean"}) * inv_std_dev * f32scale
        ${s?`+ ${Ut(I,g,"bias[j]")}`:""}
      );
    }

    ${b?"mean_data_output[global_idx] = mean":""};
    ${_?"inv_std_output[global_idx] = inv_std_dev":""};
  }`},E=[{dims:l,dataType:e[0].dataType}];return b&&E.push({dims:$,dataType:1}),_&&E.push({dims:$,dataType:1}),{name:"LayerNormalization",shaderCache:{hint:`${g};${r};${i}`,inputDependencies:y},getRunData:()=>({outputs:E,dispatchGroup:{x:Math.ceil(p/64)},programUniforms:x}),getShaderSource:S}},vc=(e,t)=>{Ou(e.inputs),e.compute(Ru(e.inputs,t,e.outputCount))}}),Bu,Mu,Pu,bc,xc,Bm=D(()=>{"use strict";Q(),te(),ve(),re(),Bu=(e,t)=>{if(e.length<3||e.length>4)throw new Error("MatMulNBits requires 3 or 4 inputs");let r=e[0],i=r.dims.length;if(r.dims[i-1]!==t.k)throw new Error("The last dim of input shape does not match the k value");let a=Math.floor((t.k+t.blockSize-1)/t.blockSize),n=t.blockSize/8*t.bits,s=e[1];if(!A.areEqual(s.dims,[t.n,a,n]))throw new Error("The second inputs must be 3D tensor with shape N X nBlocksPerCol X blobSize");let l=e[2].dims;if(A.size(l)!==t.n*a)throw new Error("scales input size error.");if(e.length===4){let d=e[3].dims,p=t.bits>4?t.n*a:t.n*Math.floor((a+1)/2);if(A.size(d)!==p)throw new Error("zeroPoints input size error.")}},Mu=(e,t)=>{let r=e[0].dims,i=r.length,a=r[i-2],n=t.k,s=t.n,l=r.slice(0,i-2),d=A.size(l),p=e[1].dims[2]/4,h=e[0].dataType,u=_e(t.k),m=_e(p),$=_e(s),g=l.concat([a,s]),y=a>1&&s/$%2===0?2:1,x=A.size(g)/$/y,b=64,_=[],S=[d,a,n/u],E=A.convertShape(e[1].dims).slice();E.splice(-1,1,p/m),_.push(...F(S)),_.push(...F(E)),_.push(...F(e[2].dims)),e.length===4&&_.push(...F(A.convertShape(e[3].dims)));let T=[d,a,s/$];_.push(...F(T));let I=C=>{let P=S.length,L=B("a",e[0].dataType,P,u),W=B("b",12,E.length,m),X=B("scales",e[2].dataType,e[2].dims.length),Z=[L,W,X],J=e.length===4?B("zero_points",12,e[3].dims.length):void 0;J&&Z.push(J);let se=T.length,ue=H("output",e[0].dataType,se,$),V=xe(e[0].dataType),de=(()=>{switch(u){case 1:return`array<${V}, 8>`;case 2:return`mat4x2<${V}>`;case 4:return`mat2x4<${V}>`;default:throw new Error(`${u}-component is not supported.`)}})(),oe=()=>{let R=`
          // reuse a data
            var input_offset = ${L.indicesToOffset(`${L.type.indices}(batch, row, word_offset)`)};
            var a_data: ${de};
            for (var j: u32 = 0; j < ${8/u}; j++) {
              a_data[j] = ${L.getByOffset("input_offset")};
              input_offset++;
            }
          `;for(let N=0;N<$*y;N++)R+=`
            b_value = ${m===1?`b${N}_data`:`b${N}_data[i]`};
            b_value_lower = unpack4xU8(b_value & b_mask);
            b_value_upper = unpack4xU8((b_value >> 4) & b_mask);
            b_quantized_values = ${de}(${Array.from({length:4},(ee,fe)=>`${V}(b_value_lower[${fe}]), ${V}(b_value_upper[${fe}])`).join(", ")});
            b_dequantized_values = ${u===1?`${de}(${Array.from({length:8},(ee,fe)=>`(b_quantized_values[${fe}] - ${J?`zero_point${N}`:"zero_point"}) * scale${N}`).join(", ")});`:`(b_quantized_values - ${de}(${Array(8).fill(`${J?`zero_point${N}`:"zero_point"}`).join(",")})) * scale${N};`};
            workgroup_shared[local_id.x * ${y} + ${Math.floor(N/$)}]${$>1?`[${N%$}]`:""} += ${Array.from({length:8/u},(ee,fe)=>`${u===1?`a_data[${fe}] * b_dequantized_values[${fe}]`:`dot(a_data[${fe}], b_dequantized_values[${fe}])`}`).join(" + ")};
          `;return R},j=()=>{let R=`
            var col_index = col * ${$};
            ${J?`
            let zero_point_bytes_per_col = (nBlocksPerCol + 1) / 2;
            var zero_point_byte_count: u32;
            var zero_point_word_index: u32;
            var zero_point_byte_offset: u32;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            var zero_point_bits_offset: u32;
            var zero_point_word: u32;`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${V}(8);`}
            `;for(let N=0;N<$*y;N++)R+=`
            let scale${N} = ${X.getByOffset("col_index * nBlocksPerCol + block")};
            ${J?`
            zero_point_byte_count = col_index * zero_point_bytes_per_col + (block >> 0x1u);
            zero_point_word_index = zero_point_byte_count >> 0x2u;
            zero_point_byte_offset = zero_point_byte_count & 0x3u;
            zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            zero_point_word = ${J.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point${N} = ${V}((zero_point_word) & 0xFu);`:""}
            col_index += 1;`;return R},ie=()=>{let R=`col_index = col * ${$};`;for(let N=0;N<$*y;N++)R+=`
            let b${N}_data = ${W.getByIndices(`${W.type.indices}(col_index, block, word)`)};
            col_index += 1;`;return R+=`
            var b_value: u32;
            let b_mask: u32 = 0x0F0F0F0Fu;
            var b_value_lower: vec4<u32>;
            var b_value_upper: vec4<u32>;
            var b_quantized_values: ${de};
            var b_dequantized_values: ${de};`,R};return`
        var<workgroup> workgroup_shared: array<${ue.type.value}, ${y*b}>;
        ${C.declareVariables(...Z,ue)}
        ${C.mainStart([b,1,1])}
          let output_indices = ${ue.offsetToIndices(`(global_idx / ${b}) * ${y}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let nBlocksPerCol = uniforms.b_shape[1];

          for (var block = local_id.x; block < nBlocksPerCol; block += ${b}) {
            //process one block
            var word_offset: u32 = block * ${t.blockSize/u};
            ${j()}
            for (var word: u32 = 0; word < ${p}; word += ${m}) {
              ${ie()}
              for (var i: u32 = 0; i < ${m}; i++) {
                ${oe()}
                word_offset += ${8/u};
              }
            }
          }
          workgroupBarrier();

          if (local_id.x < ${y}) {
            var output_value: ${ue.type.value} = ${ue.type.value}(0);
            var workgroup_shared_offset: u32 = local_id.x;
            for (var b: u32 = 0u; b < ${b}u; b++) {
              output_value += workgroup_shared[workgroup_shared_offset];
              workgroup_shared_offset += ${y};
            }
            ${ue.setByIndices(`${ue.type.indices}(batch, row, col + local_id.x)`,"output_value")};
          }
        }`};return{name:"MatMulNBits",shaderCache:{hint:`${t.blockSize};${t.bits};${u};${m};${$};${y};${b}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:g,dataType:h}],dispatchGroup:{x},programUniforms:_}),getShaderSource:I}},Pu=(e,t)=>{let r=e[0].dims,i=r.length,a=r[i-2],n=t.k,s=t.n,l=r.slice(0,i-2),d=A.size(l),p=e[1].dims[2]/4,h=e[0].dataType,u=_e(t.k),m=_e(p),$=l.concat([a,s]),g=128,y=s%8===0?8:s%4===0?4:1,x=g/y,b=x*m*8,_=b/u,S=b/t.blockSize,E=A.size($)/y,T=[],I=[d,a,n/u],C=A.convertShape(e[1].dims).slice();C.splice(-1,1,p/m),T.push(...F(I)),T.push(...F(C)),T.push(...F(e[2].dims)),e.length===4&&T.push(...F(A.convertShape(e[3].dims)));let P=[d,a,s];T.push(...F(P));let L=W=>{let X=I.length,Z=B("a",e[0].dataType,X,u),J=B("b",12,C.length,m),se=B("scales",e[2].dataType,e[2].dims.length),ue=[Z,J,se],V=e.length===4?B("zero_points",12,e[3].dims.length):void 0;V&&ue.push(V);let de=P.length,oe=H("output",e[0].dataType,de),j=xe(e[0].dataType),ie=()=>{switch(u){case 1:return`
          let a_data0 = vec4<${j}>(sub_a[word_offset], sub_a[word_offset + 1], sub_a[word_offset + 2], sub_a[word_offset + 3]);
          let a_data1 = vec4<${j}>(sub_a[word_offset + 4], sub_a[word_offset + 5], sub_a[word_offset + 6], sub_a[word_offset + 7]);`;case 2:return`
          let a_data0 = vec4<${j}>(sub_a[word_offset], sub_a[word_offset + 1]);
          let a_data1 = vec4<${j}>(sub_a[word_offset + 2], sub_a[word_offset + 3]);`;case 4:return`
          let a_data0 = sub_a[word_offset];
          let a_data1 = sub_a[word_offset + 1];`;default:throw new Error(`${u}-component is not supported.`)}};return`
        var<workgroup> sub_a: array<${Z.type.value}, ${_}>;
        var<workgroup> inter_results: array<array<${oe.type.value}, ${x}>, ${y}>;
        ${W.declareVariables(...ue,oe)}
        ${W.mainStart([x,y,1])}
          let output_indices = ${oe.offsetToIndices(`workgroup_index * ${y}`)};
          let col = output_indices[2];
          let row = output_indices[1];
          let batch = output_indices[0];
          let n_blocks_per_col = uniforms.b_shape[1];
          let num_tiles =  (n_blocks_per_col - 1) / ${S} + 1;

          // Loop over shared dimension.
          for (var tile: u32 = 0; tile < num_tiles; tile += 1) {
            let a_col_start = tile * ${_};
            // load one tile A data into shared memory.
            for (var a_offset = local_idx; a_offset < ${_}; a_offset += ${g})
            {
              let a_col = a_col_start + a_offset;
              if (a_col < uniforms.a_shape[2])
              {
                sub_a[a_offset] = ${Z.getByIndices(`${Z.type.indices}(batch, row, a_col)`)};
              } else {
                sub_a[a_offset] = ${Z.type.value}(0);
              }
            }
            workgroupBarrier();

            // each thread process one block
            let b_row = col + local_id.y;
            let block = tile * ${S} + local_id.x;
            ${V?`
            let zero_point_bytes_per_col = (n_blocks_per_col + 1) / 2;
            let zero_point_byte_count = b_row * zero_point_bytes_per_col + (block >> 0x1u);
            let zero_point_word_index = zero_point_byte_count >> 0x2u;
            let zero_point_byte_offset = zero_point_byte_count & 0x3u;
            let zero_point_nibble_offset: u32 = block & 0x1u;
            let zero_point_bits_offset = (zero_point_byte_offset << 3) + (zero_point_nibble_offset << 2);
            let zero_point_word = ${V.getByOffset("zero_point_word_index")} >> zero_point_bits_offset;
            let zero_point = ${j}((zero_point_word) & 0xFu);`:`
            // The default zero point is 8 for unsigned 4-bit quantization.
            let zero_point = ${j}(8);`}
            let scale = ${se.getByOffset("b_row * n_blocks_per_col + block")};
            let b_data = ${J.getByIndices(`${J.type.indices}(b_row, block, 0)`)};
            var word_offset = local_id.x * ${t.blockSize/u};
            for (var i: u32 = 0; i < ${m}; i++) {
              ${ie()}
              let b_value = ${m===1?"b_data":"b_data[i]"};
              let b_value_lower = unpack4xU8(b_value & 0x0F0F0F0Fu);
              let b_value_upper = unpack4xU8((b_value >> 4) & 0x0F0F0F0Fu);
              let b_quantized_values = mat2x4<${j}>(${Array.from({length:4},(R,N)=>`${j}(b_value_lower[${N}]), ${j}(b_value_upper[${N}])`).join(", ")});
              let b_dequantized_values = (b_quantized_values - mat2x4<${j}>(${Array(8).fill("zero_point").join(",")})) * scale;
              inter_results[local_id.y][local_id.x] += ${Array.from({length:2},(R,N)=>`${`dot(a_data${N}, b_dequantized_values[${N}])`}`).join(" + ")};
              word_offset += ${8/u};
            }
            workgroupBarrier();
          }

          if (local_idx < ${y}) {
            var output_value: ${oe.type.value} = ${oe.type.value}(0);
            for (var b = 0u; b < ${x}; b++) {
              output_value += inter_results[local_idx][b];
            }
            if (col + local_idx < uniforms.output_shape[2])
            {
              ${oe.setByIndices(`${oe.type.indices}(batch, row, col + local_idx)`,"output_value")}
            }
          }
        }`};return{name:"BlockwiseMatMulNBits32",shaderCache:{hint:`${t.blockSize};${u};${m};${x};${y}`,inputDependencies:Array(e.length).fill("rank")},getRunData:()=>({outputs:[{dims:$,dataType:h}],dispatchGroup:{x:E},programUniforms:T}),getShaderSource:L}},bc=(e,t)=>{Bu(e.inputs,t),t.blockSize===32&&e.adapterInfo.isVendor("intel")&&e.adapterInfo.isArchitecture("gen-12lp")?e.compute(Pu(e.inputs,t)):e.compute(Mu(e.inputs,t))},xc=e=>he(e)}),Du,Nu,Uu,Wu,qu,Lu,Vu,ju,Sc,Mm=D(()=>{"use strict";Q(),te(),re(),Du=e=>{if(!e||e.length<1)throw new Error("Too few inputs");if(e[0].dataType!==1&&e[0].dataType!==10)throw new Error("Input type must be float or float16.");if(e.length>=2){let t=e[0].dims.length*2===e[1].dims[0];if(e.length===4&&(t=e[3].dims[0]*2===e[1].dims[0]),!t)throw new Error("The pads should be a 1D tensor of shape [2 * input_rank] or [2 * num_axes].")}},Nu=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
            k = i32(${e.indicesGet("indices",a)}) - ${G("uniforms.pads",a,r)};
            if (k < 0) {
              break;
            }
            if (k >= i32(${G("uniforms.x_shape",a,t)})) {
              break;
            }
            offset += k * i32(${G("uniforms.x_strides",a,t)});
        `;return`
          value = ${e.type.value}(uniforms.constant_value);
          for (var i = 0; i < 1; i++) {
            var offset = 0;
            var k = 0;
            ${i}
            value = x[offset];
          }
      `},Uu=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${G("uniforms.pads",a,r)};
                if (k < 0) {
                  k = -k;
                }
                {
                  let _2n_1 = 2 * (i32(${G("uniforms.x_shape",a,t)}) - 1);
                  k = k % _2n_1;
                  if(k >= i32(${G("uniforms.x_shape",a,t)})) {
                    k = _2n_1 - k;
                  }
                }
                offset += k * i32(${G("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Wu=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${G("uniforms.pads",a,r)};
                if (k < 0) {
                  k = 0;
                }
                if (k >= i32(${G("uniforms.x_shape",a,t)})) {
                  k = i32(${G("uniforms.x_shape",a,t)}) - 1;
                }
                offset += k * i32(${G("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},qu=(e,t,r)=>{let i="";for(let a=t-1;a>=0;--a)i+=`
                k = i32(${e.indicesGet("indices",a)}) - ${G("uniforms.pads",a,r)};
                if (k < 0)  {
                  k += i32(${G("uniforms.x_shape",a,t)}]);
                }
                if (k >= i32(${G("uniforms.x_shape",a,t)})) {
                  k -= i32(${G("uniforms.x_shape",a,t)});
                }
                offset += k * i32(${G("uniforms.x_strides",a,t)});
            `;return`
              var offset = 0;
              var k = 0;
              ${i}
              value = x[offset];
          `},Lu=(e,t,r)=>{switch(r.mode){case 0:return Nu(e,t,r.pads.length);case 1:return Uu(e,t,r.pads.length);case 2:return Wu(e,t,r.pads.length);case 3:return qu(e,t,r.pads.length);default:throw new Error("Invalid mode")}},Vu=(e,t)=>{let r=A.padShape(e[0].dims.slice(),t.pads),i=e[0].dims,a=A.size(r),n=[{type:12,data:a},{type:6,data:t.pads}],s=e.length>=3&&e[2].data;t.mode===0&&n.push({type:s?e[2].dataType:1,data:t.value}),n.push(...F(e[0].dims,r));let l=["rank"],d=p=>{let h=H("output",e[0].dataType,r.length),u=B("x",e[0].dataType,i.length),m=u.type.value,$=Lu(h,i.length,t),g=[{name:"output_size",type:"u32"},{name:"pads",type:"i32",length:t.pads.length}];return t.mode===0&&g.push({name:"constant_value",type:s?m:"f32"}),`
            ${p.registerUniforms(g).declareVariables(u,h)}
            ${p.mainStart()}
            ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}

            let indices = ${h.offsetToIndices("global_idx")};

            var value = ${m}(0);
            ${$}
            output[global_idx] = value;
        }`};return{name:"Pad",shaderCache:{hint:`${t.mode}${s}`,inputDependencies:l},getRunData:()=>({outputs:[{dims:r,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(A.size(r)/64)},programUniforms:n}),getShaderSource:d}},ju=(e,t)=>{if(e.length>1){let r=e[1].getBigInt64Array(),i=e.length>=3&&e[2].data?e[2].dataType===10?e[2].getUint16Array()[0]:e[2].getFloat32Array()[0]:0,a=e[0].dims.length,n=new Int32Array(2*a).fill(0);if(e.length>=4){let l=e[3].getBigInt64Array();for(let d=0;d<l.length;d++)n[Number(l[d])]=Number(r[d]),n[Number(l[d])+a]=Number(r[d+l.length])}else r.forEach((l,d)=>n[Number(d)]=Number(l));let s=[];return n.forEach(l=>s.push(l)),{mode:t.mode,value:i,pads:s}}else return t},Sc=(e,t)=>{Du(e.inputs);let r=ju(e.inputs,t);e.compute(Vu(e.inputs,r),{inputs:[0]})}}),Ht,ji,Fi,Gi,Hi,Fu,Gu,Ki,Yi,kc,Ec,Zi,Tc,Cc,Qi,Ic,zc,Ac,Oc,Pm=D(()=>{"use strict";He(),Q(),te(),re(),Ht=e=>{if(ge.webgpu.validateInputContent&&(!e||e.length!==1))throw new Error("Pool ops requires 1 input.")},ji=(e,t,r)=>{let i=t.format==="NHWC",a=e.dims.slice();i&&a.splice(1,0,a.pop());let n=Object.hasOwnProperty.call(t,"dilations"),s=t.kernelShape.slice(),l=t.strides.slice(),d=n?t.dilations.slice():[],p=t.pads.slice();Nr.adjustPoolAttributes(r,a,s,l,d,p);let h=Nr.computePoolOutputShape(r,a,l,d,s,p,t.autoPad),u=Object.assign({},t);n?Object.assign(u,{kernelShape:s,strides:l,pads:p,dilations:d,cacheKey:t.cacheKey}):Object.assign(u,{kernelShape:s,strides:l,pads:p,cacheKey:t.cacheKey});let m=h.slice();return m.push(m.splice(1,1)[0]),[u,i?m:h]},Fi=(e,t)=>{let r=t.format==="NHWC",i=A.size(e),a=A.size(t.kernelShape),n=[{type:12,data:i},{type:12,data:a}],s=[{name:"outputSize",type:"u32"},{name:"kernelSize",type:"u32"}];if(t.kernelShape.length<=2){let l=t.kernelShape[t.kernelShape.length-1],d=t.strides[t.strides.length-1],p=t.pads[t.pads.length/2-1],h=t.pads[t.pads.length-1],u=!!(p+h);n.push({type:12,data:l},{type:12,data:d},{type:12,data:p},{type:12,data:h}),s.push({name:"kw",type:"u32"},{name:"sw",type:"u32"},{name:"pwStart",type:"u32"},{name:"pwEnd",type:"u32"});let m=!1;if(t.kernelShape.length===2){let $=t.kernelShape[t.kernelShape.length-2],g=t.strides[t.strides.length-2],y=t.pads[t.pads.length/2-2],x=t.pads[t.pads.length-2];m=!!(y+x),n.push({type:12,data:$},{type:12,data:g},{type:12,data:y},{type:12,data:x}),s.push({name:"kh",type:"u32"},{name:"sh",type:"u32"},{name:"phStart",type:"u32"},{name:"phEnd",type:"u32"})}return[n,s,!0,u,m]}else{if(r)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let l=A.computeStrides(t.kernelShape);n.push({type:12,data:l},{type:12,data:t.pads},{type:12,data:t.strides}),s.push({name:"kernelStrides",type:"u32",length:l.length},{name:"pads",type:"u32",length:t.pads.length},{name:"strides",type:"u32",length:t.strides.length});let d=t.pads.reduce((p,h)=>p+h);return[n,s,!!d,!1,!1]}},Gi=(e,t,r,i,a,n,s,l,d,p,h,u)=>{let m=a.format==="NHWC",$=t.type.value,g=H("output",t.type.tensor,i);if(a.kernelShape.length<=2){let y="",x="",b="",_=r-(m?2:1);if(h?y=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sw - uniforms.pwStart + i;
                  if (xIndices[${_}] < 0 || xIndices[${_}]
                      >= uniforms.x_shape[${_}]) {
                    pad++;
                    continue;
                  }
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${n}
                }`:y=`
                for (var i: u32 = 0u; i < uniforms.kw; i++) {
                  xIndices[${_}] = indices[${_}] * uniforms.sw - uniforms.pwStart + i;
                  let x_val = x[${t.indicesToOffset("xIndices")}];
                  ${n}
                }`,a.kernelShape.length===2){let S=r-(m?3:2);u?x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${S}] = indices[${S}] * uniforms.sh - uniforms.phStart + j;
                  if (xIndices[${S}] < 0 || xIndices[${S}] >= uniforms.x_shape[${S}]) {
                    pad += i32(uniforms.kw);
                    continue;
                  }
              `:x=`
                for (var j: u32 = 0u; j < uniforms.kh; j++) {
                  xIndices[${S}] = indices[${S}] * uniforms.sh - uniforms.phStart + j;
                `,b=`
              }
            `}return`
            ${e.registerUniforms(d).declareVariables(t,g)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}

              let indices = ${g.offsetToIndices("global_idx")};
              var xIndices = ${g.offsetToIndices("global_idx")};

              var value = ${$}(${l});
              var pad = 0;
              ${x}
              ${y}
              ${b}
              ${s}

              output[global_idx] = value;
            }`}else{if(m)throw new Error("Pooling with kernelShape.length > 2 is not supported for NHWC format.");let y=a.kernelShape.length,x=a.pads.length,b="";return p?b=`
                if (xIndices[j] >= uniforms.x_shape[j]) {
                  pad++;
                  isPad = true;
                  break;
                }
              }
              if (!isPad) {
                let x_val = x[${t.indicesToOffset("xIndices")}];
                ${n}
              }`:b=`
              }
              let x_val = x[${t.indicesToOffset("xIndices")}];
              ${n}
            `,`
            ${e.registerUniforms(d).declareVariables(t,g)}

            ${e.mainStart()}
              ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
              let indices = ${g.offsetToIndices("global_idx")};
              var xIndices = ${g.offsetToIndices("global_idx")};

              var offsets: array<u32, ${y}>;

              var value = ${$}(${l});
              var pad = 0;
              var isPad = false;

              for (var i: u32 = 0u; i < uniforms.kernelSize; i++) {
                var offset = i;
                for (var j = 0u; j < ${y-1}u; j++) {
                  offsets[j] = offset / ${G("uniforms.kernelStrides","j",y)};
                  offset -= offsets[j] * ${G("uniforms.kernelStrides","j",y)};
                }
                offsets[${y-1}] = offset;

                isPad = false;
                for (var j = ${r-y}u; j < ${r}u; j++) {
                  xIndices[j] = indices[j] * ${G("uniforms.strides",`j - ${r-y}u`,y)}
                    + offsets[j - ${r-y}u] - ${G("uniforms.pads","j - 2u",x)};
                  ${b}
              }
              ${s}

              output[global_idx] = value;
            }`}},Hi=e=>`${e.format};${e.ceilMode};${e.autoPad};${e.kernelShape.length}`,Fu=e=>`${Hi(e)};${e.countIncludePad}`,Gu=e=>`${Hi(e)};${e.storageOrder};${e.dilations}`,Ki=e=>({format:e.format,autoPad:["NOTSET","VALID","SAME_UPPER","SAME_LOWER"][e.auto_pad],ceilMode:e.ceil_mode,kernelShape:e.kernel_shape,strides:e.strides,pads:e.pads}),Yi=(e,t,r,i)=>{let[a,n]=ji(t,i,r),s=B("x",t.dataType,t.dims.length),l=s.type.value,d="value += x_val;",p="";a.countIncludePad?p+=`value /= ${l}(uniforms.kernelSize);`:p+=`value /= ${l}(i32(uniforms.kernelSize) - pad);`;let[h,u,m,$,g]=Fi(n,a);h.push(...F(t.dims,n));let y=["rank"];return{name:e,shaderCache:{hint:`${i.cacheKey};${m};${$};${g}`,inputDependencies:y},getRunData:()=>({outputs:[{dims:n,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(A.size(n)/64)},programUniforms:h}),getShaderSource:x=>Gi(x,s,t.dims.length,n.length,a,d,p,0,u,m,$,g)}},kc=e=>{let t=e.count_include_pad!==0,r=Ki(e);if(r.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for AveragePool");let i={countIncludePad:t,...r,cacheKey:""};return{...i,cacheKey:Fu(i)}},Ec=(e,t)=>{Ht(e.inputs),e.compute(Yi("AveragePool",e.inputs[0],!1,t))},Zi={autoPad:"",ceilMode:0,countIncludePad:!1,kernelShape:[],strides:[],pads:[],storageOrder:0,dilations:[]},Tc=e=>{let t=e.format;return{format:t,...Zi,cacheKey:t}},Cc=(e,t)=>{Ht(e.inputs),e.compute(Yi("GlobalAveragePool",e.inputs[0],!0,t))},Qi=(e,t,r,i)=>{let[a,n]=ji(t,i,r),s=`
      value = max(x_val, value);
    `,l="",d=B("x",t.dataType,t.dims.length),p=["rank"],[h,u,m,$,g]=Fi(n,a);return h.push(...F(t.dims,n)),{name:e,shaderCache:{hint:`${i.cacheKey};${m};${$};${g}`,inputDependencies:p},getRunData:()=>({outputs:[{dims:n,dataType:t.dataType}],dispatchGroup:{x:Math.ceil(A.size(n)/64)},programUniforms:h}),getShaderSource:y=>Gi(y,d,t.dims.length,n.length,a,s,l,t.dataType===10?-65504:-1e5,u,m,$,g)}},Ic=(e,t)=>{Ht(e.inputs),e.compute(Qi("MaxPool",e.inputs[0],!1,t))},zc=e=>{let t=e.storage_order,r=e.dilations,i=Ki(e);if(t!==0)throw new Error("column major storage order is not yet supported for MaxPool");if(i.ceilMode!==0)throw new Error("using ceil() in shape computation is not yet supported for MaxPool");let a={storageOrder:t,dilations:r,...i,cacheKey:""};return{...a,cacheKey:Gu(a)}},Ac=e=>{let t=e.format;return{format:t,...Zi,cacheKey:t}},Oc=(e,t)=>{Ht(e.inputs),e.compute(Qi("GlobalMaxPool",e.inputs[0],!0,t))}}),Hu,Ku,Rc,Bc,Dm=D(()=>{"use strict";Q(),te(),ve(),re(),Hu=(e,t)=>{if(e.length<2||e.length>3)throw new Error("DequantizeLinear requires 2 or 3 inputs.");if(e.length===3&&e[1].dims===e[2].dims)throw new Error("x-scale and x-zero-point must have the same shape.");if(e.length===3&&e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[0].dataType===6&&e.length>2)throw new Error("In the case of dequantizing int32 there is no zero point.");if(e[1].dims.length!==0&&e[1].dims.length!==1&&e[1].dims.length!==e[0].dims.length)throw new Error("scale input must be a scalar, a 1D tensor, or have the same rank as the input tensor.");if(e.length>2){if(e[0].dataType!==e[2].dataType)throw new Error("x and x-zero-point must have the same data type.");if(e[1].dims.length!==e[2].dims.length)throw new Error("scale and zero-point inputs must have the same rank.");if(!e[1].dims.map((r,i)=>r===e[2].dims[i]).reduce((r,i)=>r&&i,!0))throw new Error("scale and zero-point inputs must have the same shape.")}if(t.blockSize>0){if(e[1].dims.length===0||e[1].dims.length===1&&e[1].dims[0]===1)throw new Error("blockSize must be set only for block quantization.");if(!e[1].dims.map((a,n)=>n===t.axis||a===e[0].dims[n]).reduce((a,n)=>a&&n,!0))throw new Error("For block qunatization, scale input shape to match the input shape except for the axis");if(e[1].dims.length!==e[0].dims.length)throw new Error("For block qunatization the scale input rank must be the same as the x rank.");let r=e[0].dims[t.axis],i=e[1].dims[t.axis];if(t.blockSize<Math.ceil(r/i)||t.blockSize>Math.ceil(r/(i-1)-1))throw new Error("blockSize must be with in the range [ceil(dI / Si), ceil(dI / (Si - 1) - 1)].")}},Ku=(e,t)=>{let r=A.normalizeAxis(t.axis,e[0].dims.length),i=e[0].dataType,a=i===3,n=e[0].dims,s=e[1].dataType,l=A.size(n),d=i===3||i===2,p=d?[Math.ceil(A.size(e[0].dims)/4)]:e[0].dims,h=e[1].dims,u=e.length>2?e[2]:void 0,m=u?d?[Math.ceil(A.size(u.dims)/4)]:u.dims:void 0,$=h.length===0||h.length===1&&h[0]===1,g=$===!1&&h.length===1,y=_e(l),x=$&&(!d||y===4),b=x?y:1,_=x&&!d?y:1,S=B("input",d?12:i,p.length,_),E=B("scale",s,h.length),T=u?B("zero_point",d?12:i,m.length):void 0,I=H("output",s,n.length,b),C=[S,E];T&&C.push(T);let P=[p,h];u&&P.push(m);let L=[{type:12,data:l/b},{type:12,data:r},{type:12,data:t.blockSize},...F(...P,n)],W=X=>{let Z=[{name:"output_size",type:"u32"},{name:"axis",type:"u32"},{name:"block_size",type:"u32"}];return`
      ${X.registerUniforms(Z).declareVariables(...C,I)}
      ${X.mainStart()}
          ${X.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
          let output_indices = ${I.offsetToIndices("global_idx")};

          // Set input x
          ${d?`
            let input = ${S.getByOffset("global_idx / 4")};
            let x_vec = ${a?"unpack4xI8(input)":"unpack4xU8(input)"};
            let x_value = ${b===1?"x_vec[global_idx % 4]":"x_vec"};`:`let x_value = ${S.getByOffset("global_idx")};`};

          // Set scale input
          ${$?`let scale_value= ${E.getByOffset("0")}`:g?`
            let scale_index = ${I.indicesGet("output_indices","uniforms.axis")};
            let scale_value= ${E.getByOffset("scale_index")};`:`
            var scale_indices: ${E.type.indices} = output_indices;
            let index = ${E.indicesGet("scale_indices","uniforms.axis")} / uniforms.block_size;
            ${E.indicesSet("scale_indices","uniforms.axis","index")};
            let scale_value= ${E.getByIndices("scale_indices")};`};

          // Set zero-point input
          ${T?$?d?`
                let zero_point_input = ${T.getByOffset("0")};
                let zero_point_vec =  ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value= zero_point_vec[0]`:`let zero_point_value = ${T.getByOffset("0")}`:g?d?`
                let zero_point_index = ${I.indicesGet("output_indices","uniforms.axis")};
                let zero_point_input = ${T.getByOffset("zero_point_index / 4")};
                let zero_point_vec =  ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_index % 4]`:`
                let zero_point_index = ${I.indicesGet("output_indices","uniforms.axis")};
                let zero_point_value = ${T.getByOffset("zero_point_index")};`:d?`
                let zero_point_offset = ${E.indicesToOffset("scale_indices")};
                let zero_point_input = ${T.getByOffset("zero_point_offset / 4")};
                let zero_point_vec = ${a?"unpack4xI8(zero_point_input)":"unpack4xU8(zero_point_input)"};
                let zero_point_value = zero_point_vec[zero_point_offset % 4];`:`let zero_point_value = ${T.getByIndices("scale_indices")};`:`let zero_point_value = ${d?a?"i32":"u32":S.type.value}(0);`};
      // Compute and write output
      ${I.setByOffset("global_idx",`${I.type.value}(x_value - zero_point_value) * scale_value`)};
      }`};return{name:"DequantizeLinear",shaderCache:{hint:t.cacheKey,inputDependencies:T?["rank","rank","rank"]:["rank","rank"]},getShaderSource:W,getRunData:()=>({outputs:[{dims:n,dataType:s}],dispatchGroup:{x:Math.ceil(l/b/64),y:1,z:1},programUniforms:L})}},Rc=(e,t)=>{Hu(e.inputs,t),e.compute(Ku(e.inputs,t))},Bc=e=>he({axis:e.axis,blockSize:e.blockSize})}),Yu,Zu,Mc,Nm=D(()=>{"use strict";He(),Q(),re(),Yu=(e,t,r)=>{let i=e===t,a=e<t&&r<0,n=e>t&&r>0;if(i||a||n)throw new Error("Range these inputs' contents are invalid.")},Zu=(e,t,r,i)=>{let a=Math.abs(Math.ceil((t-e)/r)),n=[a],s=a,l=[{type:12,data:s},{type:i,data:e},{type:i,data:r},...F(n)],d=p=>{let h=H("output",i,n.length),u=h.type.value,m=[{name:"outputSize",type:"u32"},{name:"start",type:u},{name:"delta",type:u}];return`
        ${p.registerUniforms(m).declareVariables(h)}
        ${p.mainStart()}
        ${p.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
        output[global_idx] = uniforms.start + ${u}(global_idx) * uniforms.delta;
      }`};return{name:"Range",shaderCache:{hint:`${i}`},getShaderSource:d,getRunData:()=>({outputs:[{dims:n,dataType:i}],dispatchGroup:{x:Math.ceil(s/64)},programUniforms:l})}},Mc=e=>{let t=0,r=0,i=0;e.inputs[0].dataType===6?(t=e.inputs[0].getInt32Array()[0],r=e.inputs[1].getInt32Array()[0],i=e.inputs[2].getInt32Array()[0]):e.inputs[0].dataType===1&&(t=e.inputs[0].getFloat32Array()[0],r=e.inputs[1].getFloat32Array()[0],i=e.inputs[2].getFloat32Array()[0]),ge.webgpu.validateInputContent&&Yu(t,r,i),e.compute(Zu(t,r,i,e.inputs[0].dataType),{inputs:[]})}}),Qu,Xu,Ju,el,tl,rl,il,al,nl,sl,ol,Xi,ul,ll,dl,pl,cl,Pc,Dc,Um=D(()=>{"use strict";Q(),te(),ve(),re(),Qu=(e,t)=>{if(e.every(r=>r>0||(()=>{throw new Error("Resize requires scales input values to be positive")})),e.length>0){if(t.mode==="linear"){if(!(e.length===2||e.length===3||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1||e.length===5&&e[0]===1&&e[1]===1))throw new Error(`For linear mode, Resize requires scales to be 2D, 3D, 4D with either two outermost or one innermost and
            one outermost scale values equal to 1, or 5D with two outermost scale values equal to 1`)}else if(t.mode==="cubic"&&!(e.length===2||e.length===4&&e[0]===1&&e[1]===1||e.length===4&&e[0]===1&&e[3]===1))throw new Error("Resize requires scales input size to be 2 or 4 for cubic mode")}},Xu=(e,t,r)=>{t.every(a=>a>=0&&a<r||(()=>{throw new Error("Resize requires axes input values to be positive and less than rank")}));let i=new Array(r).fill(1);return t.forEach((a,n)=>i[a]=e[n]),i},Ju=(e,t,r,i,a,n)=>{let[s,l,d]=r>10?[1,2,3]:[-1,e.length>1?1:-1,-1],p=e[0].dims.length;if(s>0&&e.length>s&&e[s].dims.length>0)e[s].getFloat32Array().forEach(h=>n.push(h));else if(t.coordinateTransformMode==="tf_crop_and_resize")throw new Error("Resize requires RoI input to be specified when coordinateTransformMode is tfCropAndResize");if(l>0&&e.length>l&&e[l].dims.length===1&&e[l].dims[0]>0){if(e[l].getFloat32Array().forEach(h=>i.push(h)),i.length!==0&&i.length!==p&&r>=18&&i.length!==t.axes.length)throw new Error("Resize requires scales input size to be same as input rank or axes size for opset 18 and up");Qu(i,t),t.axes.length>0&&Xu(i,t.axes,p).forEach((h,u)=>i[u]=h)}if(d>0&&e.length>d&&e[d].dims.length===1&&e[d].dims[0]>0&&(e[d].getBigInt64Array().forEach(h=>a.push(Number(h))),a.length!==0&&a.length!==p&&r>=18&&a.length!==t.axes.length))throw new Error("Resize requires sizes input size to be same as input rank or axes size for opset 18 and up");if(t.axes.length>0){if(i.length!==0&&i.length!==t.axes.length)throw new Error('Resize requires "scales" input size to be of axes rank when axes attributes is specified');if(a.length!==0&&a.length!==t.axes.length)throw new Error('Resize requires "sizes" input size to be of rank axes rank when axes attributes is specified')}if(typeof i<"u"&&typeof a<"u"&&i.length>0&&a.length>p)throw new Error("Resize requires only of scales or sizes to be specified")},el=(e,t)=>`fn getOriginalCoordinateFromResizedCoordinate(xResized: u32, xScale: f32, lengthResized: u32,
     lengthOriginal: u32, roiStart: f32, roiEnd: f32) -> ${t} { `+(()=>{switch(e){case"asymmetric":return`return ${t}(xResized) / ${t}(xScale);`;case"pytorch_half_pixel":return`if (lengthResized > 1) {
                    return (${t}(xResized) + 0.5) / ${t}(xScale) - 0.5;
                  } else {
                    return 0.0;
                  }`;case"tf_half_pixel_for_nn":return`return (${t}(xResized) + 0.5) / ${t}(xScale);`;case"align_corners":return`if (lengthResized == 1) {
                    return 0.0;
                  } else {
                    // The whole part and the fractional part are calculated separately due to inaccuracy of floating
                    // point division. As an example, f32(21) / f32(7) may evaluate to 2.99... instead of 3, causing an
                    // offset-by-one error later in floor().
                    let whole = ${t}(xResized * (lengthOriginal - 1) / (lengthResized - 1));
                    let fract =
                        ${t}(xResized * (lengthOriginal - 1) % (lengthResized - 1)) / ${t}(lengthResized - 1);
                    return whole + fract;
                  }`;case"tf_crop_and_resize":return`if (lengthResized > 1) {
                    return ${t}(roiStart) * ${t}(lengthOriginal - 1) +
                        (${t}(xResized) * ${t}(roiEnd - roiStart) * ${t}(lengthOriginal - 1)) /
                        ${t}(lengthResized - 1);
                  } else {
                    return 0.5 * ${t}(roiStart + roiEnd) * ${t}(lengthOriginal - 1);
                  }`;case"half_pixel_symmetric":return`const outputWidth = ${t}xScale * ${t}(lengthResized);
                  const adjustment = ${t}(lengthResized) / outputWidth;
                  const center = ${t}(lengthOriginal) / 2;
                  const offset = center * (1 - adjustment);
                  return offset + ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;case"half_pixel":return`return ((${t}(xResized) + 0.5) / ${t}(xScale)) - 0.5;`;default:throw new Error(`Coordinate transform mode ${e} is not supported`)}})()+"}",tl=(e,t,r)=>`fn getNearestPixelFromOriginal(xOriginal: ${r}, isDownSample: bool) -> ${r} {`+(()=>{switch(e){case"round_prefer_ceil":return"if (fract(xOriginal) == 0.5) {             return ceil(xOriginal);           } else {             return round(xOriginal);           }";case"floor":return"return floor(xOriginal);";case"ceil":return"return ceil(xOriginal);";case"round_prefer_floor":return"if (fract(xOriginal) == 0.5) {                     return floor(xOriginal);                   } else {                     return round(xOriginal);                   }";case"simple":default:if(t<11)return"if (isDownSample)                     {                       return ceil(xOriginal);                     } else {                       return xOriginal;                     }";throw new Error(`Nearest mode ${e} is not supported`)}})()+"}",rl=(e,t,r)=>{let i=new Array(r).fill(0).concat(new Array(r).fill(1)),a=e.length===0?i:e.slice();return t.length>0?(t.forEach((n,s)=>{i[n]=a[s],i[s+r]=a[t.length+s]}),i):a},il=(e,t,r,i)=>{let a=[];if(r.length>0)if(i.length>0){if(e.forEach(n=>a.push(n)),Math.max(...i)>e.length)throw new Error("axes is out of bound");i.forEach((n,s)=>a[n]=r[s])}else r.forEach(n=>a.push(n));else{if(t.length===0)throw new Error("Resize requires either scales or sizes.");a=e.map((n,s)=>Math.round(n*t[s]))}return a},al=(e,t,r)=>{let i=(()=>{switch(r.keepAspectRatioPolicy){case"not_larger":return r.axes.length>0?Math.min(...r.axes.map(n=>t[n]),Number.MAX_VALUE):Math.min(...t,Number.MAX_VALUE);case"not_smaller":return r.axes.length>0?Math.max(...r.axes.map(n=>t[n]),Number.MIN_VALUE):Math.max(...t,Number.MIN_VALUE);default:throw new Error(`Keep aspect ratio policy ${r.keepAspectRatioPolicy} is not supported`)}})();t.fill(1,0,t.length);let a=e.slice();return r.axes.length>0?(r.axes.forEach(n=>t[n]=i),r.axes.forEach(n=>a[n]=Math.round(e[n]*t[n]))):(t.fill(i,0,t.length),a.forEach((n,s)=>a[s]=Math.round(n*t[s]))),a},nl=(e,t,r,i,a)=>`
    fn calculateOriginalIndicesFromOutputIndices(output_indices: ${e.type.indices}) -> array<${e.type.value}, ${r.length}> {
      var original_indices: array<${e.type.value}, ${r.length}>;
      for (var i:u32 = 0; i < ${r.length}; i++) {
        var output_index = ${e.indicesGet("output_indices","i")};
        var scale = ${G("uniforms.scales","i",i)};
        var roi_low = ${G("uniforms.roi","i",a)};
        var roi_hi = ${G("uniforms.roi",`i + ${t.length}`,a)};
        if (scale == 1.0) {
          original_indices[i] = ${e.type.value}(output_index);
        } else {
          var input_shape_i = ${G("uniforms.input_shape","i",t.length)};
          var output_shape_i = ${G("uniforms.output_shape","i",r.length)};
          original_indices[i] = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                           input_shape_i, roi_low, roi_hi);
        }
      }
      return original_indices;
    }`,sl=(e,t,r,i,a,n,s)=>`
    fn calculateInputIndicesFromOutputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
      var input_indices: ${e.type.indices};
      for (var i:u32 = 0; i < ${i.length}; i++) {
        var output_index = ${t.indicesGet("output_indices","i")};
        var input_index: u32;
        var scale = ${G("uniforms.scales","i",a)};
        if (scale == 1.0) {
          input_index = output_index;
        } else {
          var roi_low = ${G("uniforms.roi","i",n)};
          var roi_hi = ${G("uniforms.roi",`i + ${r.length}`,n)};
          var input_shape_i = ${G("uniforms.input_shape","i",r.length)};
          var output_shape_i = ${G("uniforms.output_shape","i",i.length)};
          var original_idx = getOriginalCoordinateFromResizedCoordinate(output_index, scale, output_shape_i,
                                                                        input_shape_i, roi_low, roi_hi);
          if (!${s} || (original_idx >= 0 && original_idx < ${t.type.value}(input_shape_i))) {
            if (original_idx < 0) {
              input_index = 0;
            } else if (original_idx > ${t.type.value}(input_shape_i - 1)) {
              input_index = input_shape_i - 1;
            } else {
              input_index = u32(getNearestPixelFromOriginal(original_idx, scale < 1));
            }
          } else {
            input_index = u32(original_idx);
          }
        }
        ${e.indicesSet("input_indices","i"," input_index")}
      }
      return input_indices;
    }`,ol=(e,t)=>`
    fn checkInputIndices(input_indices: ${e.type.indices}) -> bool {
      for (var i:u32 = 0; i < ${t.length}; i++) {
        var input_index = ${e.indicesGet("input_indices","i")};
        if (input_index < 0 || input_index >= ${G("uniforms.input_shape","i",t.length)}) {
          return false;
        }
      }
      return true;
    }`,Xi=(e,t,r,i)=>e.rank>i?`
    ${e.indicesSet("input_indices",t,"channel")};
    ${e.indicesSet("input_indices",r,"batch")};
`:"",ul=(e,t,r,i,a)=>{let[n,s,l,d]=r.length===2?[-1,0,1,-1]:[0,2,3,1],p=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, row: u32, col: u32) -> ${p} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(row, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",l,`max(0, min(col, ${r[l]} - 1))`)};
      ${Xi(e,d,n,2)}
      return ${e.getByIndices("input_indices")};
    }

    fn bilinearInterpolation(output_indices: ${t.type.indices}) -> ${p} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var row:${p} = originalIndices[${s}];
      var col:${p} = originalIndices[${l}];
      ${i?`if (row < 0 || row > (${r[s]} - 1) || col < 0 || col > (${r[l]} - 1)) {
        return ${a};
      }`:""};
      row = max(0, min(row, ${r[s]} - 1));
      col = max(0, min(col, ${r[l]} - 1));
      var row1: u32 = u32(row);
      var col1: u32 = u32(col);
      var row2: u32 = u32(row + 1);
      var col2: u32 = u32(col + 1);
      var channel: u32 = ${r.length>2?`u32(originalIndices[${d}])`:"0"};
      var batch: u32 =  ${r.length>2?`u32(originalIndices[${n}])`:"0"};
      var x11: ${p} = getInputValue(batch, channel, row1, col1);
      var x12: ${p} = getInputValue(batch, channel, row1, col2);
      var x21: ${p} = getInputValue(batch, channel, row2, col1);
      var x22: ${p} = getInputValue(batch, channel, row2, col2);
      var dx1: ${p} = abs(row - ${p}(row1));
      var dx2: ${p} = abs(${p}(row2) - row);
      var dy1: ${p} = abs(col - ${p}(col1));
      var dy2: ${p} = abs(${p}(col2) - col);
      if (row1 == row2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (col1 == col2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      return (x11 * dx2 * dy2 + x12 * dx2 * dy1 + x21 * dx1 * dy2 + x22 * dx1 * dy1);
    }`},ll=(e,t,r,i,a,n,s,l,d,p)=>{let h=r.length===2,u=!0,[m,$]=h?[0,1]:u?[2,3]:[1,2],g=e.type.value,y=x=>{let b=x===m?"row":"col";return`
      fn ${b}CubicInterpolation(input_indices: ${e.type.indices}, output_indices: ${t.type.indices}) -> ${g} {
        var output_index = ${t.indicesGet("output_indices",x)};
        var originalIdx: ${g} = getOriginalCoordinateFromResizedCoordinate(output_index, ${a[x]},
        ${i[x]}, ${r[x]}, ${n[x]}, ${n[x]} + ${r.length});
        var fractOriginalIdx: ${g} = originalIdx - floor(originalIdx);
        var coefs = getCubicInterpolationCoefs(fractOriginalIdx);

        if (${l} && (originalIdx < 0 || originalIdx > (${r[x]} - 1))) {
          return ${d};
        }
        var data: array<${g}, 4> = array<${g}, 4>(0.0, 0.0, 0.0, 0.0);
        for (var i: i32 = -1; i < 3; i++) {
          var ${b}: ${g} = originalIdx + ${g}(i);
          if (${b} < 0 || ${b} >= ${r[x]}) {
            ${p?`coefs[i + 1] = 0.0;
                        continue;`:l?`return ${d};`:`${b} = max(0, min(${b}, ${r[x]} - 1));`};
          }
        var input_indices_copy: ${e.type.indices} = input_indices;
          ${e.indicesSet("input_indices_copy",x,`u32(${b})`)};
          data[i + 1] = ${x===m?e.getByIndices("input_indices_copy"):"rowCubicInterpolation(input_indices_copy, output_indices)"};
        }
        return cubicInterpolation1D(data, coefs);
      }`};return`
    ${y(m)};
    ${y($)};
  fn getCubicInterpolationCoefs(s: ${g}) -> array<${g}, 4> {
    var absS = abs(s);
    var coeffs: array<${g}, 4> = array<${g}, 4>(0.0, 0.0, 0.0, 0.0);
    var oneMinusAbsS: ${g} = 1.0 - absS;
    var twoMinusAbsS: ${g} = 2.0 - absS;
    var onePlusAbsS: ${g} = 1.0 + absS;
    coeffs[0] = ((${s} * onePlusAbsS - 5 * ${s}) * onePlusAbsS + 8 * ${s}) * onePlusAbsS - 4 * ${s};
    coeffs[1] = ((${s} + 2) * absS - (${s} + 3)) * absS * absS + 1;
    coeffs[2] = ((${s} + 2) * oneMinusAbsS - (${s} + 3)) * oneMinusAbsS * oneMinusAbsS + 1;
    coeffs[3] = ((${s} * twoMinusAbsS - 5 * ${s}) * twoMinusAbsS + 8 * ${s}) * twoMinusAbsS - 4 * ${s};
    return coeffs;
  }

  fn cubicInterpolation1D(x: array<${g}, 4>, coefs: array<${g}, 4>) -> ${g} {
    var coefsSum: ${g} = coefs[0] + coefs[1] + coefs[2] + coefs[3];
    return (x[0] * coefs[0] + x[1] * coefs[1]+ x[2] * coefs[2]+ x[3] * coefs[3]) / coefsSum;
  }

  fn bicubicInterpolation(output_indices: ${t.type.indices}) -> ${g} {
    var input_indices: ${e.type.indices} = output_indices;
    return colCubicInterpolation(input_indices, output_indices);
  }
    `},dl=(e,t,r,i,a)=>{let[n,s,l,d,p]=r.length===3?[-1,0,1,2,-1]:[0,2,3,4,1],h=e.type.value;return`
    fn getInputValue(batch: u32, channel: u32, depth:u32, height: u32, width: u32) -> ${h} {
      var input_indices: ${e.type.indices};
      ${e.indicesSet("input_indices",s,`max(0, min(depth, ${r[s]} - 1))`)};
      ${e.indicesSet("input_indices",l,`max(0, min(height, ${r[l]} - 1))`)};
      ${e.indicesSet("input_indices",d,`max(0, min(width, ${r[d]} - 1))`)};
      ${Xi(e,p,n,3)}
      return ${e.getByIndices("input_indices")};
    }

    fn trilinearInterpolation(output_indices: ${t.type.indices}) -> ${h} {
      var originalIndices = calculateOriginalIndicesFromOutputIndices(output_indices);
      var depth:${h} = originalIndices[${s}];
      var height:${h} = originalIndices[${l}];
      var width:${h} = originalIndices[${d}];
      ${i?`if (depth < 0 || depth > (${r[s]} - 1) || height < 0 || height > (${r[l]} - 1) || width < 0 || (width > ${r[d]} - 1)) {
      return ${a};
        }`:""};

    depth = max(0, min(depth, ${r[s]} - 1));
      height = max(0, min(height, ${r[l]} - 1));
      width = max(0, min(width, ${r[d]} - 1));
      var depth1: u32 = u32(depth);
      var height1: u32 = u32(height);
      var width1: u32 = u32(width);
      var depth2: u32 = u32(depth + 1);
      var height2: u32 = u32(height + 1);
      var width2: u32 = u32(width + 1);
      var channel: u32 = ${r.length>3?`u32(originalIndices[${p}])`:"0"};
      var batch: u32 =  ${r.length>3?`u32(originalIndices[${n}])`:"0"};

      var x111: ${h} = getInputValue(batch, channel, depth1, height1, width1);
      var x112: ${h} = getInputValue(batch, channel, depth1, height1, width2);
      var x121: ${h} = getInputValue(batch, channel, depth1, height2, width1);
      var x122: ${h} = getInputValue(batch, channel, depth1, height2, width2);
      var x211: ${h} = getInputValue(batch, channel, depth2, height1, width1);
      var x212: ${h} = getInputValue(batch, channel, depth2, height1, width2);
      var x221: ${h} = getInputValue(batch, channel, depth2, height2, width1);
      var x222: ${h} = getInputValue(batch, channel, depth2, height2, width2);
      var dx1: ${h} = abs(depth - ${h}(depth1));
      var dx2: ${h} = abs(${h}(depth2) - depth);
      var dy1: ${h} = abs(height - ${h}(height1));
      var dy2: ${h} = abs(${h}(height2) - height);
      var dz1: ${h} = abs(width - ${h}(width1));
      var dz2: ${h} = abs(${h}(width2) - width);
      if (depth1 == depth2) {
        dx1 = 0.5;
        dx2 = 0.5;
      }
      if (height1 == height2) {
        dy1 = 0.5;
        dy2 = 0.5;
      }
      if (width1 == width2) {
        dz1 = 0.5;
        dz2 = 0.5;
      }
      return (x111 * dx2 * dy2 * dz2 + x112 * dx2 * dy2 * dz1 + x121 * dx2 * dy1 *dz2 + x122 * dx2 * dy1 * dz1 +
              x211 * dx1 * dy2 * dz2 + x212 * dx1 * dy2 * dz1 + x221 * dx1 * dy1 *dz2 + x222 * dx1 * dy1 * dz1);
    }`},pl=(e,t,r,i,a,n)=>{let s=e.dims,l=rl(n,t.axes,s.length),d=il(s,i,a,t.axes),p=i.slice();i.length===0&&(p=s.map((_,S)=>_===0?1:d[S]/_),t.keepAspectRatioPolicy!=="stretch"&&(d=al(s,p,t)));let h=H("output",e.dataType,d.length),u=B("input",e.dataType,s.length),m=A.size(d),$=s.length===d.length&&s.every((_,S)=>_===d[S]),g=t.coordinateTransformMode==="tf_crop_and_resize",y=t.extrapolationValue,x=u.type.value,b=_=>`
      ${$?"":`
      ${el(t.coordinateTransformMode,x)};
      ${(()=>{switch(t.mode){case"nearest":return`
              ${ol(u,s)};
              ${tl(t.nearestMode,r,x)};
              ${sl(u,h,s,d,p.length,l.length,g)};
              `;case"linear":return`
              ${nl(h,s,d,p.length,l.length)};
              ${(()=>{if(s.length===2||s.length===4)return`${ul(u,h,s,g,y)}`;if(s.length===3||s.length===5)return`${dl(u,h,s,g,y)}`;throw Error("Linear mode only supports input dims 2, 3, 4 and 5 are supported in linear mode.")})()};
            `;case"cubic":return`
            ${(()=>{if(s.length===2||s.length===4)return`${ll(u,h,s,d,p,l,t.cubicCoeffA,g,t.extrapolationValue,t.excludeOutside)}`;throw Error("Cubic mode only supports input dims 2 and 4 are supported in linear mode.")})()};
            `;default:throw Error("Invalid resize mode")}})()};
      `}
      ${_.registerUniform("output_size","u32").registerUniform("scales","f32",p.length).registerUniform("roi","f32",l.length).declareVariables(u,h)}
      ${_.mainStart()}
        ${_.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.output_size")}
        ${$?"output[global_idx] = input[global_idx];":`
        let output_indices = ${h.offsetToIndices("global_idx")};
        var input_indices: ${u.type.indices};
        ${(()=>{switch(t.mode){case"nearest":return`input_indices = calculateInputIndicesFromOutputIndices(output_indices);
                if (checkInputIndices(input_indices)) {
                  output[global_idx] = ${u.getByIndices("input_indices")};
                } else {
                  output[global_idx] = ${t.extrapolationValue};
                }`;case"linear":return`output[global_idx] = ${s.length===2||s.length===4?"bilinearInterpolation":"trilinearInterpolation"}(output_indices);`;case"cubic":return"output[global_idx] = bicubicInterpolation(output_indices);";default:throw Error(`Unsupported resize mode: ${t.mode}`)}})()};
`}
      }`;return{name:"Resize",shaderCache:{hint:`${t.cacheKey}|${r}|${p.length>0?p:""}|${a.length>0?a:""}|${l.length>0?l:""}|${$}|${s}`,inputDependencies:["rank"]},getShaderSource:b,getRunData:()=>({outputs:[{dims:d,dataType:e.dataType}],dispatchGroup:{x:Math.ceil(m/64)},programUniforms:[{type:12,data:m},{type:1,data:p},{type:1,data:l},...F(s,d)]})}},cl=e=>{let t=e.customDataBuffer;return new Uint32Array(t,t.byteOffset,1)[0]},Pc=(e,t)=>{let r=[],i=[],a=[],n=cl(e);if(t.antialias!==0)throw Error("Only default value (0) for Antialias attribute is supported");Ju(e.inputs,t,n,r,i,a),e.compute(pl(e.inputs[0],t,n,r,i,a),{inputs:[0]})},Dc=e=>{let t=e.antialias,r=e.axes,i=e.coordinateTransformMode,a=e.cubicCoeffA,n=e.excludeOutside!==0,s=e.extrapolationValue,l=e.keepAspectRatioPolicy,d=e.mode,p=e.nearestMode===""?"simple":e.nearestMode;return he({antialias:t,axes:r,coordinateTransformMode:i,cubicCoeffA:a,excludeOutside:n,extrapolationValue:s,keepAspectRatioPolicy:l,mode:d,nearestMode:p})}}),hl,fl,Nc,Wm=D(()=>{"use strict";Q(),te(),ve(),re(),hl=(e,t)=>{let[r,i,a,n]=e,{numHeads:s,rotaryEmbeddingDim:l}=t;if(r.dims.length!==3&&r.dims.length!==4)throw new Error(`Input 'x' is expected to have 3 or 4 dimensions, got ${r.dims.length}`);if(!A.areEqual(i.dims,[])&&!A.areEqual(i.dims,[1])&&i.dims.length!==2)throw new Error(`Input 'position_ids' is expected to have 0, 1, or 2 dimensions, got ${i.dims.length}`);if(a.dims.length!==2)throw new Error(`Input 'cos_cache' is expected to have 2 dimensions, got ${a.dims.length}`);if(n.dims.length!==2)throw new Error(`Input 'sin_cache' is expected to have 2 dimensions, got ${n.dims.length}`);if(!A.areEqual(a.dims,n.dims))throw new Error("Inputs 'cos_cache' and 'sin_cache' are expected to have the same shape");if(l>0&&s===0)throw new Error("num_heads must be provided if rotary_embedding_dim is specified");let d=r.dims[0],p=r.dims[r.dims.length-2],h=a.dims[0],u=A.sizeFromDimension(r.dims,1)/p,m=l===0?a.dims[1]*2:u/s;if(l>m)throw new Error("rotary_embedding_dim must be less than or equal to head_size");if(i.dims.length===2){if(d!==i.dims[0])throw new Error(`Input 'position_ids' dimension 0 should be of size batch_size, got ${i.dims[0]}`);if(p!==i.dims[1])throw new Error(`Input 'position_ids' dimension 1 should be of size sequence_length, got ${i.dims[1]}`)}if(m/2!==a.dims[1]&&l/2!==a.dims[1])throw new Error(`Input 'cos_cache' dimension 1 should be same as head_size / 2 or rotary_embedding_dim / 2, got ${a.dims[1]}`);if(p>h)throw new Error("Updating cos_cache and sin_cache in RotaryEmbedding is not currently supported")},fl=(e,t)=>{let{interleaved:r,numHeads:i,rotaryEmbeddingDim:a,scale:n}=t,s=e[0].dims[0],l=A.sizeFromDimension(e[0].dims,1),d=e[0].dims[e[0].dims.length-2],p=l/d,h=e[2].dims[1],u=a===0?h*2:p/i,m=new Array(s,d,p/u,u-h),$=A.computeStrides(m),g=[{type:1,data:n},{type:12,data:m},{type:12,data:$},...e[0].dims.length===3?new Array({type:12,data:[l,p,u,1]}):[],...e[0].dims.length===4?new Array({type:12,data:[l,u,d*u,1]}):[],...F(e[0].dims,e[1].dims,e[2].dims,e[3].dims,e[0].dims)],y=x=>{let b=B("input",e[0].dataType,e[0].dims.length),_=B("position_ids",e[1].dataType,e[1].dims.length),S=B("cos_cache",e[2].dataType,e[2].dims.length),E=B("sin_cache",e[3].dataType,e[3].dims.length),T=H("output",e[0].dataType,e[0].dims.length);return x.registerUniforms([{name:"scale",type:"f32"},{name:"global_shape",type:"u32",length:m.length},{name:"global_strides",type:"u32",length:$.length},{name:"input_output_strides",type:"u32",length:$.length}]),`
        ${x.declareVariables(b,_,S,E,T)}

        ${x.mainStart(qt)}
          let half_rotary_emb_dim = uniforms.${S.name}_shape[1];
          let bsnh = global_idx / uniforms.global_strides % uniforms.global_shape;
          let size = uniforms.global_shape[0] * uniforms.global_strides[0];
          ${x.guardAgainstOutOfBoundsWorkgroupSizes("size")}

          if (bsnh[3] < half_rotary_emb_dim) {
            let position_ids_idx =
                ${_.broadcastedIndicesToOffset("bsnh.xy",H("",_.type.tensor,2))};
            let position_id =
                u32(${_.getByOffset("position_ids_idx")}) + select(0, bsnh[1], position_ids_idx == 0);
            let i = dot(bsnh, uniforms.input_output_strides) + select(0, bsnh[3], ${r});
            let j = i + select(half_rotary_emb_dim, 1, ${r});
            let re = ${b.getByOffset("i")} * ${S.get("position_id","bsnh[3]")} -
                ${b.getByOffset("j")} * ${E.get("position_id","bsnh[3]")};
            ${T.setByOffset("i","re")}
            let im = ${b.getByOffset("i")} * ${E.get("position_id","bsnh[3]")} +
                ${b.getByOffset("j")} * ${S.get("position_id","bsnh[3]")};
            ${T.setByOffset("j","im")}
          } else {
            let k = dot(bsnh, uniforms.input_output_strides) + half_rotary_emb_dim;
            ${T.setByOffset("k",b.getByOffset("k"))}
          }
        }`};return{name:"RotaryEmbedding",shaderCache:{hint:he({interleaved:r}).cacheKey,inputDependencies:["rank","rank","rank","rank"]},getShaderSource:y,getRunData:()=>({outputs:[{dims:e[0].dims,dataType:e[0].dataType}],dispatchGroup:{x:Math.ceil(A.size(m)/qt)},programUniforms:g})}},Nc=(e,t)=>{hl(e.inputs,t),e.compute(fl(e.inputs,t))}}),ml,gl,Uc,qm=D(()=>{"use strict";Q(),te(),re(),ml=e=>{if(!e||e.length<3)throw new Error("layerNorm requires at least 3 inputs.");let t=e[0],r=e[1],i=e[2];if(t.dataType!==r.dataType||t.dataType!==i.dataType)throw new Error("All inputs must have the same data type");if(t.dims.length!==3&&t.dims.length!==2)throw new Error("Input must be 2D or 3D");if(r.dims.length!==3&&r.dims.length!==2)throw new Error("Skip must be 2D or 3D");let a=t.dims[t.dims.length-1],n=t.dims[t.dims.length-2];if(r.dims[r.dims.length-1]!==a)throw new Error("Skip must have the same hidden size as input");if(r.dims[r.dims.length-2]!==n)throw new Error("Skip must have the same sequence length as input");if(i.dims.length!==1)throw new Error("Gamma must be 1D");if(i.dims[i.dims.length-1]!==a)throw new Error("Gamma must have the same hidden size as input");if(e.length>3){let s=e[3];if(s.dims.length!==1)throw new Error("Beta must be 1D");if(s.dims[s.dims.length-1]!==a)throw new Error("Beta must have the same hidden size as input")}if(e.length>4){let s=e[4];if(s.dims.length!==1)throw new Error("Bias must be 1D");if(s.dims[s.dims.length-1]!==a)throw new Error("Bias must have the same hidden size as input")}},gl=(e,t,r,i)=>{let a=t.simplified,n=e[0].dims,s=A.size(n),l=n,d=s,p=n.slice(-1)[0],h=i?n.slice(0,-1).concat(1):[],u=!a&&e.length>3,m=e.length>4,$=i&&r>1,g=i&&r>2,y=r>3,x=64,b=_e(p),_=[{type:12,data:d},{type:12,data:b},{type:12,data:p},{type:1,data:t.epsilon}],S=T=>{let I=[{name:"output_size",type:"u32"},{name:"components",type:"u32"},{name:"hidden_size",type:"u32"},{name:"epsilon",type:"f32"}],C=[B("x",e[0].dataType,e[0].dims,b),B("skip",e[1].dataType,e[1].dims,b),B("gamma",e[2].dataType,e[2].dims,b)];u&&C.push(B("beta",e[3].dataType,e[3].dims,b)),m&&C.push(B("bias",e[4].dataType,e[4].dims,b)),C.push(H("output",e[0].dataType,l,b)),$&&C.push(H("mean_output",1,h)),g&&C.push(H("inv_std_output",1,h)),y&&C.push(H("input_skip_bias_sum",e[0].dataType,l,b));let P=xe(e[0].dataType),L=xe(1,b);return`

      ${T.registerUniforms(I).declareVariables(...C)}
      var<workgroup> sum_shared : array<${L}, ${x}>;
      var<workgroup> sum_squared_shared : array<${L}, ${x}>;

      ${T.mainStart([x,1,1])}
        let ix = local_id.x;
        let iy = global_id.x / ${x};

        let hidden_size_vectorized: u32 = uniforms.hidden_size / uniforms.components;
        var stride = hidden_size_vectorized / ${x};
        let offset = ix * stride + iy * hidden_size_vectorized;
        let offset1d = stride * ix;
        if (ix == ${x-1}) {
          stride = hidden_size_vectorized - stride * ix;
        }
        for (var i: u32 = 0; i < stride; i++) {
          let skip_value = skip[offset + i];
          let bias_value = ${m?"bias[offset1d + i]":P+"(0.0)"};
          let input_value = x[offset + i];
          let value = input_value + skip_value + bias_value;
          ${y?"input_skip_bias_sum[offset + i] = value;":""}
          output[offset + i] = value;
          let f32_value = ${Ut(P,b,"value")};
          sum_shared[ix] += f32_value;
          sum_squared_shared[ix] += f32_value * f32_value;
        }
        workgroupBarrier();

        var reduce_size : u32 = ${x};
        for (var curr_size = reduce_size >> 1;  curr_size > 0; curr_size = reduce_size >> 1) {
          reduce_size = curr_size + (reduce_size & 1);
          if (ix < curr_size) {
            sum_shared[ix] += sum_shared[ix + reduce_size];
            sum_squared_shared[ix] += sum_squared_shared[ix + reduce_size];
          }
          workgroupBarrier();
        }

        let sum = sum_shared[0];
        let square_sum = sum_squared_shared[0];
        let mean = ${ht("sum",b)} / f32(uniforms.hidden_size);
        let inv_std_dev = inverseSqrt(${ht("square_sum",b)} / f32(uniforms.hidden_size) ${a?"":"- mean * mean"} + uniforms.epsilon);
        ${$?"mean_output[global_idx] = mean;":""}
        ${g?"inv_std_output[global_idx] = inv_std_dev;":""}

        for (var i: u32 = 0; i < stride; i++) {
          output[offset + i] = (output[offset + i] ${a?"":`- ${P}(mean)`}) *
            ${P}(inv_std_dev) * gamma[offset1d + i]
            ${u?"+ beta[offset1d + i]":""};
        }
      }`},E=[{dims:l,dataType:e[0].dataType}];return r>1&&E.push({dims:h,dataType:1}),r>2&&E.push({dims:h,dataType:1}),r>3&&E.push({dims:n,dataType:e[0].dataType}),{name:"SkipLayerNormalization",shaderCache:{hint:`${b};${$};${g};${y}`,inputDependencies:e.map((T,I)=>"type")},getShaderSource:S,getRunData:()=>({outputs:E,dispatchGroup:{x:Math.ceil(d/p)},programUniforms:_})}},Uc=(e,t)=>{ml(e.inputs);let r=[0];e.outputCount>1&&r.push(-3),e.outputCount>2&&r.push(-3),e.outputCount>3&&r.push(3),e.compute(gl(e.inputs,t,e.outputCount,!1),{outputs:r})}}),yl,Kt,wl,Ji,$l,_l,Wc,qc,Lm=D(()=>{"use strict";Q(),te(),ve(),re(),yl=(e,t)=>{if(!e||e.length<1)throw new Error("too few inputs");if(t.axes.length!==0){if(t.axes.length!==t.starts.length||t.axes.length!==t.ends.length)throw new Error("axes, starts and ends must have the same length")}else if(t.starts.length!==t.ends.length)throw new Error("starts and ends must have the same length");e.slice(1).forEach((r,i)=>{if(e[i+1].dataType!==6&&e[i+1].dataType!==7)throw new Error(`Input ${i} must be an array of int32 or int64`)})},Kt=(e,t)=>{let r=[];if(e.length>t)if(e[t].dataType===7)e[t].getBigInt64Array().forEach(i=>r.push(Number(i)));else if(e[t].dataType===6)e[t].getInt32Array().forEach(i=>r.push(Number(i)));else throw new Error(`Input ${t} must be an array of int32 or int64`);return r},wl=(e,t)=>{if(e.length>1){let r=Kt(e,1),i=Kt(e,2),a=Kt(e,3);return a.length===0&&(a=[...Array(e[0].dims.length).keys()]),he({starts:r,ends:i,axes:a})}else return t},Ji=(e,t,r,i,a)=>{let n=e;return e<0&&(n+=r[i[t]]),a[t]<0?Math.max(0,Math.min(n,r[i[t]]-1)):Math.max(0,Math.min(n,r[i[t]]))},$l=(e,t,r)=>`fn calculateInputIndices(output_indices: ${t.type.indices}) -> ${e.type.indices} {
          var input_indices: ${e.type.indices};
          var carry = 0u;
          for (var i = ${r.length}; i >= 0; i--) {
            let input_shape_i = ${G("uniforms.input_shape","i",r.length)};
            let steps_i = ${G("uniforms.steps","i",r.length)};
            let signs_i = ${G("uniforms.signs","i",r.length)};
            let starts_i = ${G("uniforms.starts","i",r.length)};
            var output_index = ${t.indicesGet("output_indices","i")};
            var input_index = output_index * steps_i + starts_i + carry;
            carry = input_index / input_shape_i;
            input_index = input_index % input_shape_i;
            if (signs_i < 0) {
              input_index = input_shape_i - input_index - 1u + starts_i;
            }
            ${e.indicesSet("input_indices","i","input_index")};
          }
          return input_indices;
      }`,_l=(e,t)=>{let r=e[0].dims,i=A.size(r),a=t.axes.length>0?A.normalizeAxes(t.axes,r.length):[...Array(r.length).keys()],n=Kt(e,4);n.forEach(b=>b!==0||(()=>{throw new Error("step cannot be 0")})),n.length===0&&(n=Array(a.length).fill(1));let s=t.starts.map((b,_)=>Ji(b,_,r,a,n)),l=t.ends.map((b,_)=>Ji(b,_,r,a,n));if(a.length!==s.length||a.length!==l.length)throw new Error("start, ends and axes should have the same number of elements");if(a.length!==r.length)for(let b=0;b<r.length;++b)a.includes(b)||(s.splice(b,0,0),l.splice(b,0,r[b]),n.splice(b,0,1));let d=n.map(b=>Math.sign(b));n.forEach((b,_,S)=>{if(b<0){let E=(l[_]-s[_])/b,T=s[_],I=T+E*n[_];s[_]=I,l[_]=T,S[_]=-b}});let p=r.slice(0);a.forEach((b,_)=>{p[b]=Math.ceil((l[b]-s[b])/n[b])});let h={dims:p,dataType:e[0].dataType},u=H("output",e[0].dataType,p.length),m=B("input",e[0].dataType,e[0].dims.length),$=A.size(p),g=[{name:"outputSize",type:"u32"},{name:"starts",type:"u32",length:s.length},{name:"signs",type:"i32",length:d.length},{name:"steps",type:"u32",length:n.length}],y=[{type:12,data:$},{type:12,data:s},{type:6,data:d},{type:12,data:n},...F(e[0].dims,p)],x=b=>`
      ${b.registerUniforms(g).declareVariables(m,u)}
        ${$l(m,u,r)}
        ${b.mainStart()}
          ${b.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.outputSize")}
          let output_indices = ${u.offsetToIndices("global_idx")};
          let input_indices = calculateInputIndices(output_indices);
          ${u.setByOffset("global_idx",m.getByIndices("input_indices"))}
      }`;return{name:"Slice",shaderCache:{hint:`${d.length}_${s.length}_${n.length}`,inputDependencies:["rank"]},getShaderSource:x,getRunData:()=>({outputs:[h],dispatchGroup:{x:Math.ceil(i/64)},programUniforms:y})}},Wc=(e,t)=>{yl(e.inputs,t);let r=wl(e.inputs,t);e.compute(_l(e.inputs,r),{inputs:[0]})},qc=e=>{let t=e.starts,r=e.ends,i=e.axes;return he({starts:t,ends:r,axes:i})}}),vl,bl,Lc,Vc,Vm=D(()=>{"use strict";Q(),te(),ve(),yt(),re(),vl=e=>{if(!e||e.length!==1)throw new Error("Softmax op requires 1 input.")},bl=(e,t)=>{let r=e.inputs[0],i=r.dims,a=A.size(i),n=64,s=i.length,l=A.normalizeAxis(t.axis,s),d=l<i.length-1,p,h=[];d?(h=Array.from({length:s},(C,P)=>P),h[l]=s-1,h[s-1]=l,p=e.compute(Me(r,h),{inputs:[r],outputs:[-1]})[0]):p=r;let u=p.dims,m=u[s-1],$=a/m,g=_e(m),y=m/g,x=(C,P)=>P===4?`max(max(${C}.x, ${C}.y), max(${C}.z, ${C}.w))`:P===2?`max(${C}.x, ${C}.y)`:P===3?`max(max(${C}.x, ${C}.y), ${C}.z)`:C,b=B("x",p.dataType,p.dims,g),_=H("result",p.dataType,p.dims,g),S=b.type.value,E=xe(p.dataType)==="f32"?`var threadMax = ${S}(-3.402823e+38f);`:`var threadMax = ${S}(-65504.0h);`,T=C=>`
      var<workgroup> rowMaxShared : ${S};
      var<workgroup> rowSumShared : ${S};
      var<workgroup> threadShared : array<${S}, ${n}>;

      fn getValue(row: i32, col: i32, row_stride: i32) -> ${S} {
        let index = row * row_stride + col;
        return x[index];
      }

      fn setValue(row: i32, col: i32, row_stride: i32, value: ${S}) {
        let index = row * row_stride + col;
        result[index] = value;
      }
      ${C.registerUniform("packedCols","i32").declareVariables(b,_)}
      ${C.mainStart()}
        let gindex = i32(global_idx);
        let lindex = i32(local_idx);
        const wg = ${n};
        let row = gindex / wg;
        let cols = uniforms.packedCols;
        let row_stride : i32 = uniforms.packedCols;

        // find the rows max
        ${E}
        for (var col = lindex; col < cols; col += wg) {
          let value = getValue(row, col, row_stride);
          threadMax = max(threadMax, value);
        }
        if (lindex < cols) {
          threadShared[lindex] = threadMax;
        }
        workgroupBarrier();

        var reduceSize = min(cols, wg);
        for (var currSize = reduceSize >> 1;  currSize > 0; currSize = reduceSize >> 1) {
          reduceSize = currSize + (reduceSize & 1);
          if (lindex < currSize) {
            threadShared[lindex] = max(threadShared[lindex], threadShared[lindex + reduceSize]);
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowMaxShared = ${S}(${x("threadShared[0]",g)});
        }
        workgroupBarrier();

        // find the rows sum
        var threadSum = ${S}(0.0);
        for (var col = lindex; col < cols; col += wg) {
          let subExp = exp(getValue(row, col, row_stride) - rowMaxShared);
          threadSum += subExp;
        }
        threadShared[lindex] = threadSum;
        workgroupBarrier();

        for (var currSize = wg >> 1;  currSize > 0; currSize = currSize >> 1) {
          if (lindex < currSize) {
            threadShared[lindex] = threadShared[lindex] + threadShared[lindex + currSize];
          }
          workgroupBarrier();
        }
        if (lindex == 0) {
          rowSumShared = ${S}(${ht("threadShared[0]",g)});
        }
        workgroupBarrier();

        // calculate final value for each element in the row
        for (var col = lindex; col < cols; col += wg) {
          let value = exp(getValue(row, col, row_stride) - rowMaxShared) / rowSumShared;
          setValue(row, col, row_stride, value);
        }
      }`,I=e.compute({name:"Softmax",shaderCache:{hint:`${g}`,inputDependencies:["type"]},getRunData:()=>({outputs:[{dims:u,dataType:p.dataType}],dispatchGroup:{x:$},programUniforms:[{type:6,data:y}]}),getShaderSource:T},{inputs:[p],outputs:[d?-1:0]})[0];d&&e.compute(Me(I,h),{inputs:[I]})},Lc=(e,t)=>{vl(e.inputs),bl(e,t)},Vc=e=>he({axis:e.axis})}),xl,Sl,kl,El,Tl,jc,Fc,jm=D(()=>{"use strict";Q(),te(),ve(),re(),xl=e=>{if(!e||e.length<1)throw new Error("too few inputs")},Sl=(e,t)=>{let r=[],i=t.numOutputs;return e[1].dims[0]>0&&(e[1].getBigInt64Array().forEach(a=>r.push(Number(a))),i=r.length),he({numOutputs:i,axis:t.axis,splitSizes:r})},kl=e=>`
fn calculateOutputIndex(index: u32) -> u32 {
    for (var i: u32 = 0u; i < ${e}u; i += 1u ) {
    if (index < ${G("uniforms.size_in_split_axis","i",e)}) {
        return i;
    }
    }
    return ${e}u;
}`,El=e=>{let t=e.length,r=[];for(let i=0;i<t;++i){let a=e[i].setByIndices("indices","input[global_idx]");t===1?r.push(a):i===0?r.push(`if (output_number == ${i}u) { ${a} }`):i===t-1?r.push(`else { ${a} }`):r.push(`else if (output_number == ${i}) { ${a} }`)}return`
      fn writeBufferData(output_number: u32, indices: ${e[0].type.indices}, global_idx: u32) {
        ${r.join(`
`)}
      }`},Tl=(e,t)=>{let r=e[0].dims,i=A.size(r),a=e[0].dataType,n=A.normalizeAxis(t.axis,r.length),s=new Array(t.numOutputs),l=B("input",a,r.length),d=new Array(t.numOutputs),p=[],h=[],u=0,m=[{type:12,data:i}];for(let g=0;g<t.numOutputs;g++){u+=t.splitSizes[g],d[g]=u;let y=r.slice();y[n]=t.splitSizes[g],h.push(y),s[g]=H(`output${g}`,a,y.length),p.push({dims:h[g],dataType:e[0].dataType})}m.push({type:12,data:d},...F(r,...h));let $=g=>`
  ${g.registerUniform("input_size","u32").registerUniform("size_in_split_axis","u32",d.length).declareVariables(l,...s)}
  ${kl(d.length)}
  ${El(s)}

  ${g.mainStart()}
    ${g.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.input_size")}

    var indices = ${l.offsetToIndices("global_idx")};
    var index = ${l.indicesGet("indices",n)};
    let output_number = calculateOutputIndex(index);
    if (output_number != 0) {
      index -= ${G("uniforms.size_in_split_axis","output_number - 1u",d.length)};
      ${l.indicesSet("indices",n,"index")};
    }
    writeBufferData(output_number, indices, global_idx);
  }`;return{name:"Split",shaderCache:{hint:t.cacheKey,inputDependencies:["rank"]},getShaderSource:$,getRunData:()=>({outputs:p,dispatchGroup:{x:Math.ceil(i/64)},programUniforms:m})}},jc=(e,t)=>{xl(e.inputs);let r=e.inputs.length===1?t:Sl(e.inputs,t);e.compute(Tl(e.inputs,r),{inputs:[0]})},Fc=e=>{let t=e.axis,r=e.splitSizes,i=e.numOutputs<0?r.length:e.numOutputs;if(i!==r.length)throw new Error("numOutputs and splitSizes lengh must be equal");return he({axis:t,numOutputs:i,splitSizes:r})}}),Cl,Il,Gc,Fm=D(()=>{"use strict";Q(),te(),re(),Cl=(e,t,r,i,a)=>{let n=H("output_data",a,r.length,4),s=B("a_data",t[1].dataType,t[1].dims.length,4),l=B("b_data",t[2].dataType,t[2].dims.length,4),d=B("c_data",t[0].dataType,t[0].dims.length,4),p,h=(u,m,$)=>`select(${m}, ${u}, ${$})`;if(!i)p=n.setByOffset("global_idx",h(s.getByOffset("global_idx"),l.getByOffset("global_idx"),d.getByOffset("global_idx")));else{let u=(m,$,g="")=>{let y=`a_data[index_a${$}][component_a${$}]`,x=`b_data[index_b${$}][component_b${$}]`,b=`bool(c_data[index_c${$}] & (0xffu << (component_c${$} * 8)))`;return`
            let output_indices${$} = ${n.offsetToIndices(`global_idx * 4u + ${$}u`)};
            let offset_a${$} = ${s.broadcastedIndicesToOffset(`output_indices${$}`,n)};
            let offset_b${$} = ${l.broadcastedIndicesToOffset(`output_indices${$}`,n)};
            let offset_c${$} = ${d.broadcastedIndicesToOffset(`output_indices${$}`,n)};
            let index_a${$} = offset_a${$} / 4u;
            let index_b${$} = offset_b${$} / 4u;
            let index_c${$} = offset_c${$} / 4u;
            let component_a${$} = offset_a${$} % 4u;
            let component_b${$} = offset_b${$} % 4u;
            let component_c${$} = offset_c${$} % 4u;
            ${m}[${$}] = ${g}(${h(y,x,b)});
          `};a===9?p=`
            var data = vec4<u32>(0);
            ${u("data",0,"u32")}
            ${u("data",1,"u32")}
            ${u("data",2,"u32")}
            ${u("data",3,"u32")}
            output_data[global_idx] = dot(vec4<u32>(0x1, 0x100, 0x10000, 0x1000000), vec4<u32>(data));`:p=`
            ${u("output_data[global_idx]",0)}
            ${u("output_data[global_idx]",1)}
            ${u("output_data[global_idx]",2)}
            ${u("output_data[global_idx]",3)}
          `}return`
        ${e.registerUniform("vec_size","u32").declareVariables(d,s,l,n)}
        ${e.mainStart()}
        ${e.guardAgainstOutOfBoundsWorkgroupSizes("uniforms.vec_size")}
        ${p}
      }`},Il=e=>{let t=e[1].dims,r=e[2].dims,i=e[0].dims,a=e[1].dataType,n=!(A.areEqual(t,r)&&A.areEqual(r,i)),s=t,l=A.size(t);if(n){let p=Wt.calcShape(Wt.calcShape(t,r,!1),i,!1);if(!p)throw new Error("Can't perform where op on the given tensors");s=p,l=A.size(s)}let d=Math.ceil(l/4);return{name:"Where",shaderCache:{inputDependencies:["rank","rank","rank"]},getShaderSource:p=>Cl(p,e,s,n,a),getRunData:()=>({outputs:[{dims:s,dataType:a}],dispatchGroup:{x:Math.ceil(l/64/4)},programUniforms:[{type:12,data:d},...F(i,t,r,s)]})}},Gc=e=>{e.compute(Il(e.inputs))}}),Hc,Gm=D(()=>{"use strict";lm(),Da(),dm(),pm(),cm(),hm(),fm(),wm(),vm(),bm(),xm(),Sm(),km(),Em(),Tm(),Cm(),Im(),zm(),Am(),Om(),Rm(),Hp(),Bm(),mc(),Mm(),Pm(),Dm(),Nm(),Pa(),Um(),Wm(),qm(),Lm(),Vm(),jm(),yc(),yt(),Na(),Fm(),Hc=new Map([["Abs",[Gd]],["Acos",[Hd]],["Acosh",[Kd]],["Add",[Cp]],["ArgMax",[Ld,da]],["ArgMin",[qd,da]],["Asin",[Yd]],["Asinh",[Zd]],["Atan",[Qd]],["Atanh",[Xd]],["Attention",[Vd]],["AveragePool",[Ec,kc]],["BatchNormalization",[jd]],["BiasAdd",[Fd]],["BiasSplitGelu",[Tp]],["Cast",[ep,Jd]],["Ceil",[rp]],["Clip",[tp]],["Concat",[Np,Up]],["Conv",[ma,fa]],["ConvTranspose",[Zp,Yp]],["Cos",[ip]],["Cosh",[ap]],["CumSum",[Qp,Xp]],["DepthToSpace",[Jp,ec]],["DequantizeLinear",[Rc,Bc]],["Div",[Ip]],["Einsum",[tc,rc]],["Elu",[np,er]],["Equal",[zp]],["Erf",[sp]],["Exp",[op]],["Expand",[ic]],["FastGelu",[ac]],["Floor",[up]],["FusedConv",[ma,fa]],["Gather",[sc,nc]],["GatherElements",[dc,lc]],["GatherBlockQuantized",[oc,uc]],["Gelu",[lp]],["Gemm",[cc,pc]],["GlobalAveragePool",[Cc,Tc]],["GlobalMaxPool",[Oc,Ac]],["Greater",[Bp]],["GreaterOrEqual",[Pp]],["GroupQueryAttention",[$c,wc]],["HardSigmoid",[yp,gp]],["InstanceNormalization",[_c]],["LayerNormalization",[vc]],["LeakyRelu",[dp,er]],["Less",[Mp]],["LessOrEqual",[Dp]],["Log",[kp]],["MatMul",[Gp]],["MatMulNBits",[bc,xc]],["MaxPool",[Ic,zc]],["Mul",[Ap]],["MultiHeadAttention",[fc,hc]],["Neg",[cp]],["Not",[pp]],["Pad",[Sc]],["Pow",[Op]],["QuickGelu",[Ep,er]],["Range",[Mc]],["Reciprocal",[hp]],["ReduceMin",[Pd]],["ReduceMean",[Ad]],["ReduceMax",[Md]],["ReduceSum",[Nd]],["ReduceProd",[Dd]],["ReduceL1",[Od]],["ReduceL2",[Rd]],["ReduceLogSum",[Wd]],["ReduceLogSumExp",[Bd]],["ReduceSumSquare",[Ud]],["Relu",[fp]],["Resize",[Pc,Dc]],["RotaryEmbedding",[Nc]],["Sigmoid",[mp]],["Sin",[wp]],["Sinh",[$p]],["Slice",[Wc,qc]],["SkipLayerNormalization",[Uc]],["Split",[jc,Fc]],["Sqrt",[_p]],["Softmax",[Lc,Vc]],["Sub",[Rp]],["Tan",[vp]],["Tanh",[bp]],["ThresholdedRelu",[Sp,er]],["Tile",[gc]],["Transpose",[$d,_d]],["Where",[Gc]]])}),Kc,Hm=D(()=>{"use strict";He(),rt(),re(),Kc=class{constructor(e){this.backend=e,this.repo=new Map,this.attributesBound=!1}getArtifact(e){return this.repo.get(e)}setArtifact(e,t){this.repo.set(e,t)}run(e,t,r,i,a){tt(e.programInfo.name);let n=this.backend.device,s=this.backend.getComputePassEncoder();this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2);let l=[];for(let p of t)l.push({binding:l.length,resource:{buffer:p.buffer}});for(let p of r)l.push({binding:l.length,resource:{buffer:p.buffer}});a&&l.push({binding:l.length,resource:a});let d=n.createBindGroup({layout:e.computePipeline.getBindGroupLayout(0),entries:l,label:e.programInfo.name});if(this.backend.sessionStatus==="capturing"){let p={kernelId:this.backend.currentKernelId,computePipeline:e.computePipeline,bindGroup:d,dispatchGroup:i};this.backend.capturedCommandList.get(this.backend.currentSessionId).push(p)}s.setPipeline(e.computePipeline),s.setBindGroup(0,d),s.dispatchWorkgroups(...i),this.backend.writeTimestamp(this.backend.pendingDispatchNumber*2+1),this.backend.pendingDispatchNumber++,(this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber||this.backend.queryType==="at-passes")&&this.backend.endComputePass(),this.backend.pendingDispatchNumber>=this.backend.maxDispatchNumber&&this.backend.flush(),Ge(e.programInfo.name)}dispose(){}build(e,t){tt(e.name);let r=this.backend.device,i=[];r.features.has("shader-f16")&&i.push("enable f16;");let a=wd(t,this.backend.device.limits),n=e.getShaderSource(a),s=`${i.join(`
`)}
${a.additionalImplementations}
${n}`,l=r.createShaderModule({code:s,label:e.name});ce("verbose",()=>`[WebGPU] ${e.name} shader code: ${s}`);let d=r.createComputePipeline({compute:{module:l,entryPoint:"main"},layout:"auto",label:e.name});return Ge(e.name),{programInfo:e,computePipeline:d,uniformVariablesInfo:a.variablesInfo}}normalizeDispatchGroupSize(e){let t=typeof e=="number"?e:e.x,r=typeof e=="number"?1:e.y||1,i=typeof e=="number"?1:e.z||1,a=this.backend.device.limits.maxComputeWorkgroupsPerDimension;if(t<=a&&r<=a&&i<=a)return[t,r,i];let n=t*r*i,s=Math.ceil(Math.sqrt(n));if(s>a){if(s=Math.ceil(Math.cbrt(n)),s>a)throw new Error("Total dispatch size exceeds WebGPU maximum.");return[s,s,s]}else return[s,s,1]}}}),zl,Al,Ol,Yc,Km=D(()=>{"use strict";He(),Q(),rt(),hd(),om(),Gm(),Hm(),zl=(e,t)=>{if(t.length!==e.length)throw new Error(`inputDependencies length ${t.length} is not equal to inputTensors length ${e.length}.`);let r=[];for(let i=0;i<e.length;++i){let a=e[i].dataType;switch(t[i]){case"none":{r.push("");break}case"type":{r.push(`${a}`);break}case"rank":{let n=e[i].dims.length;r.push(`${a};${n}`);break}case"dims":{let n=e[i].dims.join(",");r.push(`${a};${n}`);break}default:throw new Error(`unsupported input dependency: ${t[i]}`)}}return r.join("|")},Al=(e,t,r)=>{let i=e.name;return e.shaderCache?.hint&&(i+="["+e.shaderCache.hint+"]"),i+=":"+r+`:${zl(t,e.shaderCache?.inputDependencies??new Array(t.length).fill("dims"))}`,i},Ol=class{constructor(e){e&&(this.architecture=e.architecture,this.vendor=e.vendor)}isArchitecture(e){return this.architecture===e}isVendor(e){return this.vendor===e}},Yc=class{constructor(){this.currentSessionId=null,this.currentKernelId=null,this.commandEncoder=null,this.computePassEncoder=null,this.maxDispatchNumber=16,this.pendingDispatchNumber=0,this.pendingKernels=[],this.pendingQueries=new Map,this.sessionStatus="default",this.capturedCommandList=new Map,this.capturedPendingKernels=new Map,this.sessionExternalDataMapping=new Map}get currentKernelCustomData(){if(this.currentKernelId===null)throw new Error("currentKernelCustomData(): currentKernelId is null. (should not happen)");let e=this.kernelCustomData.get(this.currentKernelId);return e||(e={},this.kernelCustomData.set(this.currentKernelId,e)),e}async initialize(e,t){this.env=e;let r=[],i={requiredLimits:{maxComputeWorkgroupStorageSize:t.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:t.limits.maxComputeWorkgroupsPerDimension,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize,maxBufferSize:t.limits.maxBufferSize,maxComputeInvocationsPerWorkgroup:t.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:t.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:t.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:t.limits.maxComputeWorkgroupSizeZ},requiredFeatures:r};t.features.has("chromium-experimental-timestamp-query-inside-passes")?r.push("chromium-experimental-timestamp-query-inside-passes"):t.features.has("timestamp-query")&&r.push("timestamp-query"),t.features.has("shader-f16")&&r.push("shader-f16"),this.device=await t.requestDevice(i),this.adapterInfo=new Ol(t.info||await t.requestAdapterInfo()),this.gpuDataManager=fd(this),this.programManager=new Kc(this),this.kernels=new Map,this.kernelPersistentData=new Map,this.kernelCustomData=new Map,Oa(e.logLevel,!!e.debug),this.device.onuncapturederror=a=>{a.error instanceof GPUValidationError&&console.error(`An uncaught WebGPU validation error was raised: ${a.error.message}`)},Object.defineProperty(this.env.webgpu,"device",{value:this.device,writable:!1,enumerable:!0,configurable:!1}),Object.defineProperty(this.env.webgpu,"adapter",{value:t,writable:!1,enumerable:!0,configurable:!1}),this.setQueryType()}dispose(){typeof this.querySet<"u"&&this.querySet.destroy(),this.gpuDataManager.dispose()}getCommandEncoder(){return this.commandEncoder||(this.commandEncoder=this.device.createCommandEncoder()),this.commandEncoder}getComputePassEncoder(){if(!this.computePassEncoder){let e=this.getCommandEncoder(),t={};this.queryType==="at-passes"&&(t.timestampWrites={querySet:this.querySet,beginningOfPassWriteIndex:this.pendingDispatchNumber*2,endOfPassWriteIndex:this.pendingDispatchNumber*2+1}),this.computePassEncoder=e.beginComputePass(t)}return this.computePassEncoder}endComputePass(){this.computePassEncoder&&(this.computePassEncoder.end(),this.computePassEncoder=null)}flush(){if(!this.commandEncoder)return;tt(),this.endComputePass();let e;this.queryType!=="none"&&(this.commandEncoder.resolveQuerySet(this.querySet,0,this.pendingDispatchNumber*2,this.queryResolveBuffer,0),e=this.device.createBuffer({size:this.pendingDispatchNumber*2*8,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),this.pendingQueries.set(e,this.pendingKernels),this.pendingKernels=[],this.commandEncoder.copyBufferToBuffer(this.queryResolveBuffer,0,e,0,this.pendingDispatchNumber*2*8)),this.device.queue.submit([this.commandEncoder.finish()]),this.gpuDataManager.refreshPendingBuffers(),this.commandEncoder=null,this.pendingDispatchNumber=0,this.queryType!=="none"&&e.mapAsync(GPUMapMode.READ).then(()=>{let t=new BigUint64Array(e.getMappedRange()),r=this.pendingQueries.get(e);for(let i=0;i<t.length/2;i++){let a=r[i],n=a.kernelId,s=this.kernels.get(n),l=s.kernelType,d=s.kernelName,p=a.programName,h=a.inputTensorViews,u=a.outputTensorViews,m=t[i*2],$=t[i*2+1];typeof this.queryTimeBase>"u"&&(this.queryTimeBase=m);let g=Number(m-this.queryTimeBase),y=Number($-this.queryTimeBase);if(!Number.isSafeInteger(g)||!Number.isSafeInteger(y))throw new RangeError("incorrect timestamp range");if(this.env.webgpu.profiling?.ondata)this.env.webgpu.profiling.ondata({version:1,inputsMetadata:h.map(x=>({dims:x.dims,dataType:Tt(x.dataType)})),outputsMetadata:u.map(x=>({dims:x.dims,dataType:Tt(x.dataType)})),kernelId:n,kernelType:l,kernelName:d,programName:p,startTime:g,endTime:y});else{let x="";h.forEach((_,S)=>{x+=`input[${S}]: [${_.dims}] | ${Tt(_.dataType)}, `});let b="";u.forEach((_,S)=>{b+=`output[${S}]: [${_.dims}] | ${Tt(_.dataType)}, `}),console.log(`[profiling] kernel "${n}|${l}|${d}|${p}" ${x}${b}execution time: ${y-g} ns`)}Mr("GPU",`${p}::${m}::${$}`)}e.unmap(),this.pendingQueries.delete(e)}),Ge()}run(e,t,r,i,a,n){tt(e.name);let s=[];for(let _=0;_<t.length;++_){let S=t[_].data;if(S===0)continue;let E=this.gpuDataManager.get(S);if(!E)throw new Error(`no GPU data for input: ${S}`);s.push(E)}let{outputs:l,dispatchGroup:d,programUniforms:p}=e.getRunData(t),h=r.length===0?l.map((_,S)=>S):r;if(h.length!==l.length)throw new Error(`Output size ${h.length} must be equal to ${l.length}.`);let u=[],m=[];for(let _=0;_<l.length;++_){if(!Number.isInteger(h[_])||h[_]<-3||h[_]>=n)throw new Error(`Invalid output index: ${h[_]}`);if(h[_]===-3)continue;let S=h[_]===-1,E=h[_]===-2,T=S||E?a(l[_].dataType,l[_].dims):i(h[_],l[_].dataType,l[_].dims);if(u.push(T),T.data===0)continue;let I=this.gpuDataManager.get(T.data);if(!I)throw new Error(`no GPU data for output: ${T.data}`);if(S&&this.temporaryData.push(I),E){let C=this.kernelPersistentData.get(this.currentKernelId);C||(C=[],this.kernelPersistentData.set(this.currentKernelId,C)),C.push(I)}m.push(I)}if(s.length!==t.length||m.length!==u.length){if(m.length===0)return Ge(e.name),u;throw new Error(`Program ${e.name} has zero-sized tensor(s) in inputs or outputs. This is not supported now.`)}let $;if(p){let _=0,S=[];p.forEach(C=>{let P=typeof C.data=="number"?[C.data]:C.data;if(P.length===0)return;let L=C.type===10?2:4,W,X;C.type===10?(X=P.length>4?16:P.length>2?8:P.length*L,W=P.length>4?16:L*P.length):(X=P.length<=2?P.length*L:16,W=16),_=Math.ceil(_/X)*X,S.push(_);let Z=C.type===10?8:4;_+=P.length>4?Math.ceil(P.length/Z)*W:P.length*L});let E=16;_=Math.ceil(_/E)*E;let T=new ArrayBuffer(_);p.forEach((C,P)=>{let L=S[P],W=typeof C.data=="number"?[C.data]:C.data;if(C.type===6)new Int32Array(T,L,W.length).set(W);else if(C.type===12)new Uint32Array(T,L,W.length).set(W);else if(C.type===10)new Uint16Array(T,L,W.length).set(W);else if(C.type===1)new Float32Array(T,L,W.length).set(W);else throw new Error(`Unsupported uniform type: ${Tt(C.type)}`)});let I=this.gpuDataManager.create(_,GPUBufferUsage.COPY_DST|GPUBufferUsage.UNIFORM);this.device.queue.writeBuffer(I.buffer,0,T,0,_),this.gpuDataManager.release(I.id),$={offset:0,size:_,buffer:I.buffer}}let g=this.programManager.normalizeDispatchGroupSize(d),y=g[1]===1&&g[2]===1,x=Al(e,t,y),b=this.programManager.getArtifact(x);if(b||(b=this.programManager.build(e,g),this.programManager.setArtifact(x,b),ce("info",()=>`[artifact] key: ${x}, programName: ${e.name}`)),p&&b.uniformVariablesInfo){if(p.length!==b.uniformVariablesInfo.length)throw new Error(`Uniform variables count mismatch: expect ${b.uniformVariablesInfo.length}, got ${p.length} in program "${b.programInfo.name}".`);for(let _=0;_<p.length;_++){let S=p[_],E=S.type,T=typeof S.data=="number"?1:S.data.length,[I,C]=b.uniformVariablesInfo[_];if(E!==I||T!==C)throw new Error(`Uniform variable ${_} mismatch: expect type ${I} with size ${C}, got type ${E} with size ${T} in program "${b.programInfo.name}".`)}}if(ce("info",()=>`[ProgramManager] run "${e.name}" (key=${x}) with ${g[0]}x${g[1]}x${g[2]}`),this.queryType!=="none"||this.sessionStatus==="capturing"){let _={kernelId:this.currentKernelId,programName:b.programInfo.name,inputTensorViews:t,outputTensorViews:u};this.pendingKernels.push(_),this.sessionStatus==="capturing"&&this.capturedPendingKernels.get(this.currentSessionId).push(_)}return this.programManager.run(b,s,m,g,$),Ge(e.name),u}upload(e,t){this.gpuDataManager.upload(e,t)}memcpy(e,t){this.gpuDataManager.memcpy(e,t)}async download(e,t){await this.gpuDataManager.download(e,t)}alloc(e){return this.gpuDataManager.create(e).id}free(e){return this.gpuDataManager.release(e)}createKernel(e,t,r,i){let a=Hc.get(e);if(!a)throw new Error(`kernel not implemented: ${e}`);let n={kernelType:e,kernelName:i,kernelEntry:a[0],attributes:[a[1],r]};this.kernels.set(t,n)}releaseKernel(e){let t=this.kernelPersistentData.get(e);if(t){for(let r of t)this.gpuDataManager.release(r.id);this.kernelPersistentData.delete(e)}this.kernelCustomData.delete(e),this.kernels.delete(e)}computeKernel(e,t,r){let i=this.kernels.get(e);if(!i)throw new Error(`kernel not created: ${e}`);let a=i.kernelType,n=i.kernelName,s=i.kernelEntry,l=i.attributes;if(this.currentKernelId!==null)throw new Error(`kernel "[${a}] ${n}" is not allowed to be called recursively`);this.currentKernelId=e,l[0]&&(l[1]=l[0](l[1]),l[0]=void 0),ce("info",()=>`[WebGPU] Start to run kernel "[${a}] ${n}"...`);let d=this.env.debug;this.temporaryData=[];try{return d&&this.device.pushErrorScope("validation"),s(t,l[1]),0}catch(p){return r.push(Promise.resolve(`[WebGPU] Kernel "[${a}] ${n}" failed. ${p}`)),1}finally{d&&r.push(this.device.popErrorScope().then(p=>p?`GPU validation error for kernel "[${a}] ${n}": ${p.message}`:null));for(let p of this.temporaryData)this.gpuDataManager.release(p.id);this.temporaryData=[],this.currentKernelId=null}}registerBuffer(e,t,r,i){let a=this.sessionExternalDataMapping.get(e);a||(a=new Map,this.sessionExternalDataMapping.set(e,a));let n=a.get(t),s=this.gpuDataManager.registerExternalBuffer(r,i,n);return a.set(t,[s,r]),s}unregisterBuffers(e){let t=this.sessionExternalDataMapping.get(e);t&&(t.forEach(r=>this.gpuDataManager.unregisterExternalBuffer(r[0])),this.sessionExternalDataMapping.delete(e))}getBuffer(e){let t=this.gpuDataManager.get(e);if(!t)throw new Error(`no GPU data for buffer: ${e}`);return t.buffer}createDownloader(e,t,r){return async()=>{let i=await oa(this,e,t);return Ra(i.buffer,r)}}writeTimestamp(e){this.queryType==="inside-passes"&&this.computePassEncoder.writeTimestamp(this.querySet,e)}setQueryType(){this.queryType="none",(this.env.webgpu.profiling?.mode==="default"||(typeof this.env.trace>"u"?this.env.wasm.trace:this.env.trace))&&(this.device.features.has("chromium-experimental-timestamp-query-inside-passes")?this.queryType="inside-passes":this.device.features.has("timestamp-query")&&(this.queryType="at-passes"),this.queryType!=="none"&&typeof this.querySet>"u"&&(this.querySet=this.device.createQuerySet({type:"timestamp",count:this.maxDispatchNumber*2}),this.queryResolveBuffer=this.device.createBuffer({size:this.maxDispatchNumber*2*8,usage:GPUBufferUsage.COPY_SRC|GPUBufferUsage.QUERY_RESOLVE})))}captureBegin(){ce("info","captureBegin"),this.capturedCommandList.get(this.currentSessionId)||this.capturedCommandList.set(this.currentSessionId,[]),this.capturedPendingKernels.get(this.currentSessionId)||this.capturedPendingKernels.set(this.currentSessionId,[]),this.flush(),this.sessionStatus="capturing"}captureEnd(){ce("info","captureEnd"),this.flush(),this.sessionStatus="default"}replay(){ce("info","replay"),this.sessionStatus="replaying";let e=this.capturedCommandList.get(this.currentSessionId),t=this.capturedPendingKernels.get(this.currentSessionId),r=e.length;this.pendingKernels=[];for(let i=0;i<r;i++){let a=this.getComputePassEncoder(),n=e[i];this.writeTimestamp(this.pendingDispatchNumber*2),a.setPipeline(n.computePipeline),a.setBindGroup(0,n.bindGroup),a.dispatchWorkgroups(...n.dispatchGroup),this.writeTimestamp(this.pendingDispatchNumber*2+1),this.pendingDispatchNumber++,this.queryType!=="none"&&this.pendingKernels.push(t[i]),(this.pendingDispatchNumber>=this.maxDispatchNumber||this.queryType==="at-passes")&&this.endComputePass(),this.pendingDispatchNumber>=this.maxDispatchNumber&&this.flush()}this.flush(),this.sessionStatus="default"}onReleaseSession(e){this.unregisterBuffers(e),this.capturedCommandList.has(e)&&this.capturedCommandList.delete(e),this.capturedPendingKernels.has(e)&&this.capturedPendingKernels.delete(e),this.gpuDataManager.onReleaseSession(e)}onRunStart(e){this.currentSessionId=e,this.setQueryType()}}}),Rl,ea,ta,Bl,Zc,Ym=D(()=>{"use strict";rt(),Rl=1,ea=()=>Rl++,ta=class{constructor(e,t){this.mlContext=e,this.tensorEntry=t,this.tensorCache=t?[t]:[]}get tensor(){return this.tensorEntry?.[0]}get context(){if(!this.mlContext)throw new Error("MLContext has not been set.");return this.mlContext}set context(e){if(this.mlContext&&this.mlContext!==e)throw new Error("MLTensor in use in a different MLContext.");this.mlContext=e}destroy(){for(let[e]of this.tensorCache)e.destroy();this.tensorCache=[],this.tensorEntry=void 0}trySelectTensor(e,t){for(let[r,i,a]of this.tensorCache)if(t===r){if(this.context!==e)throw new Error("MLTensor cannot be registered with a different MLContext.");return this.tensorEntry=[r,i,a],!0}return!1}async ensureTensor(e,t,r){if(this.tensorEntry){let[n,s,l]=this.tensorEntry;if(s===e&&l.every((d,p)=>d===t[p]))return n}for(let[n,s,l]of this.tensorCache)if(s===e&&l.every((d,p)=>d===t[p])){if(r&&this.tensorEntry){ce("verbose",()=>`[WebNN] Slowdown may occur, having to copy existing tensor {dataType: ${e}, shape: ${t}}`);let d=await this.context.readTensor(this.tensorEntry[0]);this.context.writeTensor(n,d)}return this.tensorEntry=[n,s,l],n}ce("verbose",()=>`[WebNN] MLContext.createTensor {dataType: ${e}, shape: ${t}}`);let i=MLTensorUsage.READ|MLTensorUsage.WRITE,a=await this.context.createTensor({dataType:e,shape:t,dimensions:t,usage:i});return this.tensorEntry=[a,e,t],this.tensorCache.push(this.tensorEntry),this.activeUpload&&(this.mlContext?.writeTensor(a,this.activeUpload),this.activeUpload=void 0),a}upload(e){if(!this.tensorEntry){this.activeUpload=new Uint8Array(e);return}this.mlContext?.writeTensor(this.tensorEntry[0],e)}async download(e){if(this.activeUpload)if(e){e instanceof ArrayBuffer?new Uint8Array(e).set(this.activeUpload):new Uint8Array(e.buffer,e.byteOffset,e.byteLength).set(this.activeUpload);return}else return this.activeUpload.buffer;if(!this.tensorEntry)throw new Error("Tensor has not been created.");return e?this.context.readTensor(this.tensorEntry[0],e):this.context.readTensor(this.tensorEntry[0])}},Bl=class{constructor(e){this.backend=e,this.tensorsById=new Map,this.tensorIdsByContext=new Map}reserveTensorId(){let e=ea();return this.tensorsById.set(e,new ta),e}releaseTensorId(e){let t=this.tensorsById.get(e);if(t){t.destroy(),this.tensorsById.delete(e);for(let[r,i]of this.tensorIdsByContext)if(i.has(e)){i.delete(e),i.size===0&&this.tensorIdsByContext.delete(r);break}}}async ensureTensor(e,t,r,i){ce("verbose",()=>`[WebNN] TensorManager.ensureTensor {tensorId: ${e}, dataType: ${t}, shape: ${r}, copyOld: ${i}}`);let a=this.tensorsById.get(e);if(!a)throw new Error("Tensor not found.");return a.context=this.backend.currentContext,this.tensorIdsByContext.has(this.backend.currentContext)||this.tensorIdsByContext.set(this.backend.currentContext,new Set),this.tensorIdsByContext.get(this.backend.currentContext)?.add(e),a.ensureTensor(t,r,i)}upload(e,t){this.tensorsById.get(e).upload(t)}async download(e,t){return ce("verbose",()=>`[WebNN] TensorManager.download {tensorId: ${e}, dstBuffer: ${t?.byteLength}}`),this.tensorsById.get(e).download(t)}releaseTensorsForContext(e){let t=this.tensorIdsByContext.get(e);if(t){for(let r of t)this.tensorsById.get(r).destroy(),this.tensorsById.delete(r);this.tensorIdsByContext.delete(e)}}registerTensor(e,t,r,i){for(let[s,l]of this.tensorsById)if(l.trySelectTensor(e,t))return s;let a=ea();this.tensorsById.set(a,new ta(e,[t,r,i]));let n=this.tensorIdsByContext.get(e);return n||(n=new Set,this.tensorIdsByContext.set(e,n)),n.add(a),a}},Zc=(...e)=>new Bl(...e)}),ra,Qc,Zm=D(()=>{"use strict";Q(),Ct(),hd(),Ym(),rt(),ra=new Map([[1,"float32"],[10,"float16"],[6,"int32"],[12,"uint32"],[7,"int64"],[13,"uint64"],[3,"int8"],[2,"uint8"],[9,"uint8"]]),Qc=class{constructor(e){this.tensorManager=Zc(this),this.mlContextBySessionId=new Map,this.sessionIdsByMLContext=new Map,Oa(e.logLevel,!!e.debug)}get currentSessionId(){if(this.activeSessionId===void 0)throw new Error("No active session");return this.activeSessionId}onRunStart(e){this.activeSessionId=e}get currentContext(){let e=this.getMLContext(this.currentSessionId);if(!e)throw new Error(`No MLContext found for session ${this.currentSessionId}`);return e}registerMLContext(e,t){this.mlContextBySessionId.set(e,t);let r=this.sessionIdsByMLContext.get(t);r||(r=new Set,this.sessionIdsByMLContext.set(t,r)),r.add(e)}onReleaseSession(e){let t=this.mlContextBySessionId.get(e);if(!t)return;this.mlContextBySessionId.delete(e);let r=this.sessionIdsByMLContext.get(t);r.delete(e),r.size===0&&(this.sessionIdsByMLContext.delete(t),this.tensorManager.releaseTensorsForContext(t))}getMLContext(e){return this.mlContextBySessionId.get(e)}reserveTensorId(){return this.tensorManager.reserveTensorId()}releaseTensorId(e){ce("verbose",()=>`[WebNN] releaseTensorId {tensorId: ${e}}`),this.tensorManager.releaseTensorId(e)}async ensureTensor(e,t,r,i){let a=ra.get(t);if(!a)throw new Error(`Unsupported ONNX data type: ${t}`);return this.tensorManager.ensureTensor(e,a,r,i)}uploadTensor(e,t){if(!Se().shouldTransferToMLTensor)throw new Error("Trying to upload to a MLTensor while shouldTransferToMLTensor is false");ce("verbose",()=>`[WebNN] uploadTensor {tensorId: ${e}, data: ${t.byteLength}}`),this.tensorManager.upload(e,t)}async downloadTensor(e,t){return this.tensorManager.download(e,t)}createMLTensorDownloader(e,t){return async()=>{let r=await this.tensorManager.download(e);return Ra(r,t)}}registerMLTensor(e,t,r){let i=ra.get(t);if(!i)throw new Error(`Unsupported ONNX data type: ${t}`);let a=this.tensorManager.registerTensor(this.currentContext,e,i,r);return ce("verbose",()=>`[WebNN] registerMLTensor {tensor: ${e}, dataType: ${i}, dimensions: ${r}} -> {tensorId: ${a}}`),a}flush(){}}}),Xc={};ar(Xc,{init:()=>Jc});var Ir,Ml,Jc,Qm=D(()=>{"use strict";Q(),Km(),rt(),te(),Zm(),Ir=class eh{constructor(t,r,i,a){this.module=t,this.dataType=r,this.data=i,this.dims=a}getFloat32Array(){if(this.dataType!==1)throw new Error("Invalid data type");let t=A.size(this.dims);return t===0?new Float32Array:new Float32Array(this.module.HEAP8.buffer,this.data,t)}getBigInt64Array(){if(this.dataType!==7)throw new Error("Invalid data type");let t=A.size(this.dims);return t===0?new BigInt64Array:new BigInt64Array(this.module.HEAP8.buffer,this.data,t)}getInt32Array(){if(this.dataType!==6)throw new Error("Invalid data type");let t=A.size(this.dims);return t===0?new Int32Array:new Int32Array(this.module.HEAP8.buffer,this.data,t)}getUint16Array(){if(this.dataType!==10&&this.dataType!==4)throw new Error("Invalid data type");let t=A.size(this.dims);return t===0?new Uint16Array:new Uint16Array(this.module.HEAP8.buffer,this.data,t)}reshape(t){if(A.size(t)!==A.size(this.dims))throw new Error("Invalid new shape");return new eh(this.module,this.dataType,this.data,t)}},Ml=class{constructor(e,t,r){this.module=e,this.backend=t,this.customDataOffset=0,this.customDataSize=0,this.adapterInfo=t.adapterInfo;let i=e.HEAPU32,a=r>>>2;this.opKernelContext=i[a++];let n=i[a++];this.outputCount=i[a++],this.customDataOffset=i[a++],this.customDataSize=i[a++];let s=[];for(let l=0;l<n;l++){let d=i[a++],p=i[a++],h=i[a++],u=[];for(let m=0;m<h;m++)u.push(i[a++]);s.push(new Ir(e,d,p,u))}this.inputs=s}get kernelCustomData(){return this.backend.currentKernelCustomData}get customDataBuffer(){return this.module.HEAPU8.subarray(this.customDataOffset,this.customDataOffset+this.customDataSize)}getMaxComputeWorkgroupSizes(){return[this.backend.device.limits.maxComputeWorkgroupSizeX,this.backend.device.limits.maxComputeWorkgroupSizeY,this.backend.device.limits.maxComputeWorkgroupSizeZ]}getMaxComputeWorkgroupStoragesize(){return this.backend.device.limits.maxComputeWorkgroupStorageSize}compute(e,t){let r=t?.inputs?.map(s=>typeof s=="number"?this.inputs[s]:s)??this.inputs,i=t?.outputs??[],a=(s,l,d)=>new Ir(this.module,l,this.output(s,d),d),n=(s,l)=>{let d=Nt(s,l);if(!d)throw new Error(`Unsupported data type: ${s}`);let p=d>0?this.backend.gpuDataManager.create(d).id:0;return new Ir(this.module,s,p,l)};return this.backend.run(e,r,i,a,n,this.outputCount)}output(e,t){let r=this.module.stackSave();try{let i=this.module.stackAlloc((1+t.length)*4),a=i>>2;this.module.HEAPU32[a++]=t.length;for(let n=0;n<t.length;n++)this.module.HEAPU32[a++]=t[n];return this.module._JsepOutput(this.opKernelContext,e,i)}catch(i){throw new Error(`Failed to generate kernel's output[${e}] with dims [${t}]. If you are running with pre-allocated output, please make sure the output type/dims are correct. Error: ${i}`)}finally{this.module.stackRestore(r)}}},Jc=async(e,t,r,i)=>{let a=t.jsepInit;if(!a)throw new Error("Failed to initialize JSEP. The WebAssembly module is not built with JSEP support.");if(e==="webgpu"){let n=new Yc;await n.initialize(r,i),a("webgpu",[n,s=>n.alloc(s),s=>n.free(s),(s,l,d,p=!1)=>{if(p)ce("verbose",()=>`[WebGPU] jsepCopyGpuToGpu: src=${s}, dst=${l}, size=${d}`),n.memcpy(s,l);else{ce("verbose",()=>`[WebGPU] jsepCopyCpuToGpu: dataOffset=${s}, gpuDataId=${l}, size=${d}`);let h=t.HEAPU8.subarray(s>>>0,(s>>>0)+d);n.upload(l,h)}},async(s,l,d)=>{ce("verbose",()=>`[WebGPU] jsepCopyGpuToCpu: gpuDataId=${s}, dataOffset=${l}, size=${d}`),await n.download(s,()=>t.HEAPU8.subarray(l>>>0,(l>>>0)+d))},(s,l,d)=>n.createKernel(s,l,d,t.UTF8ToString(t._JsepGetNodeName(l))),s=>n.releaseKernel(s),(s,l,d,p)=>{ce("verbose",()=>`[WebGPU] jsepRun: sessionHandle=${d}, kernel=${s}, contextDataOffset=${l}`);let h=new Ml(t,n,l);return n.computeKernel(s,h,p)},()=>n.captureBegin(),()=>n.captureEnd(),()=>n.replay()])}else{let n=new Qc(r);a("webnn",[n,()=>n.reserveTensorId(),s=>n.releaseTensorId(s),async(s,l,d,p)=>n.ensureTensor(s,l,d,p),(s,l)=>{n.uploadTensor(s,l)},async(s,l)=>n.downloadTensor(s,l)])}}}),Pl,Va,ja,pt,Dl,Lr,Fa,Ga,ia,Ha,Ka,Ya,th=D(()=>{"use strict";nm(),sm(),Q(),Ct(),Ta(),cd(),Pl=(e,t)=>{Se()._OrtInit(e,t)!==0&&$e("Can't initialize onnxruntime.")},Va=async e=>{Pl(e.wasm.numThreads,Dr(e.logLevel))},ja=async(e,t)=>{{let r=(Qm(),Br(Xc)).init;if(t==="webgpu"){if(typeof navigator>"u"||!navigator.gpu)throw new Error("WebGPU is not supported in current environment");let i=e.webgpu.adapter;if(i){if(typeof i.limits!="object"||typeof i.features!="object"||typeof i.requestDevice!="function")throw new Error("Invalid GPU adapter set in `env.webgpu.adapter`. It must be a GPUAdapter object.")}else{let a=e.webgpu.powerPreference;if(a!==void 0&&a!=="low-power"&&a!=="high-performance")throw new Error(`Invalid powerPreference setting: "${a}"`);let n=e.webgpu.forceFallbackAdapter;if(n!==void 0&&typeof n!="boolean")throw new Error(`Invalid forceFallbackAdapter setting: "${n}"`);if(i=await navigator.gpu.requestAdapter({powerPreference:a,forceFallbackAdapter:n}),!i)throw new Error('Failed to get GPU adapter. You may need to enable flag "--enable-unsafe-webgpu" if you are using Chrome.')}await r("webgpu",Se(),e,i)}if(t==="webnn"){if(typeof navigator>"u"||!navigator.ml)throw new Error("WebNN is not supported in current environment");await r("webnn",Se(),e)}}},pt=new Map,Dl=e=>{let t=Se(),r=t.stackSave();try{let i=t.stackAlloc(8);return t._OrtGetInputOutputCount(e,i,i+4)!==0&&$e("Can't get session input/output count."),[t.HEAP32[i/4],t.HEAP32[i/4+1]]}finally{t.stackRestore(r)}},Lr=e=>{let t=Se(),r=t._malloc(e.byteLength);if(r===0)throw new Error(`Can't create a session. failed to allocate a buffer of size ${e.byteLength}.`);return t.HEAPU8.set(e,r),[r,e.byteLength]},Fa=async(e,t)=>{let r,i,a=Se();Array.isArray(e)?[r,i]=e:e.buffer===a.HEAPU8.buffer?[r,i]=[e.byteOffset,e.byteLength]:[r,i]=Lr(e);let n=0,s=0,l=0,d=[],p=[],h=[];try{if([s,d]=pd(t),t?.externalData&&a.mountExternalData){let _=[];for(let S of t.externalData){let E=typeof S=="string"?S:S.path;_.push(Aa(typeof S=="string"?S:S.data).then(T=>{a.mountExternalData(E,T)}))}await Promise.all(_)}for(let _ of t?.executionProviders??[])if((typeof _=="string"?_:_.name)==="webnn"){if(a.shouldTransferToMLTensor=!1,a.currentContext)throw new Error("WebNN execution provider is already set.");if(typeof _!="string"){let S=_,E=S?.context,T=S?.gpuDevice,I=S?.deviceType,C=S?.numThreads,P=S?.powerPreference;E?a.currentContext=E:T?a.currentContext=await navigator.ml.createContext(T):a.currentContext=await navigator.ml.createContext({deviceType:I,numThreads:C,powerPreference:P})}else a.currentContext=await navigator.ml.createContext();break}n=await a._OrtCreateSession(r,i,s),n===0&&$e("Can't create a session."),a.currentContext&&(a.jsepRegisterMLContext(n,a.currentContext),a.currentContext=void 0,a.shouldTransferToMLTensor=!0);let[u,m]=Dl(n),$=!!t?.enableGraphCapture,g=[],y=[],x=[];for(let _=0;_<u;_++){let S=a._OrtGetInputName(n,_);S===0&&$e("Can't get an input name."),p.push(S),g.push(a.UTF8ToString(S))}for(let _=0;_<m;_++){let S=a._OrtGetOutputName(n,_);S===0&&$e("Can't get an output name."),h.push(S);let E=a.UTF8ToString(S);y.push(E);{if($&&t?.preferredOutputLocation===void 0){x.push("gpu-buffer");continue}let T=typeof t?.preferredOutputLocation=="string"?t.preferredOutputLocation:t?.preferredOutputLocation?.[E]??"cpu";if(T!=="cpu"&&T!=="cpu-pinned"&&T!=="gpu-buffer"&&T!=="ml-tensor")throw new Error(`Not supported preferred output location: ${T}.`);if($&&T!=="gpu-buffer")throw new Error(`Not supported preferred output location: ${T}. Only 'gpu-buffer' location is supported when enableGraphCapture is true.`);x.push(T)}}let b=null;return x.some(_=>_==="gpu-buffer"||_==="ml-tensor")&&(l=a._OrtCreateBinding(n),l===0&&$e("Can't create IO binding."),b={handle:l,outputPreferredLocations:x,outputPreferredLocationsEncoded:x.map(_=>sa(_))}),pt.set(n,[n,p,h,b,$,!1]),[n,g,y]}catch(u){throw p.forEach(m=>a._OrtFree(m)),h.forEach(m=>a._OrtFree(m)),l!==0&&a._OrtReleaseBinding(l),n!==0&&a._OrtReleaseSession(n),u}finally{a._free(r),s!==0&&a._OrtReleaseSessionOptions(s),d.forEach(u=>a._free(u)),a.unmountExternalData?.()}},Ga=e=>{let t=Se(),r=pt.get(e);if(!r)throw new Error(`cannot release session. invalid session id: ${e}`);let[i,a,n,s,l]=r;s&&(l&&t._OrtClearBoundOutputs(s.handle),t._OrtReleaseBinding(s.handle)),t.jsepOnReleaseSession?.(e),a.forEach(d=>t._OrtFree(d)),n.forEach(d=>t._OrtFree(d)),t._OrtReleaseSession(i),pt.delete(e)},ia=(e,t,r,i,a,n=!1)=>{if(!e){t.push(0);return}let s=Se(),l=e[0],d=e[1],p=e[3],h,u;if(l==="string"&&(p==="gpu-buffer"||p==="ml-tensor"))throw new Error("String tensor is not supported on GPU.");if(n&&p!=="gpu-buffer")throw new Error(`External buffer must be provided for input/output index ${a} when enableGraphCapture is true.`);if(p==="gpu-buffer"){let g=e[2].gpuBuffer;u=Nt(Xt(l),d);let y=s.jsepRegisterBuffer;if(!y)throw new Error('Tensor location "gpu-buffer" is not supported without using WebGPU.');h=y(i,a,g,u)}else if(p==="ml-tensor"){let g=e[2].mlTensor;u=Nt(Xt(l),d);let y=s.jsepRegisterMLTensor;if(!y)throw new Error('Tensor location "ml-tensor" is not supported without using WebNN.');h=y(g,Xt(l),d)}else{let g=e[2];if(Array.isArray(g)){u=4*g.length,h=s._malloc(u),r.push(h);let y=h/4;for(let x=0;x<g.length;x++){if(typeof g[x]!="string")throw new TypeError(`tensor data at index ${x} is not a string`);s.HEAPU32[y++]=Ie(g[x],r)}}else u=g.byteLength,h=s._malloc(u),r.push(h),s.HEAPU8.set(new Uint8Array(g.buffer,g.byteOffset,u),h)}let m=s.stackSave(),$=s.stackAlloc(4*d.length);try{let g=$/4;d.forEach(x=>s.HEAP32[g++]=x);let y=s._OrtCreateTensor(Xt(l),h,u,$,d.length,sa(p));y===0&&$e(`Can't create tensor for input/output. session=${i}, index=${a}.`),t.push(y)}finally{s.stackRestore(m)}},Ha=async(e,t,r,i,a,n)=>{let s=Se(),l=pt.get(e);if(!l)throw new Error(`cannot run inference. invalid session id: ${e}`);let d=l[0],p=l[1],h=l[2],u=l[3],m=l[4],$=l[5],g=t.length,y=i.length,x=0,b=[],_=[],S=[],E=[],T=s.stackSave(),I=s.stackAlloc(g*4),C=s.stackAlloc(g*4),P=s.stackAlloc(y*4),L=s.stackAlloc(y*4);try{s.jsepOnRunStart?.(d),[x,b]=dd(n);for(let V=0;V<g;V++)ia(r[V],_,E,e,t[V],m);for(let V=0;V<y;V++)ia(a[V],S,E,e,g+i[V],m);let W=I/4,X=C/4,Z=P/4,J=L/4;for(let V=0;V<g;V++)s.HEAPU32[W++]=_[V],s.HEAPU32[X++]=p[t[V]];for(let V=0;V<y;V++)s.HEAPU32[Z++]=S[V],s.HEAPU32[J++]=h[i[V]];if(u&&!$){let{handle:V,outputPreferredLocations:de,outputPreferredLocationsEncoded:oe}=u;if(p.length!==g)throw new Error(`input count from feeds (${g}) is expected to be always equal to model's input count (${p.length}).`);for(let j=0;j<g;j++){let ie=t[j];await s._OrtBindInput(V,p[ie],_[j])!==0&&$e(`Can't bind input[${j}] for session=${e}.`)}for(let j=0;j<y;j++){let ie=i[j];a[j]?.[3]?s._OrtBindOutput(V,h[ie],S[j],0)!==0&&$e(`Can't bind pre-allocated output[${j}] for session=${e}.`):s._OrtBindOutput(V,h[ie],0,oe[ie])!==0&&$e(`Can't bind output[${j}] to ${de[j]} for session=${e}.`)}pt.set(e,[d,p,h,u,m,!0])}let se;u?se=await s._OrtRunWithBinding(d,u.handle,y,P,x):se=await s._OrtRun(d,C,I,g,L,y,P,x),se!==0&&$e("failed to call OrtRun().");let ue=[];for(let V=0;V<y;V++){let de=s.HEAPU32[P/4+V];if(de===S[V]){ue.push(a[V]);continue}let oe=s.stackSave(),j=s.stackAlloc(4*4),ie=!1,R,N=0;try{s._OrtGetTensorData(de,j,j+4,j+8,j+12)!==0&&$e(`Can't access output tensor data on index ${V}.`);let ee=j/4,fe=s.HEAPU32[ee++];N=s.HEAPU32[ee++];let be=s.HEAPU32[ee++],Ee=s.HEAPU32[ee++],Re=[];for(let me=0;me<Ee;me++)Re.push(s.HEAPU32[be/4+me]);s._OrtFree(be);let Ye=Re.reduce((me,Te)=>me*Te,1);R=Tt(fe);let Pe=u?.outputPreferredLocations[i[V]];if(R==="string"){if(Pe==="gpu-buffer"||Pe==="ml-tensor")throw new Error("String tensor is not supported on GPU.");let me=[],Te=N/4;for(let Ze=0;Ze<Ye;Ze++){let or=s.HEAPU32[Te++],$t=Ze===Ye-1?void 0:s.HEAPU32[Te]-or;me.push(s.UTF8ToString(or,$t))}ue.push([R,Re,me,"cpu"])}else if(Pe==="gpu-buffer"&&Ye>0){let me=s.jsepGetBuffer;if(!me)throw new Error('preferredLocation "gpu-buffer" is not supported without using WebGPU.');let Te=me(N),Ze=Nt(fe,Ye);if(Ze===void 0||!Ia(R))throw new Error(`Unsupported data type: ${R}`);ie=!0,ue.push([R,Re,{gpuBuffer:Te,download:s.jsepCreateDownloader(Te,Ze,R),dispose:()=>{s._OrtReleaseTensor(de)}},"gpu-buffer"])}else if(Pe==="ml-tensor"&&Ye>0){let me=s.jsepEnsureTensor;if(!me)throw new Error('preferredLocation "ml-tensor" is not supported without using WebNN.');if(Nt(fe,Ye)===void 0||!za(R))throw new Error(`Unsupported data type: ${R}`);let Te=await me(N,fe,Re,!1);ie=!0,ue.push([R,Re,{mlTensor:Te,download:s.jsepCreateMLTensorDownloader(N,R),dispose:()=>{s.jsepReleaseTensorId(N),s._OrtReleaseTensor(de)}},"ml-tensor"])}else{let me=Ca(R),Te=new me(Ye);new Uint8Array(Te.buffer,Te.byteOffset,Te.byteLength).set(s.HEAPU8.subarray(N,N+Te.byteLength)),ue.push([R,Re,Te,"cpu"])}}finally{s.stackRestore(oe),R==="string"&&N&&s._free(N),ie||s._OrtReleaseTensor(de)}}return u&&!m&&(s._OrtClearBoundOutputs(u.handle),pt.set(e,[d,p,h,u,m,!1])),ue}finally{s.stackRestore(T),_.forEach(W=>s._OrtReleaseTensor(W)),S.forEach(W=>s._OrtReleaseTensor(W)),E.forEach(W=>s._free(W)),x!==0&&s._OrtReleaseRunOptions(x),b.forEach(W=>s._free(W))}},Ka=e=>{let t=Se(),r=pt.get(e);if(!r)throw new Error("invalid session id");let i=r[0],a=t._OrtEndProfiling(i);a===0&&$e("Can't get an profile file name."),t._OrtFree(a)},Ya=e=>{let t=[];for(let r of e){let i=r[2];!Array.isArray(i)&&"buffer"in i&&t.push(i.buffer)}return t}}),ct,Ue,Mt,Yt,Zt,zr,aa,Ar,St,kt,Nl,rh,ih,ah,nh,sh,oh,uh,lh=D(()=>{"use strict";He(),th(),Ct(),Vr(),ct=()=>!!ge.wasm.proxy&&typeof document<"u",Mt=!1,Yt=!1,Zt=!1,Ar=new Map,St=(e,t)=>{let r=Ar.get(e);r?r.push(t):Ar.set(e,[t])},kt=()=>{if(Mt||!Yt||Zt||!Ue)throw new Error("worker not ready")},Nl=e=>{switch(e.data.type){case"init-wasm":Mt=!1,e.data.err?(Zt=!0,aa[1](e.data.err)):(Yt=!0,aa[0]()),zr&&(URL.revokeObjectURL(zr),zr=void 0);break;case"init-ep":case"copy-from":case"create":case"release":case"run":case"end-profiling":{let t=Ar.get(e.data.type);e.data.err?t.shift()[1](e.data.err):t.shift()[0](e.data.out);break}default:}},rh=async()=>{if(!Yt){if(Mt)throw new Error("multiple calls to 'initWasm()' detected.");if(Zt)throw new Error("previous call to 'initWasm()' failed.");if(Mt=!0,ct())return new Promise((e,t)=>{Ue?.terminate(),ud().then(([r,i])=>{try{Ue=i,Ue.onerror=n=>t(n),Ue.onmessage=Nl,aa=[e,t];let a={type:"init-wasm",in:ge};Ue.postMessage(a),zr=r}catch(a){t(a)}},t)});try{await Ea(ge.wasm),await Va(ge),Yt=!0}catch(e){throw Zt=!0,e}finally{Mt=!1}}},ih=async e=>{if(ct())return kt(),new Promise((t,r)=>{St("init-ep",[t,r]);let i={type:"init-ep",in:{epName:e,env:ge}};Ue.postMessage(i)});await ja(ge,e)},ah=async e=>ct()?(kt(),new Promise((t,r)=>{St("copy-from",[t,r]);let i={type:"copy-from",in:{buffer:e}};Ue.postMessage(i,[e.buffer])})):Lr(e),nh=async(e,t)=>{if(ct()){if(t?.preferredOutputLocation)throw new Error('session option "preferredOutputLocation" is not supported for proxy.');return kt(),new Promise((r,i)=>{St("create",[r,i]);let a={type:"create",in:{model:e,options:{...t}}},n=[];e instanceof Uint8Array&&n.push(e.buffer),Ue.postMessage(a,n)})}else return Fa(e,t)},sh=async e=>{if(ct())return kt(),new Promise((t,r)=>{St("release",[t,r]);let i={type:"release",in:e};Ue.postMessage(i)});Ga(e)},oh=async(e,t,r,i,a,n)=>{if(ct()){if(r.some(s=>s[3]!=="cpu"))throw new Error("input tensor on GPU is not supported for proxy.");if(a.some(s=>s))throw new Error("pre-allocated output tensor is not supported for proxy.");return kt(),new Promise((s,l)=>{St("run",[s,l]);let d=r,p={type:"run",in:{sessionId:e,inputIndices:t,inputs:d,outputIndices:i,options:n}};Ue.postMessage(p,Ya(d))})}else return Ha(e,t,r,i,a,n)},uh=async e=>{if(ct())return kt(),new Promise((t,r)=>{St("end-profiling",[t,r]);let i={type:"end-profiling",in:e};Ue.postMessage(i)});Ka(e)}}),na,Ul,dh,Xm=D(()=>{"use strict";He(),lh(),Q(),ka(),cd(),na=(e,t)=>{switch(e.location){case"cpu":return[e.type,e.dims,e.data,"cpu"];case"gpu-buffer":return[e.type,e.dims,{gpuBuffer:e.gpuBuffer},"gpu-buffer"];case"ml-tensor":return[e.type,e.dims,{mlTensor:e.mlTensor},"ml-tensor"];default:throw new Error(`invalid data location: ${e.location} for ${t()}`)}},Ul=e=>{switch(e[3]){case"cpu":return new ke(e[0],e[2],e[1]);case"gpu-buffer":{let t=e[0];if(!Ia(t))throw new Error(`not supported data type: ${t} for deserializing GPU tensor`);let{gpuBuffer:r,download:i,dispose:a}=e[2];return ke.fromGpuBuffer(r,{dataType:t,dims:e[1],download:i,dispose:a})}case"ml-tensor":{let t=e[0];if(!za(t))throw new Error(`not supported data type: ${t} for deserializing MLTensor tensor`);let{mlTensor:r,download:i,dispose:a}=e[2];return ke.fromMLTensor(r,{dataType:t,dims:e[1],download:i,dispose:a})}default:throw new Error(`invalid data location: ${e[3]}`)}},dh=class{async fetchModelAndCopyToWasmMemory(e){return ah(await Aa(e))}async loadModel(e,t){tt();let r;typeof e=="string"?r=await this.fetchModelAndCopyToWasmMemory(e):r=e,[this.sessionId,this.inputNames,this.outputNames]=await nh(r,t),Ge()}async dispose(){return sh(this.sessionId)}async run(e,t,r){tt();let i=[],a=[];Object.entries(e).forEach(u=>{let m=u[0],$=u[1],g=this.inputNames.indexOf(m);if(g===-1)throw new Error(`invalid input '${m}'`);i.push($),a.push(g)});let n=[],s=[];Object.entries(t).forEach(u=>{let m=u[0],$=u[1],g=this.outputNames.indexOf(m);if(g===-1)throw new Error(`invalid output '${m}'`);n.push($),s.push(g)});let l=i.map((u,m)=>na(u,()=>`input "${this.inputNames[a[m]]}"`)),d=n.map((u,m)=>u?na(u,()=>`output "${this.outputNames[s[m]]}"`):null),p=await oh(this.sessionId,a,l,s,d,r),h={};for(let u=0;u<p.length;u++)h[this.outputNames[s[u]]]=n[u]??Ul(p[u]);return Ge(),h}startProfiling(){}endProfiling(){uh(this.sessionId)}}}),ph={};ar(ph,{OnnxruntimeWebAssemblyBackend:()=>$a,initializeFlags:()=>wa,wasmBackend:()=>ch});var wa,$a,ch,Jm=D(()=>{"use strict";He(),lh(),Xm(),Vr(),wa=()=>{if((typeof ge.wasm.initTimeout!="number"||ge.wasm.initTimeout<0)&&(ge.wasm.initTimeout=0),ge.wasm.simd===!1&&console.warn('Deprecated property "env.wasm.simd" is set to false. non-SIMD build is no longer provided, and this setting will be ignored.'),typeof ge.wasm.proxy!="boolean"&&(ge.wasm.proxy=!1),typeof ge.wasm.trace!="boolean"&&(ge.wasm.trace=!1),typeof ge.wasm.numThreads!="number"||!Number.isInteger(ge.wasm.numThreads)||ge.wasm.numThreads<=0)if(typeof self<"u"&&!self.crossOriginIsolated)ge.wasm.numThreads=1;else{let e=typeof navigator>"u"?Uf("node:os").cpus().length:navigator.hardwareConcurrency;ge.wasm.numThreads=Math.min(4,Math.ceil((e||1)/2))}},$a=class{async init(e){wa(),await rh(),await ih(e)}async createInferenceSessionHandler(e,t){let r=new dh;return await r.loadModel(e,t),Promise.resolve(r)}},ch=new $a});He();He();He();var eg="1.20.1";{let e=(Jm(),Br(ph)).wasmBackend;Dt("webgpu",e,5),Dt("webnn",e,5),Dt("cpu",e,10),Dt("wasm",e,10)}Object.defineProperty(ge.versions,"web",{value:eg,enumerable:!0});var hh={63:"laptop",64:"mouse",65:"remote",66:"keyboard",67:"cell phone",73:"book",62:"monitor / TV"},rg=.5,ig=.45,Za=320,sr=112,ag=.5,Ke=null,It=null,Qa=null;function it(e){self.postMessage(e)}async function ng(e,t,r,i,a){ge.wasm.wasmPaths=e,ge.wasm.numThreads=i;let n=!!navigator.gpu;console.info("[OnnxWorker] WebGPU available:",n,"| threads:",i,"| loadObjects:",a),Ke=await fh("MobileFaceNet",t,n),a?It=await fh("YOLOv8n",r,n):console.info("[OnnxWorker] YOLOv8n skipped (object detection disabled for this tier)"),it({type:"READY",hasIdentity:!!Ke,hasObjects:!!It})}async function fh(e,t,r){let i={graphOptimizationLevel:"all",enableCpuMemArena:!0};if(r)try{let a=await nr.create(t,{...i,executionProviders:["webgpu"]});return console.info(`[OnnxWorker] ${e} ready (WebGPU)`),a}catch(a){console.warn(`[OnnxWorker] ${e} WebGPU failed, retrying on WASM:`,a)}try{let a=await nr.create(t,{...i,executionProviders:["wasm"]});return console.info(`[OnnxWorker] ${e} ready (WASM)`),a}catch(a){return console.warn(`[OnnxWorker] ${e} unavailable:`,a),null}}function mh(e){let t=sr,i=new OffscreenCanvas(t,t).getContext("2d");i.drawImage(e,0,0,t,t);let a=i.getImageData(0,0,t,t).data,n=new Float32Array(3*t*t);for(let s=0;s<t*t;s++)n[s]=a[s*4]/127.5-1,n[t*t+s]=a[s*4+1]/127.5-1,n[2*t*t+s]=a[s*4+2]/127.5-1;return n}function sg(e){let t=Za,r=Math.min(t/e.width,t/e.height),i=Math.round(e.width*r),a=Math.round(e.height*r),n=Math.floor((t-i)/2),s=Math.floor((t-a)/2),d=new OffscreenCanvas(t,t).getContext("2d");d.fillStyle="#808080",d.fillRect(0,0,t,t),d.drawImage(e,n,s,i,a);let p=d.getImageData(0,0,t,t).data,h=new Float32Array(3*t*t);for(let u=0;u<t*t;u++)h[u]=p[u*4]/255,h[t*t+u]=p[u*4+1]/255,h[2*t*t+u]=p[u*4+2]/255;return{tensor:h,scaleX:r,scaleY:r,padX:n,padY:s}}function og(e,t){let r=0,i=0,a=0;for(let n=0;n<e.length;n++)r+=e[n]*t[n],i+=e[n]*e[n],a+=t[n]*t[n];return r/(Math.sqrt(i)*Math.sqrt(a)||1e-8)}function gh(e){let t=0;for(let i of e)t+=i*i;t=Math.sqrt(t)||1e-8;let r=new Float32Array(e.length);for(let i=0;i<e.length;i++)r[i]=e[i]/t;return r}function ug(e,t){let r=e.cx-e.w/2,i=e.cy-e.h/2,a=e.cx+e.w/2,n=e.cy+e.h/2,s=t.cx-t.w/2,l=t.cy-t.h/2,d=t.cx+t.w/2,p=t.cy+t.h/2,h=Math.max(0,Math.min(a,d)-Math.max(r,s)),u=Math.max(0,Math.min(n,p)-Math.max(i,l)),m=h*u;return m===0?0:m/((a-r)*(n-i)+(d-s)*(p-l)-m)}function lg(e,t){e.sort((a,n)=>n.score-a.score);let r=new Uint8Array(e.length),i=[];for(let a=0;a<e.length;a++)if(!r[a]){i.push(e[a]);for(let n=a+1;n<e.length;n++)!r[n]&&e[a].classId===e[n].classId&&ug(e[a],e[n])>t&&(r[n]=1)}return i}function dg(e,t){let r=t,i=[];for(let a=0;a<r;a++){let n=rg-1e-6,s=-1;for(let[l]of Object.entries(hh)){let d=Number(l),p=e[(4+d)*r+a];p>n&&(n=p,s=d)}s<0||i.push({cx:e[0*r+a],cy:e[1*r+a],w:e[2*r+a],h:e[3*r+a],classId:s,score:n})}return lg(i,ig).map(a=>hh[a.classId])}async function pg(e){if(!Ke){e.close(),it({type:"FRAME_DONE"});return}try{let t=mh(e);e.close();let i={[Ke.inputNames[0]]:new ke("float32",t,[1,3,sr,sr])},n=(await Ke.run(i))[Ke.outputNames[0]].data;Qa=gh(n),it({type:"REFERENCE_SET"})}catch(t){e.close(),console.warn("[OnnxWorker] SET_REFERENCE failed:",t),it({type:"FRAME_DONE"})}}async function cg(e,t){if(!Ke||!Qa){e.close(),it({type:"FRAME_DONE"});return}try{let r=mh(e);e.close();let a={[Ke.inputNames[0]]:new ke("float32",r,[1,3,sr,sr])},n=await Ke.run(a),s=gh(n[Ke.outputNames[0]].data),l=og(Qa,s);it({type:"IDENTITY_RESULT",match:l>=ag,similarity:l,ts:t})}catch(r){e.close(),console.warn("[OnnxWorker] CHECK_IDENTITY failed:",r),it({type:"FRAME_DONE"})}}async function hg(e,t){if(!It){e.close(),it({type:"FRAME_DONE"});return}try{let{tensor:r}=sg(e);e.close();let a={[It.inputNames[0]]:new ke("float32",r,[1,3,Za,Za])},s=(await It.run(a))[It.outputNames[0]],l=s.data,d=s.dims[s.dims.length-1],p=dg(l,d);it({type:"OBJECT_RESULT",labels:p,ts:t})}catch(r){e.close(),console.warn("[OnnxWorker] DETECT_OBJECTS failed:",r),it({type:"FRAME_DONE"})}}self.onmessage=e=>{let t=e.data;switch(t.type){case"INIT":ng(t.wasmBase,t.faceModelPath,t.objModelPath,t.numThreads,t.loadObjects);break;case"SET_REFERENCE":pg(t.faceCrop);break;case"CHECK_IDENTITY":cg(t.faceCrop,t.ts);break;case"DETECT_OBJECTS":hg(t.frame,t.ts);break;case"DESTROY":Ke?.release?.(),It?.release?.(),self.close();break}};
