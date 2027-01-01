import{u as f,X as P,aO as K,V as j,aj as Z,a0 as y,aE as nn,af as U,ao as W,s as tn,aF as on,A as m,aA as Q,aP as X,ap as V,ag as en,ɵ as ln,aQ as an,aq as dn,F as rn,ah as cn,a1 as sn,d as c,a2 as _n,f as r,w as s,L as C,j as d,D as w,x as _,as as fn,a9 as pn,i as F,q as i,o as $,g as R,m as g,e as b,k as D,l as S,E as M,B as O,W as gn,N as x,O as h,at as v,aI as T}from"./index-E3rd2O8t.js";import{f as mn}from"./fold-at-V4BhILfL.js";import{FoldCheckboxComponent as un}from"./checkbox.component-CvsIPlli.js";class L{foldCell=f.required();template=P(K);static ɵfac=function(n){return new(n||L)};static ɵdir=j({type:L,selectors:[["ng-template","foldCell",""]],inputs:{foldCell:[1,"foldCell"]}})}class A{template=P(K);static ɵfac=function(n){return new(n||A)};static ɵdir=j({type:A,selectors:[["ng-template","foldRowCard",""]]})}class E{template=P(K);static ɵfac=function(n){return new(n||E)};static ɵdir=j({type:E,selectors:[["ng-template","foldRowDetail",""]]})}class z{foldFootCell=f.required();template=P(K);static ɵfac=function(n){return new(n||z)};static ɵdir=j({type:z,selectors:[["ng-template","foldFootCell",""]],inputs:{foldFootCell:[1,"foldFootCell"]}})}class N{template=P(K);static ɵfac=function(n){return new(n||N)};static ɵdir=j({type:N,selectors:[["ng-template","foldRowNote",""]]})}function B(e){return e instanceof HTMLElement&&e.hasAttribute("tabindex")}function G(e,o){if(!(e instanceof Element))return;let n=e[o];for(;n!==null&&!B(n);)n=n[o];B(n)&&n.focus()}function J(e,o){if(!(e instanceof Element))return;let n=e.parentElement?.[o]??null;const t=o==="firstElementChild"?"nextElementSibling":"previousElementSibling";for(;n!==null&&!B(n);)n=n[t];B(n)&&n.focus()}const Cn={selectAll:"Select all rows",selectRow:"Select row",sortBy:e=>`Sort by ${e}`,loading:"Loading…",expandRow:"Show details",collapseRow:"Hide details"},bn=new Z("FOLD_DATA_TABLE_LABELS",{factory:()=>Cn}),xn=[[["","foldToolbar",""]]],hn=["[foldToolbar]"],k=(e,o)=>({$implicit:e,index:o}),I=(e,o)=>o.key;function Y(e,o){return this.keyOf(o,e)}function wn(e,o){e&1&&(c(0,"caption",6),b(1),r()),e&2&&(d(),S(" ",o," "))}function vn(e,o){if(e&1){const n=M();c(0,"th",7)(1,"fold-checkbox",10),O("checkedChange",function(){x(n);const l=i(2);return h(l.toggleAll())}),r()()}if(e&2){const n=i(2);d(),g("ariaLabel",n.l().selectAll)("checked",n.allSelected())("indeterminate",n.someSelected())}}function On(e,o){if(e&1){const n=M();c(0,"button",14),O("click",function(){x(n);const l=i().$implicit,a=i(2);return h(a.sortChange.emit(l.key))}),c(1,"span"),b(2),r(),R(3,"fold-icon",15),r()}if(e&2){const n=i().$implicit,t=i(2);C("is-numeric",n.numeric)("right",n.align==="right")("center",n.align==="center"),w("aria-label",t.l().sortBy(n.label)),d(2),D(n.label),d(),C("on",t.isSorted(n.key)),g("name",t.sortIcon(n.key))("size",14)}}function Tn(e,o){if(e&1&&(c(0,"span",16),b(1),r()),e&2){const n=i().$implicit;C("is-numeric",n.numeric)("right",n.align==="right")("center",n.align==="center"),d(),D(n.label)}}function kn(e,o){if(e&1&&(c(0,"th",11),s(1,On,4,12,"button",12)(2,Tn,2,7,"span",13),r()),e&2){const n=o.$implicit,t=i(2);gn("width",n.width||null),C("is-primary-h",n.key===t.primaryKey()),w("aria-sort",n.sortable?t.ariaSort(n.key):null),d(),_(n.sortable?1:2)}}function Mn(e,o){if(e&1&&(c(0,"th",9)(1,"span",17),b(2),r()()),e&2){const n=i(2);d(2),D(n.l().expandRow)}}function yn(e,o){if(e&1){const n=M();c(0,"td",19)(1,"fold-checkbox",23),O("click",function(l){return l.stopPropagation()})("checkedChange",function(){x(n);const l=i(),a=l.$implicit,p=l.$index,u=i(2);return h(u.toggleRow(a,p))}),r()()}if(e&2){const n=i(),t=n.$implicit,l=n.$index,a=i(2);d(),g("ariaLabel",a.labelFor(t))("checked",a.isRowSelected(t,l))}}function Pn(e,o){if(e&1&&v(0,27),e&2){const n=i(3),t=n.$implicit,l=n.$index;g("ngTemplateOutlet",o)("ngTemplateOutletContext",T(2,k,t,l))}}function Fn(e,o){if(e&1&&b(0),e&2){const n=i(2).$implicit,t=i().$implicit,l=i(2);S(" ",l.cellText(n,t)," ")}}function $n(e,o){if(e&1&&(c(0,"th",26),s(1,Pn,1,5,"ng-container",27)(2,Fn,1,1),r()),e&2){let n;const t=i(),l=t.$implicit,a=t.$index,p=t.$count,u=i(3);C("folddt-cell--ruled",u.columnRules()&&a!==p-1)("is-numeric",l.numeric)("right",l.align==="right")("center",l.align==="center")("truncate",l.truncate),g("ngClass",l.cellClass||""),w("data-label",l.label),d(),_((n=u.cellTemplate(l.key))?1:2,n)}}function Dn(e,o){if(e&1&&v(0,27),e&2){const n=i(3),t=n.$implicit,l=n.$index;g("ngTemplateOutlet",o)("ngTemplateOutletContext",T(2,k,t,l))}}function Rn(e,o){if(e&1&&b(0),e&2){const n=i(2).$implicit,t=i().$implicit,l=i(2);S(" ",l.cellText(n,t)," ")}}function Sn(e,o){if(e&1&&(c(0,"td",28),s(1,Dn,1,5,"ng-container",27)(2,Rn,1,1),r()),e&2){let n;const t=i(),l=t.$implicit,a=t.$index,p=t.$count,u=i(3);C("folddt-cell--ruled",u.columnRules()&&a!==p-1)("is-numeric",l.numeric)("right",l.align==="right")("center",l.align==="center")("truncate",l.truncate),g("ngClass",l.cellClass||""),w("data-label",l.label),d(),_((n=u.cellTemplate(l.key))?1:2,n)}}function Ln(e,o){if(e&1&&s(0,$n,3,13,"th",24)(1,Sn,3,13,"td",25),e&2){const n=o.$implicit,t=i(3);_(n.key===t.primaryKey()?0:1)}}function An(e,o){if(e&1){const n=M();c(0,"td",20)(1,"button",29),O("click",function(l){x(n);const a=i(),p=a.$implicit,u=a.$index,H=i(2);return l.stopPropagation(),h(H.toggleExpand(p,u))}),R(2,"fold-icon",30),r()()}if(e&2){const n=i(),t=n.$implicit,l=n.$index,a=i(2);d(),w("aria-expanded",a.isRowExpanded(t,l))("aria-controls",a.detailId(t,l))("aria-label",a.isRowExpanded(t,l)?a.l().collapseRow:a.l().expandRow),d(),g("name",a.isRowExpanded(t,l)?"chevron-up":"chevron-down")("size",16)}}function En(e,o){if(e&1&&(c(0,"tr",21)(1,"td",31),v(2,27),r()()),e&2){const n=i(),t=n.$implicit,l=n.$index,a=i(2);d(),w("colspan",a.colCount()),d(),g("ngTemplateOutlet",a.rowNoteTemplate())("ngTemplateOutletContext",T(3,k,t,l))}}function zn(e,o){if(e&1&&(c(0,"tr",22)(1,"td",32),v(2,27),r()()),e&2){const n=i(),t=n.$implicit,l=n.$index,a=i(2);d(),g("id",a.detailId(t,l)),w("colspan",a.colCount()),d(),g("ngTemplateOutlet",a.rowDetailTemplate())("ngTemplateOutletContext",T(4,k,t,l))}}function Nn(e,o){if(e&1){const n=M();c(0,"tr",18),O("click",function(){const l=x(n).$implicit,a=i(2);return h(a.onRowActivate(l))})("focus",function(){const l=x(n),a=l.$implicit,p=l.$index,u=i(2);return h(u.onRowFocus(a,p))})("keydown",function(l){const a=x(n).$implicit,p=i(2);return h(p.onRowKeydown(l,a))}),s(1,yn,2,2,"td",19),F(2,Ln,2,1,null,null,I),s(4,An,3,5,"td",20),r(),s(5,En,3,6,"tr",21),s(6,zn,3,7,"tr",22)}if(e&2){const n=o.$implicit,t=o.$index,l=i(2),a=l.toneOf(n);C("tone-warning",a==="warning")("tone-alert",a==="alert")("tone-success",a==="success")("clickable",l.clickable())("is-selected",l.selectable()&&l.isRowSelected(n,t)),w("tabindex",l.rowTabIndex(n,t))("aria-selected",l.selectable()?l.isRowSelected(n,t):null),d(),_(l.selectable()?1:-1),d(),$(l.columns()),d(2),_(l.expandable()?4:-1),d(),_(l.hasNote(n,t)?5:-1),d(),_(l.expandable()&&l.isRowExpanded(n,t)?6:-1)}}function Kn(e,o){e&1&&R(0,"td",33)}function jn(e,o){e&1&&v(0,35),e&2&&g("ngTemplateOutlet",o)}function In(e,o){if(e&1&&(c(0,"td",33),s(1,jn,1,1,"ng-container",35),r()),e&2){let n;const t=o.$implicit,l=i(3);C("is-numeric",t.numeric)("right",t.align==="right")("center",t.align==="center"),d(),_((n=l.footMap().get(t.key))?1:-1,n)}}function Bn(e,o){e&1&&R(0,"td",33)}function qn(e,o){if(e&1&&(c(0,"tfoot")(1,"tr"),s(2,Kn,1,0,"td",33),F(3,In,2,7,"td",34,I),s(5,Bn,1,0,"td",33),r()()),e&2){const n=i(2);d(2),_(n.selectable()?2:-1),d(),$(n.columns()),d(2),_(n.expandable()?5:-1)}}function Hn(e,o){if(e&1&&(c(0,"div",2)(1,"table",5),s(2,wn,2,1,"caption",6),c(3,"thead")(4,"tr"),s(5,vn,2,3,"th",7),F(6,kn,3,6,"th",8,I),s(8,Mn,3,1,"th",9),r()(),c(9,"tbody"),F(10,Nn,7,16,null,null,Y,!0),r(),s(12,qn,6,2,"tfoot"),r()()),e&2){let n;const t=i();d(),w("aria-colcount",t.colCount()),d(),_((n=t.caption())?2:-1,n),d(3),_(t.selectable()?5:-1),d(),$(t.columns()),d(2),_(t.expandable()?8:-1),d(2),$(t.rows()),d(2),_(t.footColumns().length>0?12:-1)}}function Qn(e,o){if(e&1){const n=M();c(0,"fold-checkbox",43),O("click",function(l){return l.stopPropagation()})("checkedChange",function(){x(n);const l=i(),a=l.$implicit,p=l.$index,u=i(2);return h(u.toggleRow(a,p))}),r()}if(e&2){const n=i(),t=n.$implicit,l=n.$index,a=i(2);g("ariaLabel",a.labelFor(t))("checked",a.isRowSelected(t,l))}}function Vn(e,o){if(e&1&&v(0,27),e&2){const n=i(),t=n.$implicit,l=n.$index;g("ngTemplateOutlet",o)("ngTemplateOutletContext",T(2,k,t,l))}}function Un(e,o){if(e&1&&v(0,27),e&2){const n=i(3),t=n.$implicit,l=n.$index;g("ngTemplateOutlet",o)("ngTemplateOutletContext",T(2,k,t,l))}}function Wn(e,o){if(e&1&&b(0),e&2){const n=i(),t=i(2).$implicit,l=i(2);S(" ",l.cellText(n,t)," ")}}function Xn(e,o){if(e&1&&(c(0,"p",44),s(1,Un,1,5,"ng-container",27)(2,Wn,1,1),r()),e&2){let n;const t=i(4);d(),_((n=t.cellTemplate(o.key))?1:2,n)}}function Gn(e,o){if(e&1&&v(0,27),e&2){const n=i(3),t=n.$implicit,l=n.$index;g("ngTemplateOutlet",o)("ngTemplateOutletContext",T(2,k,t,l))}}function Jn(e,o){if(e&1&&b(0),e&2){const n=i(),t=i(2).$implicit,l=i(2);S(" ",l.cellText(n,t)," ")}}function Yn(e,o){if(e&1&&(c(0,"p",45),s(1,Gn,1,5,"ng-container",27)(2,Jn,1,1),r()),e&2){let n;const t=i(4);d(),_((n=t.cellTemplate(o.key))?1:2,n)}}function Zn(e,o){if(e&1&&v(0,27),e&2){const n=i(3),t=n.$implicit,l=n.$index;g("ngTemplateOutlet",o)("ngTemplateOutletContext",T(2,k,t,l))}}function nt(e,o){if(e&1&&b(0),e&2){const n=i().$implicit,t=i(2).$implicit,l=i(2);S(" ",l.cellText(n,t)," ")}}function tt(e,o){if(e&1&&(c(0,"div",47)(1,"dt"),b(2),r(),c(3,"dd"),s(4,Zn,1,5,"ng-container",27)(5,nt,1,1),r()()),e&2){let n;const t=o.$implicit,l=i(4);d(2),D(t.label),d(),C("is-numeric",t.numeric)("right",t.align==="right"),d(),_((n=l.cellTemplate(t.key))?4:5,n)}}function ot(e,o){if(e&1&&(s(0,Xn,3,1,"p",44),s(1,Yn,3,1,"p",45),c(2,"dl",46),F(3,tt,6,6,"div",47,I),r()),e&2){let n,t;const l=i(3);_((n=l.overlineColumn())?0:-1,n),d(),_((t=l.identityColumn())?1:-1,t),d(2),$(l.gridColumns())}}function et(e,o){if(e&1&&(c(0,"div",48),O("click",function(t){return t.stopPropagation()}),v(1,27),r()),e&2){const n=i(),t=n.$implicit,l=n.$index,a=i(2);d(),g("ngTemplateOutlet",a.rowNoteTemplate())("ngTemplateOutletContext",T(2,k,t,l))}}function lt(e,o){if(e&1&&(c(0,"div",50),O("click",function(t){return t.stopPropagation()}),v(1,27),r()),e&2){const n=i(2),t=n.$implicit,l=n.$index,a=i(2);g("id",a.detailId(t,l)),d(),g("ngTemplateOutlet",a.rowDetailTemplate())("ngTemplateOutletContext",T(3,k,t,l))}}function at(e,o){if(e&1){const n=M();c(0,"button",49),O("click",function(l){x(n);const a=i(),p=a.$implicit,u=a.$index,H=i(2);return l.stopPropagation(),h(H.toggleExpand(p,u))}),R(1,"fold-icon",30),r(),s(2,lt,2,6,"div",32)}if(e&2){const n=i(),t=n.$implicit,l=n.$index,a=i(2);w("aria-expanded",a.isRowExpanded(t,l))("aria-controls",a.detailId(t,l))("aria-label",a.isRowExpanded(t,l)?a.l().collapseRow:a.l().expandRow),d(),g("name",a.isRowExpanded(t,l)?"chevron-up":"chevron-down")("size",16),d(),_(a.isRowExpanded(t,l)?2:-1)}}function it(e,o){if(e&1){const n=M();c(0,"li",39),O("click",function(){const l=x(n).$implicit,a=i(2);return h(a.onRowActivate(l))})("focus",function(){const l=x(n),a=l.$implicit,p=l.$index,u=i(2);return h(u.onRowFocus(a,p))})("keydown",function(l){const a=x(n).$implicit,p=i(2);return h(p.onRowKeydown(l,a))}),s(1,Qn,1,2,"fold-checkbox",40),c(2,"div",41),s(3,Vn,1,5,"ng-container",27)(4,ot,5,2),s(5,et,2,5,"div",42),s(6,at,3,6),r()()}if(e&2){let n;const t=o.$implicit,l=o.$index,a=i(2),p=a.toneOf(t);C("is-bare",a.rowCardChrome()==="none"&&a.rowCardTemplate())("tone-warning",p==="warning")("tone-alert",p==="alert")("tone-success",p==="success")("clickable",a.clickable())("is-selected",a.selectable()&&a.isRowSelected(t,l)),w("tabindex",a.rowTabIndex(t,l))("aria-selected",a.selectable()?a.isRowSelected(t,l):null),d(),_(a.selectable()&&!(a.rowCardChrome()==="none"&&a.rowCardTemplate())?1:-1),d(2),_((n=a.rowCardTemplate())?3:4,n),d(2),_(a.hasNote(t,l)?5:-1),d(),_(a.expandable()?6:-1)}}function dt(e,o){if(e&1&&(c(0,"div",47)(1,"dt"),b(2),r(),c(3,"dd"),v(4,35),r()()),e&2){const n=o.$implicit,t=i(3);d(2),D(n.label),d(),C("is-numeric",n.numeric),d(),g("ngTemplateOutlet",t.footMap().get(n.key))}}function rt(e,o){if(e&1&&(c(0,"dl",38),F(1,dt,5,4,"div",47,I),r()),e&2){const n=i(2);d(),$(n.footColumns())}}function ct(e,o){if(e&1&&(c(0,"ul",36),F(1,it,7,18,"li",37,Y,!0),r(),s(3,rt,3,0,"dl",38)),e&2){const n=i();d(),$(n.rows()),d(2),_(n.footColumns().length>0?3:-1)}}function st(e,o){if(e&1&&(c(0,"div",3),R(1,"fold-spinner",51),r()),e&2){const n=i();d(),g("label",n.l().loading)}}function _t(e,o){if(e&1&&(c(0,"div",53),b(1),r()),e&2){const n=i();d(),D(n.subtitle)}}function ft(e,o){if(e&1&&(c(0,"div",4)(1,"div",52),b(2),r(),s(3,_t,2,1,"div",53),r()),e&2){const n=o;d(2),D(n.title),d(),_(n.subtitle?3:-1)}}const pt=600;class q{columns=f.required();rows=f.required();rowKey=f();rowTone=f();rowNote=f();sort=f(null);empty=f();loading=f(!1,{transform:y});caption=f();clickable=f(!1,{transform:y});zebra=f(!1,{transform:y});hover=f(!0,{transform:y});columnRules=f(!1,{transform:y});narrowLayout=f("scroll");cardsAt=f(pt,{transform:nn});rowCardChrome=f("shell");mobileLayout=f("scroll");density=f("comfortable");stickyFirst=f(!1,{transform:y});selectable=f(!1,{transform:y});selected=U(new Set);selectionLabel=f();labels=f();expanded=U(new Set);expandMode=f("single");sortChange=W();rowClick=W();focusedKey=tn(null);width=on();isNarrow=mn(this.width,this.cardsAt);injectedLabels=P(bn);l=m(()=>({...this.injectedLabels,...this.labels()}));constructor(){Q(()=>{}),Q(()=>{}),Q(()=>{})}cells=X(L);cellMap=m(()=>{const o=new Map;for(const n of this.cells())o.set(n.foldCell(),n.template);return o});footCells=X(z);footMap=m(()=>new Map(this.footCells().map(o=>[o.foldFootCell(),o.template])));footColumns=m(()=>this.columns().filter(o=>this.footMap().has(o.key)));rowNoteTpl=V(N);rowNoteTemplate=m(()=>this.rowNoteTpl()?.template??null);rowDetail=V(E);rowDetailTemplate=m(()=>this.rowDetail()?.template??null);expandable=m(()=>this.rowDetailTemplate()!==null);uid=P(en).next("fold-data-table");detailId(o,n){return`${this.uid}-detail-${this.keyOf(o,n)}`}isRowExpanded(o,n){return this.expanded().has(this.keyOf(o,n))}toggleExpand(o,n){const t=this.keyOf(o,n),l=this.expanded();if(l.has(t)){const a=new Set(l);a.delete(t),this.expanded.set(a);return}this.expanded.set(this.expandMode()==="single"?new Set([t]):new Set(l).add(t))}rowCard=V(A);cardMode=m(()=>this.isNarrow()&&this.resolvedNarrowLayout()==="cards");resolvedNarrowLayout=m(()=>this.mobileLayout()==="scroll"?this.narrowLayout():"cards");identityColumn=m(()=>{const o=this.columns(),n=this.primaryKey();return o.find(t=>t.key===n)??o[0]??null});overlineColumn=m(()=>{const n=this.columns().filter(t=>t.key!==this.identityColumn()?.key)[0];return n?.truncate===!0?n:null});gridColumns=m(()=>{const o=new Set([this.identityColumn()?.key,this.overlineColumn()?.key].filter(n=>n!==void 0));return this.columns().filter(n=>!o.has(n.key))});rowCardTemplate=m(()=>this.rowCard()?.template??null);toolbarSurface=f("default");primaryKey=m(()=>this.columns()[0]?.key??"");colCount=m(()=>this.columns().length+(this.selectable()?1:0)+(this.expandable()?1:0));rowKeys=m(()=>this.rows().map((o,n)=>this.keyOf(o,n)));activeRowKey=m(()=>{const o=this.focusedKey(),n=this.rowKeys();return o!==null&&n.includes(o)?o:n[0]??null});cellTemplate(o){return this.cellMap().get(o)??null}cellText(o,n){const t=o.value;return t===void 0?"":String(t(n))}keyOf(o,n){return this.rowKey()?.(o,n)??n}toneOf(o){return this.rowTone()?.(o)??null}hasNote(o,n){return this.rowNoteTemplate()!==null&&(this.rowNote()?.(o,n)??!1)}isSorted(o){return this.sort()?.key===o}sortIcon(o){const n=this.sort();return n?.key!==o?"expand-all":n.dir==="asc"?"chevron-up":"chevron-down"}ariaSort(o){const n=this.sort();return n?.key!==o?"none":n.dir==="asc"?"ascending":"descending"}onRowActivate(o){this.clickable()&&this.rowClick.emit(o)}isRowSelected(o,n){return this.selected().has(this.keyOf(o,n))}allSelected=m(()=>this.rows().length>0&&this.rows().every((o,n)=>this.selected().has(this.keyOf(o,n))));someSelected=m(()=>!this.allSelected()&&this.rows().some((o,n)=>this.selected().has(this.keyOf(o,n))));toggleRow(o,n){const t=new Set(this.selected()),l=this.keyOf(o,n);t.has(l)?t.delete(l):t.add(l),this.selected.set(t)}toggleAll(){const o=new Set(this.selected()),n=!this.allSelected();this.rows().forEach((t,l)=>{const a=this.keyOf(t,l);n?o.add(a):o.delete(a)}),this.selected.set(o)}labelFor(o){return this.selectionLabel()?.(o)??this.l().selectRow}rowTabIndex(o,n){if(!this.clickable())return null;const t=this.activeRowKey();return t!==null&&this.keyOf(o,n)===t?0:-1}onRowFocus(o,n){this.focusedKey.set(this.keyOf(o,n))}onRowKeydown(o,n){if(o.target===o.currentTarget)switch(o.key){case"Enter":this.onRowActivate(n);break;case" ":this.onRowActivate(n),o.preventDefault();break;case"ArrowDown":G(o.currentTarget,"nextElementSibling"),o.preventDefault();break;case"ArrowUp":G(o.currentTarget,"previousElementSibling"),o.preventDefault();break;case"Home":J(o.currentTarget,"firstElementChild"),o.preventDefault();break;case"End":J(o.currentTarget,"lastElementChild"),o.preventDefault();break}}static ɵfac=function(n){return new(n||q)};static ɵcmp=ln({type:q,selectors:[["fold-data-table"]],contentQueries:function(n,t,l){n&1&&fn(l,t.cells,L,4)(l,t.footCells,z,4)(l,t.rowNoteTpl,N,5)(l,t.rowDetail,E,5)(l,t.rowCard,A,5),n&2&&pn(5)},inputs:{columns:[1,"columns"],rows:[1,"rows"],rowKey:[1,"rowKey"],rowTone:[1,"rowTone"],rowNote:[1,"rowNote"],sort:[1,"sort"],empty:[1,"empty"],loading:[1,"loading"],caption:[1,"caption"],clickable:[1,"clickable"],zebra:[1,"zebra"],hover:[1,"hover"],columnRules:[1,"columnRules"],narrowLayout:[1,"narrowLayout"],cardsAt:[1,"cardsAt"],rowCardChrome:[1,"rowCardChrome"],mobileLayout:[1,"mobileLayout"],density:[1,"density"],stickyFirst:[1,"stickyFirst"],selectable:[1,"selectable"],selected:[1,"selected"],selectionLabel:[1,"selectionLabel"],labels:[1,"labels"],expanded:[1,"expanded"],expandMode:[1,"expandMode"],toolbarSurface:[1,"toolbarSurface"]},outputs:{selected:"selectedChange",expanded:"expandedChange",sortChange:"sortChange",rowClick:"rowClick"},ngContentSelectors:hn,decls:7,vars:25,consts:[[1,"folddt-wrap"],[1,"folddt-toolbar"],[1,"folddt-scroll"],[1,"folddt-loading"],[1,"folddt-empty"],[1,"folddt"],[1,"folddt-caption"],["scope","col",1,"folddt-select-h"],["scope","col",3,"is-primary-h","width"],["scope","col",1,"folddt-expand-h"],["size","sm",3,"checkedChange","ariaLabel","checked","indeterminate"],["scope","col"],["type","button",1,"folddt-th-sort",3,"is-numeric","right","center"],[1,"folddt-th-plain",3,"is-numeric","right","center"],["type","button",1,"folddt-th-sort",3,"click"],[1,"folddt-arrow",3,"name","size"],[1,"folddt-th-plain"],[1,"folddt-sr"],[1,"folddt-row",3,"click","focus","keydown"],[1,"folddt-cell","folddt-cell--select"],[1,"folddt-cell","folddt-cell--expand"],[1,"folddt-note-row"],[1,"folddt-detail-row"],["size","sm",3,"click","checkedChange","ariaLabel","checked"],["scope","row",1,"folddt-cell","is-primary",3,"folddt-cell--ruled","is-numeric","right","center","truncate","ngClass"],[1,"folddt-cell",3,"folddt-cell--ruled","is-numeric","right","center","truncate","ngClass"],["scope","row",1,"folddt-cell","is-primary",3,"ngClass"],[3,"ngTemplateOutlet","ngTemplateOutletContext"],[1,"folddt-cell",3,"ngClass"],["type","button",1,"folddt-expand",3,"click"],[3,"name","size"],[1,"folddt-note"],[1,"folddt-detail",3,"id"],[1,"folddt-foot"],[1,"folddt-foot",3,"is-numeric","right","center"],[3,"ngTemplateOutlet"],["role","list",1,"folddt-cardlist"],[1,"folddt-card",3,"is-bare","tone-warning","tone-alert","tone-success","clickable","is-selected"],[1,"folddt-cardfoot"],[1,"folddt-card",3,"click","focus","keydown"],["size","sm",1,"folddt-card-select",3,"ariaLabel","checked"],[1,"folddt-card-body"],[1,"folddt-note","folddt-note--card"],["size","sm",1,"folddt-card-select",3,"click","checkedChange","ariaLabel","checked"],[1,"folddt-card-overline"],[1,"folddt-card-identity"],[1,"folddt-card-grid"],[1,"folddt-card-pair"],[1,"folddt-note","folddt-note--card",3,"click"],["type","button",1,"folddt-expand","folddt-expand--card",3,"click"],[1,"folddt-detail",3,"click","id"],[3,"label"],[1,"folddt-empty-t"],[1,"folddt-empty-s"]],template:function(n,t){if(n&1&&(sn(xn),c(0,"div",0)(1,"div",1),_n(2),r(),s(3,Hn,13,5,"div",2)(4,ct,4,1),s(5,st,2,1,"div",3)(6,ft,4,2,"div",4),r()),n&2){let l;C("folddt--zebra",t.zebra())("folddt--hover",t.hover())("folddt--column-rules",t.columnRules())("folddt--narrow",t.isNarrow())("folddt--cards",t.cardMode())("folddt--compact",t.density()==="compact")("folddt--sticky-first",t.stickyFirst())("folddt--select",t.selectable()),d(),C("folddt-toolbar--sunken",t.toolbarSurface()==="sunken")("folddt-toolbar--raised",t.toolbarSurface()==="raised")("folddt-toolbar--accent",t.toolbarSurface()==="accent"),w("data-surface",t.toolbarSurface()==="accent"?"accent":null),d(2),_(t.cardMode()?4:3),d(2),_(t.loading()?5:(l=t.rows().length===0&&t.empty())?6:-1,l)}},dependencies:[an,dn,rn,cn,un],styles:[`@charset "UTF-8";



[_nghost-%COMP%] {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.folddt-wrap[_ngcontent-%COMP%] {
  

  --folddt-sel-w: 0px;
  display: flex;
  flex-direction: column;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden; 
  border: 1px solid var(--fold-color-border-subtle);
  border-radius: var(--fold-radius-lg);
  background: var(--fold-color-surface-sunken);
  box-shadow: var(--fold-shadow-md);
}

.folddt--select[_ngcontent-%COMP%] {
  --folddt-sel-w: 44px;
}




.folddt-wrap.folddt--cards[_ngcontent-%COMP%] {
  overflow: visible;
  border: none;
  border-radius: 0;
  background: none;
  box-shadow: none;
}



.folddt-scroll[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
}





.folddt-toolbar[_ngcontent-%COMP%] {
  padding: var(--fold-space-md) var(--fold-space-lg);
  border-bottom: 1px solid var(--fold-color-border);
  color: var(--fold-color-text);
  
  background: color-mix(in srgb, var(--fold-color-surface-sunken) 50%, var(--fold-color-surface-card));
}


.folddt-toolbar[_ngcontent-%COMP%]:not(:has(*)) {
  display: none;
}




.folddt-toolbar--sunken[_ngcontent-%COMP%] {
  background: var(--fold-color-surface-sunken);
}

.folddt-toolbar--raised[_ngcontent-%COMP%] {
  background: var(--fold-color-surface-raised);
}

.folddt-toolbar--accent[_ngcontent-%COMP%] {
  background: var(--fold-color-primary);
  border-bottom-color: var(--fold-color-primary);
  color: var(--fold-color-on-primary);
}

.folddt[_ngcontent-%COMP%] {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  font-size: var(--fold-text-sm);
}


.folddt-caption[_ngcontent-%COMP%] {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}




.folddt[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {
  position: sticky;
  top: var(--fold-table-sticky-top, 0);
  z-index: 2;
  padding: 0;
  text-align: left;
  
  background: color-mix(in srgb, var(--fold-color-surface-sunken) 50%, var(--fold-color-surface-card));
  border-bottom: 1px solid var(--fold-color-border);
}

.folddt-th-sort[_ngcontent-%COMP%], 
.folddt-th-plain[_ngcontent-%COMP%] {
  display: inline-flex;
  align-items: center;
  padding: var(--fold-space-md) var(--fold-space-lg);
  color: var(--fold-color-text-muted);
  font-family: var(--fold-font-label);
  font-size: var(--fold-text-2xs);
  font-weight: var(--fold-weight-bold);
  text-transform: uppercase;
  letter-spacing: var(--fold-tracking-caps);
}

.folddt-th-sort[_ngcontent-%COMP%] {
  gap: var(--fold-space-sm);
  width: 100%;
  border: 0;
  background: transparent;
  cursor: pointer;
  transition: color var(--fold-motion-fast);
}

.folddt-th-sort[_ngcontent-%COMP%]:hover {
  color: var(--fold-color-text);
}



.folddt-th-sort.is-numeric[_ngcontent-%COMP%], 
.folddt-th-sort.right[_ngcontent-%COMP%] {
  justify-content: flex-end;
}

.folddt-th-plain.is-numeric[_ngcontent-%COMP%], 
.folddt-th-plain.right[_ngcontent-%COMP%] {
  justify-content: flex-end;
  width: 100%;
  
  box-sizing: border-box;
}

.folddt-arrow[_ngcontent-%COMP%] {
  display: inline-flex;
  color: var(--fold-color-text-faded);
  transition: color var(--fold-motion-fast);
}

.folddt-arrow.on[_ngcontent-%COMP%] {
  color: var(--fold-color-primary-text);
}









.folddt-row[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%] {
  background: var(--fold-data-table-row-bg, transparent);
}

.folddt-row[_ngcontent-%COMP%] {
  transition: background var(--fold-motion-fast);
}

.folddt-row.clickable[_ngcontent-%COMP%] {
  cursor: pointer;
}

.folddt-row[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%] {
  border-bottom: 1px solid var(--fold-color-border-subtle);
}

.folddt-row[_ngcontent-%COMP%]:last-child   .folddt-cell[_ngcontent-%COMP%] {
  border-bottom: 0;
}

.folddt-row[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--fold-color-primary);
  outline-offset: -2px;
}









.folddt--zebra[_ngcontent-%COMP%]   .folddt-row[_ngcontent-%COMP%]:nth-child(even of .folddt-row):not(.tone-warning):not(.tone-alert):not(.tone-success)   .folddt-cell[_ngcontent-%COMP%] {
  background: var(--fold-color-surface-subtle);
}





.folddt--zebra[_ngcontent-%COMP%]   .folddt-row[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%] {
  border-bottom-color: transparent;
}











.folddt--column-rules[_ngcontent-%COMP%]   .folddt-row[_ngcontent-%COMP%]   .folddt-cell--ruled[_ngcontent-%COMP%] {
  border-inline-end: 1px solid var(--fold-data-table-column-rule, color-mix(in srgb, var(--fold-color-border-subtle) 55%, transparent));
}


.folddt-foot[_ngcontent-%COMP%] {
  padding: var(--fold-space-md) var(--fold-space-lg);
  border-top: 1px solid var(--fold-color-border);
  background: var(--fold-color-surface-subtle);
  color: var(--fold-color-text);
  font-weight: var(--fold-weight-semibold);
  text-align: left;
  white-space: nowrap;
}

.folddt-foot.is-numeric[_ngcontent-%COMP%], 
.folddt-foot.right[_ngcontent-%COMP%] {
  text-align: right;
}

.folddt-foot.is-numeric[_ngcontent-%COMP%] {
  font-variant-numeric: tabular-nums;
}

.folddt-foot.center[_ngcontent-%COMP%] {
  text-align: center;
}

.folddt--compact[_ngcontent-%COMP%]   .folddt-foot[_ngcontent-%COMP%] {
  padding: var(--fold-space-sm) var(--fold-space-md);
}

.folddt-cardfoot[_ngcontent-%COMP%] {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--fold-space-md);
  margin: 0;
  padding: var(--fold-space-md) var(--fold-space-lg);
  font-weight: var(--fold-weight-semibold);
}

.folddt-cardfoot[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {
  color: var(--fold-color-text-muted);
  font-size: var(--fold-text-2xs);
  font-weight: var(--fold-weight-bold);
  text-transform: uppercase;
  letter-spacing: var(--fold-tracking-caps);
}

.folddt-cardfoot[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {
  margin: 0;
}

.folddt-cardfoot[_ngcontent-%COMP%]   dd.is-numeric[_ngcontent-%COMP%] {
  text-align: right;
  font-variant-numeric: tabular-nums;
}


.folddt--hover[_ngcontent-%COMP%]   .folddt-row[_ngcontent-%COMP%]:hover   .folddt-cell[_ngcontent-%COMP%] {
  background: var(--fold-data-table-row-hover-bg, var(--fold-color-surface-raised));
}

.folddt--hover[_ngcontent-%COMP%]   .folddt-row.tone-warning[_ngcontent-%COMP%]:hover   .folddt-cell[_ngcontent-%COMP%] {
  background: color-mix(in srgb, var(--fold-color-warning) 16%, transparent);
}

.folddt--hover[_ngcontent-%COMP%]   .folddt-row.tone-alert[_ngcontent-%COMP%]:hover   .folddt-cell[_ngcontent-%COMP%] {
  background: color-mix(in srgb, var(--fold-color-alert) 17%, transparent);
}



.folddt-cell[_ngcontent-%COMP%] {
  padding: var(--fold-space-md) var(--fold-space-lg);
  color: var(--fold-color-text);
  font-weight: inherit;
  text-align: left;
  white-space: nowrap;
  vertical-align: middle;
}





.folddt-cell.is-numeric[_ngcontent-%COMP%] {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.folddt-cell.right[_ngcontent-%COMP%] {
  text-align: right;
}

.folddt-cell.center[_ngcontent-%COMP%] {
  text-align: center;
}


.folddt-cell.truncate[_ngcontent-%COMP%] {
  max-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}



.folddt-row.tone-warning[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%]:first-child {
  box-shadow: inset 3px 0 0 var(--fold-color-warning);
}

.folddt-row.tone-warning[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%] {
  background: color-mix(in srgb, var(--fold-color-warning) 10%, transparent);
}

.folddt-row.tone-alert[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%]:first-child {
  box-shadow: inset 3px 0 0 var(--fold-color-alert);
}

.folddt-row.tone-alert[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%] {
  background: color-mix(in srgb, var(--fold-color-alert) 11%, transparent);
}

.folddt-row.tone-success[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%]:first-child {
  box-shadow: inset 3px 0 0 var(--fold-color-success);
}

.folddt-row.tone-success[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%] {
  background: color-mix(in srgb, var(--fold-color-success) 9%, transparent);
}

.folddt-loading[_ngcontent-%COMP%] {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--fold-space-5xl) var(--fold-space-2xl);
}

.folddt-empty[_ngcontent-%COMP%] {
  padding: var(--fold-space-5xl) var(--fold-space-2xl);
  text-align: center;
}

.folddt-empty-t[_ngcontent-%COMP%] {
  font-size: var(--fold-text-base);
  font-weight: var(--fold-weight-semibold);
  color: var(--fold-color-text);
}

.folddt-empty-s[_ngcontent-%COMP%] {
  font-size: var(--fold-text-sm);
  color: var(--fold-color-text-muted);
  margin-top: var(--fold-space-xs);
}












.folddt-cardlist[_ngcontent-%COMP%] {
  display: flex;
  flex-direction: column;
  margin: 0;
  padding: 0;
  list-style: none;
}






.folddt-card[_ngcontent-%COMP%] {
  display: flex;
  gap: var(--fold-space-md);
  align-items: flex-start;
  padding: var(--fold-space-md) var(--fold-space-lg);
  background: var(--fold-color-surface-card);
  border: 1px solid var(--fold-color-border);
  border-radius: var(--fold-radius-lg);
  box-shadow: var(--fold-shadow-sm);
}

.folddt-card-body[_ngcontent-%COMP%] {
  flex: 1 1 auto;
  min-width: 0;
}


.folddt-card.tone-warning[_ngcontent-%COMP%] {
  border-inline-start: 3px solid var(--fold-color-warning);
}

.folddt-card.tone-alert[_ngcontent-%COMP%] {
  border-inline-start: 3px solid var(--fold-color-alert);
}

.folddt-card.tone-success[_ngcontent-%COMP%] {
  border-inline-start: 3px solid var(--fold-color-success);
}




.folddt-card.clickable[_ngcontent-%COMP%] {
  cursor: pointer;
}

.folddt-card[_ngcontent-%COMP%]:focus-visible {
  outline: 2px solid var(--fold-color-primary);
  outline-offset: -2px;
}

.folddt-card.is-selected[_ngcontent-%COMP%] {
  background: var(--fold-color-primary-surface);
  border-color: var(--fold-color-primary);
}





.folddt-card.is-bare[_ngcontent-%COMP%], 
.folddt-card.is-bare.is-selected[_ngcontent-%COMP%], 
.folddt-card.is-bare.tone-warning[_ngcontent-%COMP%], 
.folddt-card.is-bare.tone-alert[_ngcontent-%COMP%], 
.folddt-card.is-bare.tone-success[_ngcontent-%COMP%] {
  padding: 0;
  background: none;
  border: 0;
  border-radius: 0;
  box-shadow: none;
}


.folddt-select-h[_ngcontent-%COMP%], 
.folddt-cell--select[_ngcontent-%COMP%] {
  width: var(--folddt-sel-w);
  padding-left: var(--fold-space-lg);
  padding-right: 0;
  text-align: left;
  white-space: nowrap;
}

.folddt-select-h[_ngcontent-%COMP%] {
  vertical-align: middle;
}


.folddt-row.is-selected[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%] {
  background: color-mix(in srgb, var(--fold-color-primary) 8%, transparent);
}

.folddt-row.is-selected[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%]:first-child {
  box-shadow: inset 3px 0 0 var(--fold-color-primary);
}


.folddt--compact[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%] {
  padding: var(--fold-space-sm) var(--fold-space-md);
}

.folddt--compact[_ngcontent-%COMP%]   .folddt-th-sort[_ngcontent-%COMP%], 
.folddt--compact[_ngcontent-%COMP%]   .folddt-th-plain[_ngcontent-%COMP%] {
  padding: var(--fold-space-sm) var(--fold-space-md);
}

.folddt--compact[_ngcontent-%COMP%]   .folddt-cell--select[_ngcontent-%COMP%] {
  padding-left: var(--fold-space-md);
  padding-right: 0;
}





.folddt--sticky-first[_ngcontent-%COMP%]   .folddt-cell--select[_ngcontent-%COMP%], 
.folddt--sticky-first[_ngcontent-%COMP%]   .folddt-select-h[_ngcontent-%COMP%] {
  position: sticky;
  left: 0;
  background: var(--fold-color-surface-sunken);
}

.folddt--sticky-first[_ngcontent-%COMP%]   .folddt-select-h[_ngcontent-%COMP%] {
  z-index: 3;
}

.folddt--sticky-first[_ngcontent-%COMP%]   .folddt-cell.is-primary[_ngcontent-%COMP%] {
  position: sticky;
  left: var(--folddt-sel-w);
  z-index: 1;
  background: var(--fold-color-surface-sunken);
}

.folddt--sticky-first[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   th.is-primary-h[_ngcontent-%COMP%] {
  position: sticky;
  left: var(--folddt-sel-w);
  z-index: 3;
}


.folddt--sticky-first[_ngcontent-%COMP%]   .folddt-row.tone-warning[_ngcontent-%COMP%]   .folddt-cell.is-primary[_ngcontent-%COMP%] {
  background: color-mix(in srgb, var(--fold-color-warning) 10%, var(--fold-color-surface-sunken));
}

.folddt--sticky-first[_ngcontent-%COMP%]   .folddt-row.tone-alert[_ngcontent-%COMP%]   .folddt-cell.is-primary[_ngcontent-%COMP%] {
  background: color-mix(in srgb, var(--fold-color-alert) 11%, var(--fold-color-surface-sunken));
}

.folddt--sticky-first[_ngcontent-%COMP%]   .folddt-row.tone-success[_ngcontent-%COMP%]   .folddt-cell.is-primary[_ngcontent-%COMP%] {
  background: color-mix(in srgb, var(--fold-color-success) 9%, var(--fold-color-surface-sunken));
}

.folddt--sticky-first[_ngcontent-%COMP%]   .folddt-row.is-selected[_ngcontent-%COMP%]   .folddt-cell.is-primary[_ngcontent-%COMP%] {
  background: color-mix(in srgb, var(--fold-color-primary) 8%, var(--fold-color-surface-sunken));
}


@media (prefers-reduced-motion: reduce) {
  .folddt-row[_ngcontent-%COMP%], 
   .folddt-th-sort[_ngcontent-%COMP%], 
   .folddt-arrow[_ngcontent-%COMP%] {
    transition: none;
  }
}



@media (forced-colors: active) {
  .folddt-row.is-selected[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%]:first-child, 
   .folddt-row.tone-warning[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%]:first-child, 
   .folddt-row.tone-alert[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%]:first-child, 
   .folddt-row.tone-success[_ngcontent-%COMP%]   .folddt-cell[_ngcontent-%COMP%]:first-child {
    border-inline-start: 3px solid Highlight;
  }
  .folddt-row[_ngcontent-%COMP%]:focus-visible {
    outline-color: Highlight;
  }
}






.folddt-cardlist[_ngcontent-%COMP%] {
  gap: var(--fold-space-sm);
}




.folddt-card-overline[_ngcontent-%COMP%] {
  margin: 0 0 var(--fold-space-xs);
  color: var(--fold-color-text-muted);
  font-size: var(--fold-text-xs);
  font-weight: var(--fold-weight-medium);
  overflow-wrap: anywhere;
}

.folddt-card-identity[_ngcontent-%COMP%] {
  margin: 0;
  color: var(--fold-color-text);
  font-size: var(--fold-text-base);
  font-weight: var(--fold-weight-semibold);
  letter-spacing: var(--fold-tracking-tight);
}

.folddt-card-grid[_ngcontent-%COMP%] {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--fold-space-sm) var(--fold-space-md);
  margin: var(--fold-space-md) 0 0;
}

.folddt-card-pair[_ngcontent-%COMP%] {
  min-width: 0;
}

.folddt-card-grid[_ngcontent-%COMP%]   dt[_ngcontent-%COMP%] {
  color: var(--fold-color-text-muted);
  font-size: var(--fold-text-2xs);
  font-weight: var(--fold-weight-bold);
  letter-spacing: var(--fold-tracking-caps);
  text-transform: uppercase;
}

.folddt-card-grid[_ngcontent-%COMP%]   dd[_ngcontent-%COMP%] {
  margin: var(--fold-space-xs) 0 0;
  color: var(--fold-color-text);
  font-size: var(--fold-text-sm);
}

.folddt-card-grid[_ngcontent-%COMP%]   dd.is-numeric[_ngcontent-%COMP%] {
  font-variant-numeric: tabular-nums;
  text-align: right;
}

.folddt-card-grid[_ngcontent-%COMP%]   dd.right[_ngcontent-%COMP%] {
  font-variant-numeric: tabular-nums;
}











.folddt-detail-row[_ngcontent-%COMP%]    > .folddt-detail[_ngcontent-%COMP%] {
  border-top: 0;
  background: var(--fold-data-table-detail-bg, var(--fold-color-surface-sunken));
  box-shadow: inset 0 1px 0 var(--fold-color-border-subtle);
}




.folddt-detail[_ngcontent-%COMP%] {
  padding: var(--fold-data-table-detail-padding, var(--fold-space-md) var(--fold-space-lg));
}









.folddt-note[_ngcontent-%COMP%] {
  padding: var(--fold-data-table-note-padding, 0 var(--fold-space-lg) var(--fold-space-sm));
}

.folddt-note-row[_ngcontent-%COMP%]    > .folddt-note[_ngcontent-%COMP%] {
  border-top: 0;
}

.folddt-note--card[_ngcontent-%COMP%] {
  margin-top: var(--fold-space-sm);
}

.folddt-cardlist[_ngcontent-%COMP%]   .folddt-detail[_ngcontent-%COMP%] {
  margin-top: var(--fold-space-sm);
  border-radius: var(--fold-radius-md);
  background: var(--fold-data-table-detail-bg, var(--fold-color-surface-sunken));
  padding: var(--fold-space-md);
}




.folddt-expand-h[_ngcontent-%COMP%] {
  width: 1%;
}

.folddt-sr[_ngcontent-%COMP%] {
  position: absolute;
  width: 1px;
  height: 1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}

.folddt-cell--expand[_ngcontent-%COMP%] {
  width: 1%;
  text-align: right;
}

.folddt-expand[_ngcontent-%COMP%] {
  display: grid;
  place-items: center;
  width: 32px;
  height: 32px;
  padding: 0;
  border: 1px solid var(--fold-color-border);
  border-radius: var(--fold-radius-pill);
  background: var(--fold-color-surface-card);
  color: var(--fold-color-text-muted);
  cursor: pointer;
}

.folddt-expand[_ngcontent-%COMP%]:hover {
  color: var(--fold-color-text);
}



.folddt-card[_ngcontent-%COMP%] {
  position: relative;
}

.folddt-expand--card[_ngcontent-%COMP%] {
  position: absolute;
  top: var(--fold-space-sm);
  right: var(--fold-space-sm);
}`]})}const Ct=Object.freeze(Object.defineProperty({__proto__:null,FoldDataTableComponent:q},Symbol.toStringTag,{value:"Module"}));export{q as F,L as a,z as b,A as c,E as d,N as e,Ct as f};
