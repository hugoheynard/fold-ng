import{s as C,X as _,aj as z,ak as x,u as e,a0 as d,al as y,A as i,ɵ as P,w as O,x as w,E as M,y as m,am as S,N as A,q as l,O as T,z as v,L as u,D as p,j as h,an as F,t as q,e as I,W as U,l as k}from"./index-CaP4_bL7.js";import{f as E}from"./contrast-eZwJRcbm.js";function L(t){let a=0;for(let n=0;n<t.length;n+=1)a=t.charCodeAt(n)+((a<<5)-a);return a}const c=["#63b3ed","#68d391","#f6ad55","#fc8181","#b794f4","#76e4f7","#fbb6ce","#f6e05e","#4fd1c5","#a3bffa"],j=["#f687b3","#9ae6b4","#fbd38d","#feb2b2","#d6bcfa","#81e6d9","#e9d8fd","#fefcbf","#bee3f8","#c6f6d5"],D=["#a8d8ea","#b5ead7","#ffdac1","#ffb7b2","#c7b6e8","#b2ebf2","#ffc8dd","#fdf6a8","#a0e7e5","#c5cae9"],g={vivid:c,extended:[...c,...j],pastel:D};function f(t){const a=typeof t=="string"?g[t]:t;return a.length>0?a:g.vivid}const V=new z("fold.palette.default");class o{_current=C(f(_(V,{optional:!0})??"vivid"));current=this._current.asReadonly();use(a){this._current.set(f(a))}colorFor(a){const n=this._current(),r=Math.abs(L(a))%n.length;return n[r]??n[0]??"transparent"}static ɵfac=function(n){return new(n||o)};static ɵprov=x({token:o,factory:o.ɵfac})}function R(t,a){if(t&1){const n=M();m(0,"div",2)(1,"img",3),S("error",function(){A(n);const b=l();return T(b.imageFailed.set(!0))}),v()()}if(t&2){const n=l();u("size-sm",n.size()==="sm")("size-md",n.size()==="md")("size-lg",n.size()==="lg")("variant-ghost",n.variant()==="ghost")("shape-square",n.square())("is-muted",n.muted()),p("data-ring",n.ring()==="none"?null:n.ring())("data-ring-style",n.ringStyle())("title",n.name()),h(),F("src",n.imageUrl(),q)("alt",n.name())}}function K(t,a){if(t&1&&(m(0,"div",4),I(1),v()),t&2){const n=l();U("background",n.variant()==="solid"?n.color():"")("color",n.variant()==="solid"?n.onColor():""),u("size-sm",n.size()==="sm")("size-md",n.size()==="md")("size-lg",n.size()==="lg")("variant-ghost",n.variant()==="ghost")("shape-square",n.square())("is-muted",n.muted()),p("data-ring",n.ring()==="none"?null:n.ring())("data-ring-style",n.ringStyle())("title",n.name()),h(),k(" ",n.initials()," ")}}const N="#1a202c",H="#ffffff";class s{palette=_(o);name=e.required();size=e("md");colorSeed=e(void 0);variant=e("solid");square=e(!1,{transform:d});imageUrl=e(void 0);muted=e(!1,{transform:d});ring=e("none");ringStyle=e("solid");imageFailed=y(()=>(this.imageUrl(),!1));showImage=i(()=>!!this.imageUrl()&&!this.imageFailed());onColor=i(()=>E(this.color(),N,H));initials=i(()=>{const a=this.name().trim();if(!a)return"?";const[n="",r=""]=a.split(/\s+/);return r?(n.charAt(0)+r.charAt(0)).toUpperCase():a.substring(0,2).toUpperCase()});color=i(()=>this.palette.colorFor(this.colorSeed()??this.name()));static ɵfac=function(n){return new(n||s)};static ɵcmp=P({type:s,selectors:[["fold-avatar"]],inputs:{name:[1,"name"],size:[1,"size"],colorSeed:[1,"colorSeed"],variant:[1,"variant"],square:[1,"square"],imageUrl:[1,"imageUrl"],muted:[1,"muted"],ring:[1,"ring"],ringStyle:[1,"ringStyle"]},decls:2,vars:1,consts:[[1,"avatar","has-image",3,"size-sm","size-md","size-lg","variant-ghost","shape-square","is-muted"],[1,"avatar",3,"size-sm","size-md","size-lg","variant-ghost","shape-square","is-muted","background","color"],[1,"avatar","has-image"],[1,"avatar-img",3,"error","src","alt"],[1,"avatar"]],template:function(n,r){n&1&&O(0,R,2,17,"div",0)(1,K,2,20,"div",1),n&2&&w(r.showImage()?0:1)},styles:[`@charset "UTF-8";
.avatar[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  font-weight: var(--fold-weight-bold);
  letter-spacing: var(--fold-tracking-wide);
  user-select: none;
  border-radius: var(--fold-radius-round);
}

.avatar.size-sm[_ngcontent-%COMP%] {
  width: 20px;
  height: 20px;
  font-size: 7px;
}

.avatar.size-md[_ngcontent-%COMP%] {
  width: 32px;
  height: 32px;
  font-size: 11px;
}

.avatar.size-lg[_ngcontent-%COMP%] {
  width: 44px;
  height: 44px;
  font-size: 15px;
}


.avatar.variant-ghost[_ngcontent-%COMP%] {
  background: var(--fold-color-surface-raised);
  color: var(--fold-color-text-secondary);
  border: 1px dashed var(--fold-color-border);
}


.avatar.shape-square[_ngcontent-%COMP%] {
  border-radius: var(--fold-radius-sm);
}

.avatar.has-image[_ngcontent-%COMP%] {
  overflow: hidden;
  background: var(--fold-color-surface-raised);
  border: 1px solid var(--fold-color-border);
}



.avatar.has-image.variant-ghost[_ngcontent-%COMP%] {
  border-style: dashed;
}

.avatar-img[_ngcontent-%COMP%] {
  width: 100%;
  height: 100%;
  object-fit: cover;
}


.avatar.is-muted[_ngcontent-%COMP%] {
  opacity: 0.45;
}




.avatar[data-ring][_ngcontent-%COMP%] {
  outline: 2px solid var(--avatar-ring, transparent);
  outline-offset: 2px;
}

.avatar[data-ring-style=dotted][_ngcontent-%COMP%] {
  outline-style: dotted;
}

.avatar[data-ring=accent][_ngcontent-%COMP%] {
  --avatar-ring: var(--fold-color-primary);
}

.avatar[data-ring=info][_ngcontent-%COMP%] {
  --avatar-ring: var(--fold-color-info);
}

.avatar[data-ring=warning][_ngcontent-%COMP%] {
  --avatar-ring: var(--fold-color-warning);
}

.avatar[data-ring=alert][_ngcontent-%COMP%] {
  --avatar-ring: var(--fold-color-alert);
}

.avatar[data-ring=success][_ngcontent-%COMP%] {
  --avatar-ring: var(--fold-color-success);
}`]})}const G=Object.freeze(Object.defineProperty({__proto__:null,FoldAvatarComponent:s},Symbol.toStringTag,{value:"Module"}));export{s as F,o as a,G as b};
