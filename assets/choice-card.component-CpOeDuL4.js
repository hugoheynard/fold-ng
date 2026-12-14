import{aj as h,X as l,Y as u,u as t,a0 as g,A as a,ɵ as b,a1 as m,aN as C,y as c,a2 as v,e as p,z as s,w as x,j as r,l as O,x as y,B as k,D as P,L as M,q as w,k as F}from"./index-BAP8I_yW.js";const j=new h("FOLD_CHOICE_GROUP"),E=[[["","slot","title"]]],D=["[slot=title]"];function H(d,e){if(d&1&&(c(0,"span",3),p(1),s()),d&2){const o=w();r(),F(o.description())}}class i{group=l(j);host=l(u);value=t.required();title=t();description=t();disabled=t(!1,{transform:g});checked=a(()=>this.group.isSelected(this.value()));inactive=a(()=>this.disabled()||this.group.isDisabled());tabIndex=a(()=>!this.group.isDisabled()&&this.group.rovingValue()===this.value()?0:-1);focus(){this.host.nativeElement.focus()}pick(){this.group.select(this)}onSpace(e){e.preventDefault(),this.pick()}static ɵfac=function(o){return new(o||i)};static ɵcmp=b({type:i,selectors:[["fold-choice-card"]],hostAttrs:["role","radio"],hostVars:7,hostBindings:function(o,n){o&1&&k("click",function(){return n.pick()})("keydown.space",function(f){return n.onSpace(f)}),o&2&&(P("aria-checked",n.checked())("aria-disabled",n.inactive()||null)("tabindex",n.tabIndex()),M("is-checked",n.checked())("is-disabled",n.inactive()))},inputs:{value:[1,"value"],title:[1,"title"],description:[1,"description"],disabled:[1,"disabled"]},ngContentSelectors:D,decls:6,vars:2,consts:[["aria-hidden","true",1,"dot"],[1,"body"],[1,"title"],[1,"description"]],template:function(o,n){o&1&&(m(E),C(0,"span",0),c(1,"span",1)(2,"span",2),v(3),p(4),s(),x(5,H,2,1,"span",3),s()),o&2&&(r(4),O(" ",n.title()," "),r(),y(n.description()?5:-1))},styles:[`@charset "UTF-8";
[_nghost-%COMP%] {
  display: flex;
  align-items: flex-start;
  gap: var(--fold-space-sm);
  min-height: 48px;
  padding: var(--fold-space-md) var(--fold-space-lg);
  border: 1px solid var(--fold-color-border-field);
  border-radius: var(--fold-radius-md);
  background: var(--fold-color-surface-card);
  cursor: pointer;
  box-sizing: border-box;
}

[_nghost-%COMP%]:hover:not(.is-disabled) {
  border-color: var(--fold-color-text-faded);
}

[_nghost-%COMP%]:focus-visible {
  outline: 2px solid var(--fold-color-primary);
  outline-offset: 1px;
}

.is-checked[_nghost-%COMP%] {
  border-color: var(--fold-color-primary);
  box-shadow: inset 0 0 0 1px var(--fold-color-primary);
}

.is-disabled[_nghost-%COMP%] {
  cursor: not-allowed;
}
.is-disabled[_nghost-%COMP%]   .body[_ngcontent-%COMP%] {
  opacity: 0.5;
}


.dot[_ngcontent-%COMP%] {
  flex: none;
  width: 16px;
  height: 16px;
  margin-top: 2px;
  border: 1.5px solid var(--fold-color-text-faded);
  border-radius: 50%;
  box-sizing: border-box;
  background: var(--fold-color-surface-card);
}

.is-checked[_nghost-%COMP%]   .dot[_ngcontent-%COMP%] {
  border: 5px solid var(--fold-color-primary);
}

.body[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.title[_ngcontent-%COMP%] {
  font-size: var(--fold-text-base);
  font-weight: var(--fold-weight-semibold);
  line-height: var(--fold-leading-snug);
  color: var(--fold-color-text);
}

.description[_ngcontent-%COMP%] {
  font-size: var(--fold-text-sm);
  font-weight: var(--fold-weight-regular);
  color: var(--fold-color-text-secondary);
}`]})}const S=Object.freeze(Object.defineProperty({__proto__:null,FoldChoiceCardComponent:i},Symbol.toStringTag,{value:"Module"}));export{i as F,j as a,S as c};
