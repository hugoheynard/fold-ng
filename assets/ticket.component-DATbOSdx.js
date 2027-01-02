import{u as o,A as c,ɵ as s,a1 as v,y as i,a2 as r,z as a,e as f,j as d,D as _,l as g,W as h,L as p}from"./index-IHNWoU2R.js";import{f as m}from"./contrast-eZwJRcbm.js";const u=[[["","slot","eyebrow"]],[["","slot","cover"]],[["img","foldTicketArt",""]],"*"],b=["[slot=eyebrow]","[slot=cover]","img[foldTicketArt]","*"],k="#12141c",x="#ffffff";class l{heading=o.required();headingLevel=o(2);color=o();orientation=o("vertical");artPlacement=o("below");ink=c(()=>{const t=this.color();return t===void 0?null:m(t,k,x)});static ɵfac=function(e){return new(e||l)};static ɵcmp=s({type:l,selectors:[["fold-ticket"]],hostVars:8,hostBindings:function(e,n){e&2&&(h("--_cover",n.color()??null)("--_ink",n.ink()),p("is-horizontal",n.orientation()==="horizontal")("art-behind",n.artPlacement()==="behind"))},inputs:{heading:[1,"heading"],headingLevel:[1,"headingLevel"],color:[1,"color"],orientation:[1,"orientation"],artPlacement:[1,"artPlacement"]},ngContentSelectors:b,decls:12,vars:2,consts:[[1,"ticket"],[1,"cover"],[1,"front"],[1,"eyebrow"],[1,"heading"],[1,"art"],[1,"stub"]],template:function(e,n){e&1&&(v(u),i(0,"div",0)(1,"div",1)(2,"div",2)(3,"div",3),r(4),a(),i(5,"h2",4),f(6),a(),r(7,1),a(),i(8,"div",5),r(9,2),a()(),i(10,"div",6),r(11,3),a()()),e&2&&(d(5),_("aria-level",n.headingLevel()===2?null:n.headingLevel()),d(),g(" ",n.heading()," "))},styles:[`@charset "UTF-8";




[_nghost-%COMP%] {
  --_notch: calc(var(--fold-ticket-notch, 26px) / 2);
  --_radius: var(--fold-ticket-radius, var(--fold-radius-lg));
  --_pad: var(--fold-ticket-padding, var(--fold-space-xl));
  --_fill: var(--_cover, var(--fold-color-brand));
  --_on-fill: var(--_ink, var(--fold-color-on-brand));
  --_hole: transparent calc(var(--_notch) - 0.5px), black var(--_notch);
  display: flex;
  min-width: 0;
}

.ticket[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-width: 0;
}


.cover[_ngcontent-%COMP%], 
.stub[_ngcontent-%COMP%] {
  mask-composite: intersect;
}

.cover[_ngcontent-%COMP%] {
  position: relative;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-height: var(--fold-ticket-cover-min-height, 0);
  overflow: clip;
  background: var(--_fill);
  color: var(--_on-fill);
  border-radius: var(--_radius) var(--_radius) 0 0;
  mask-image: radial-gradient(circle at 0 100%, var(--_hole)), radial-gradient(circle at 100% 100%, var(--_hole));
}




.art[_ngcontent-%COMP%] {
  position: relative;
  flex: 1 1 auto;
  min-height: var(--fold-ticket-art-min-height, 160px);
}

.art-behind[_nghost-%COMP%]   .art[_ngcontent-%COMP%] {
  position: absolute;
  inset: 0;
  min-height: 0;
}

.art[_ngcontent-%COMP%]:empty {
  display: none;
}



.front[_ngcontent-%COMP%] {
  position: relative;
  z-index: 1;
  flex: none;
  min-width: 0;
  padding: var(--_pad);
  container-type: inline-size;
}

.eyebrow[_ngcontent-%COMP%] {
  font-weight: var(--fold-weight-bold);
  margin-bottom: var(--fold-space-sm);
}

.eyebrow[_ngcontent-%COMP%]:empty {
  display: none;
}

.heading[_ngcontent-%COMP%] {
  margin: 0;
  font-family: var(--fold-font-display);
  font-size: var(--fold-ticket-heading-size, clamp(var(--fold-text-2xl), 25cqi, var(--fold-text-display-md)));
  font-weight: var(--fold-ticket-heading-weight, var(--fold-weight-extrabold));
  font-stretch: var(--fold-ticket-heading-stretch, normal);
  line-height: var(--fold-ticket-heading-leading, var(--fold-leading-none));
  white-space: pre-line;
  overflow-wrap: break-word;
}

.stub[_ngcontent-%COMP%] {
  position: relative;
  flex: 0 0 auto;
  display: flex;
  flex-direction: column;
  gap: var(--fold-space-md);
  min-width: 0;
  padding: var(--_pad);
  background: var(--fold-color-surface-card);
  color: var(--fold-color-text);
  border-radius: 0 0 var(--_radius) var(--_radius);
  mask-image: radial-gradient(circle at 0 0, var(--_hole)), radial-gradient(circle at 100% 0, var(--_hole));
}


.stub[_ngcontent-%COMP%]::before {
  content: "";
  position: absolute;
  inset: 0 0 auto;
  border-top: 3px dashed var(--fold-color-text);
}




.is-horizontal[_nghost-%COMP%] {
  width: 100%;
  container: fold-ticket/inline-size;
}

@container fold-ticket (min-width: 420px) {
  .ticket[_ngcontent-%COMP%] {
    flex-direction: row;
  }
  .cover[_ngcontent-%COMP%] {
    flex: 1 1 50%;
    border-radius: var(--_radius) 0 0 var(--_radius);
    mask-image: radial-gradient(circle at 100% 0, var(--_hole)), radial-gradient(circle at 100% 100%, var(--_hole));
  }
  .stub[_ngcontent-%COMP%] {
    flex: 1 1 50%;
    border-radius: 0 var(--_radius) var(--_radius) 0;
    mask-image: radial-gradient(circle at 0 0, var(--_hole)), radial-gradient(circle at 0 100%, var(--_hole));
  }
  .stub[_ngcontent-%COMP%]::before {
    inset: 0 auto 0 0;
    border-top: 0;
    border-left: 3px dashed var(--fold-color-text);
  }
}

@media (forced-colors: active) {
  .cover[_ngcontent-%COMP%], 
   .stub[_ngcontent-%COMP%] {
    border: 1px solid CanvasText;
  }
}

@media print {
  .cover[_ngcontent-%COMP%], 
   .stub[_ngcontent-%COMP%] {
    print-color-adjust: exact;
  }
}`]})}export{l as FoldTicketComponent};
