import{af as b,u as l,aE as f,a0 as p,aP as g,s as v,A as i,aA as C,aB as y,ɵ as w,a1 as x,w as D,y as u,am as A,a2 as P,z as m,x as B,j as h,D as E,aG as O,br as d,W as k,L as S,as as F,a9 as T,e as I,q as L,an as G,k as M}from"./index-DTMrR2Gt.js";import{N as R}from"./forms-CMWKY-N3.js";import{F as c,a as V}from"./choice-card.component-QskHTBcK.js";const j=["*"];function z(r,e){if(r&1&&(u(0,"span",0),I(1),m()),r&2){const t=L();G("id",t.labelId),h(),M(t.label())}}let Q=0;class o{value=b(null);label=l();labelledBy=l();columns=l(2,{transform:f});disabled=l(!1,{transform:p});cards=g(c);labelId=`fold-choice-group-label-${Q++}`;formDisabled=v(!1);onChange=()=>{};onTouched=()=>{};isDisabled=i(()=>this.disabled()||this.formDisabled());ariaLabelledBy=i(()=>this.labelledBy()??(this.label()?this.labelId:null));enabledCards=i(()=>this.cards().filter(e=>!e.disabled()));rovingValue=i(()=>{const e=this.enabledCards();return(e.find(a=>a.value()===this.value())??e[0])?.value()??null});constructor(){C(()=>{const e=this.cards().some(a=>a.value()===this.value()),t=this.enabledCards()[0]?.value();!e&&t!==void 0&&y(()=>this.commit(t))})}isSelected(e){return this.value()===e}select(e){this.isDisabled()||e.disabled()||(this.commit(e.value()),this.onTouched())}onKeydown(e){const t=this.enabledCards();if(this.isDisabled()||t.length===0)return;const a=Math.max(t.findIndex(_=>_.value()===this.value()),0),n=U[e.key];if(n===void 0)return;e.preventDefault();const s=t[(a+n+t.length)%t.length];s&&(this.select(s),s.focus())}writeValue(e){this.value.set(e)}registerOnChange(e){this.onChange=e}registerOnTouched(e){this.onTouched=e}setDisabledState(e){this.formDisabled.set(e)}commit(e){this.value()!==e&&(this.value.set(e),this.onChange(e))}static ɵfac=function(t){return new(t||o)};static ɵcmp=w({type:o,selectors:[["fold-choice-group"]],contentQueries:function(t,a,n){t&1&&F(n,a.cards,c,4),t&2&&T()},hostVars:4,hostBindings:function(t,a){t&2&&(k("--fold-choice-columns",a.columns()),S("is-disabled",a.isDisabled()))},inputs:{value:[1,"value"],label:[1,"label"],labelledBy:[1,"labelledBy"],columns:[1,"columns"],disabled:[1,"disabled"]},outputs:{value:"valueChange"},features:[O([{provide:V,useExisting:d(()=>o)},{provide:R,useExisting:d(()=>o),multi:!0}])],ngContentSelectors:j,decls:3,vars:3,consts:[[1,"label",3,"id"],["role","radiogroup",1,"grid",3,"keydown"]],template:function(t,a){t&1&&(x(),D(0,z,2,2,"span",0),u(1,"div",1),A("keydown",function(s){return a.onKeydown(s)}),P(2),m()),t&2&&(B(a.label()&&!a.labelledBy()?0:-1),h(),E("aria-labelledby",a.ariaLabelledBy())("aria-disabled",a.isDisabled()||null))},styles:[`[_nghost-%COMP%] {
  display: block;
  container-type: inline-size;
}

.label[_ngcontent-%COMP%] {
  display: block;
  margin-bottom: var(--fold-space-sm);
  font-size: var(--fold-text-base);
  font-weight: var(--fold-weight-semibold);
  color: var(--fold-color-text);
}

.grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(var(--fold-choice-columns, 2), minmax(0, 1fr));
  gap: var(--fold-space-sm);
}

@container (max-width: 620px) {
  .grid[_ngcontent-%COMP%] {
    grid-template-columns: minmax(0, 1fr);
  }
}`]})}const U={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1};export{o as FoldChoiceGroupComponent};
