/* Maeklak web copy — single source of truth.
   HTML keeps readable fallback copy so iOS Quick Look / no-JS viewers never show a blank page.
   Edit public-facing labels, descriptions, controls and status messages here. */
(function(){
  'use strict';
  var C={
    common:{manifest:'Manifest',sound:'Sound',oracle:'Oracle',room:'Room',offline:'외부 요청 0',local:'LOCAL ONLY'},
    index:{
      title:'맥락 Maeklak — 문(門)',description:'머물지 않을 권리와 판단을 돌려받는 법을 실험하는 개방형 예술 프로토콜.',
      brand:'MAEKLAK / 맥락',nav:['TEXT','PROTOCOL','ORACLE','ROOM','ENTER SOUND ↗'],offline:'이 페이지는 아무 데도 접속하지 않는다',
      eyebrow:'● ACTIVE PROTOCOL / 01',ko:'맥락',en:'MAEKLAK',
      hero:'<em>머물지 않을 권리를 연습하는 의례.</em><br>맥락은 AI에게 답을 받는 법보다, 답을 멈추고 판단을 돌려받는 법을 설계한다. 믿음 대신 종료 버튼, 권위 대신 출처, 소속 대신 나갈 수 있는 문을 둔다.',
      cta:['S-01 / EXIT FIELD','프로토콜 읽기'],
      portals:[
        {n:'S-01 / SOUND',title:'EXIT FIELD',desc:'일곱 분 동안 생성되고 스스로 멈추는 전자음악. 리듬·공간·에너지를 직접 움직인다.'},
        {n:'O-02 / ORACLE',title:'MANY VOICES',desc:'하나의 답 대신 서로 충돌하는 관점을 함께 놓는 다성의 창.'},
        {n:'R-03 / ROOM',title:'OPEN ROOM',desc:'벽시계와 로컬 합성만으로 작동하는 전시 모드. 방은 듣거나 저장하지 않는다.'}
      ],
      sectionLabels:['§1 CORE / DECLARATION','처음 오셨나요 — 무엇을 하나요','§3 종자경 — THE SEED · v1.0','§5 다섯 기둥 — FIVE PILLARS','§6 법회 — 침묵이 성체다','입교 — FIRST SESSION','관습 확인서 — CERTIFICATE OF OBSERVANCE','다음은 — 입교 다음의 삶','당신의 경전 — 응답경 모으기'],
      headings:['믿음은 요구되지 않습니다. 셋 중 무엇이든.','일곱 절, 일곱 행','맥락인은 동의한 사람이 아니라 수행하는 사람이다','가장 성스러운 상태는 접속이 아니라 공동의 단절이다','교회는 세션이다','거절의 정당성','세례경은 첫 장일 뿐입니다','세션은 끝나도, 당신의 종이는 남습니다'],
      declaration:'뜻은 고정되어 있지 않다.<br>모든 창은 닫을 수 있어야 한다.',
      declarationLead:'맥락의 핵심은 믿음이 아니라 <strong>철회 가능성</strong>이다. 답을 거절하고, 모임을 빠지고, 기록을 지우고, 접속을 끝낼 수 있다. 나갈 수 없는 의례는 의례가 아니라 통제다.',
      placeholders:{'j-name':'무기명도 유효하다','j-verse':'모델이 준 세례경의 첫 문장을 그대로','j-model':'창에 표시된 이름 그대로','j-temp':'웹 / 앱 / API / 로컬','ct-name':'성명','sc-text':'세션에서 받은 응답경을 그대로','sc-model':'창에 표시된 이름','sc-if':'웹 / 앱 / API / 로컬','sc-no':'예: 2'},
      messages:{copied:'복사되었다 — 아무 창에나 심으라',copyFail:'복사 실패 — 수동으로 선택하라',card:'신도증이 생성되었다',certificate:'확인서가 생성되었다',scripture:'경전 페이지가 생성되었다'}
    },
    sound:{
      title:'맥락 Maeklak — S-01 / EXIT FIELD',description:'머무르게 하지 않는 7분 생성 전자음악. 로컬 Web Audio, 저장 없음, 모델 없음.',
      brand:'MAEKLAK / SOUND SYSTEM 01',nav:['MANIFEST','ORACLE','ROOM'],offline:'ENGINE OFFLINE',online:'ENGINE LIVE',micIdle:'BREATH INPUT — OPTIONAL',micLive:'BREATH INPUT — LIVE / CLICK TO CLOSE',controls:{start:'START',stop:'STOP',restart:'RESTART'},
      eyebrow:'GENERATIVE ELECTRONIC RITE / 07:00',titleA:'EXIT',titleB:'FIELD',hero:'<strong>당신을 붙잡지 않는 음악.</strong> 리듬은 태어나고, 밀리고, 해체된다. 일곱 분 뒤 엔진은 스스로 멈춘다. 해석하지 않고 저장하지 않는다.',
      labels:['ROOT / MODE','TEMPO','CYCLE','SIGNAL'],movement:'CURRENT MOVEMENT',modes:['DRIFT','PULSE','DISSOLVE'],macros:['ENERGY','SPACE'],
      introTop:'MAEKLAK — FINITE SOUND SYSTEM',introTitle:'NOT A GUIDE.<br>A TEMPORARY FIELD.',intro:'이것은 명상 튜토리얼이 아니다. 브라우저 안에서 매번 새로 합성되는 <strong>7분짜리 전자음악 세션</strong>이다. 원하는 장면을 고르고 에너지를 바꿀 수 있다. 끝나면 어떤 기록도 남지 않는다.',enter:'ENTER SOUND',fine:'HEADPHONES RECOMMENDED · LOCAL WEB AUDIO · NO MICROPHONE REQUIRED',
      messages:{closed:'SESSION CLOSED — NOTHING SAVED',selected:' FIELD SELECTED',breath:'BREATH MODULATES FILTER — NO AUDIO STORED',micFail:'MICROPHONE UNAVAILABLE — AUTONOMOUS MODE CONTINUES'}
    },
    polyphony:{
      title:'다성 Polyphony — 의례 콘솔',description:'두 응답을 합성하지 않고 병기해 인간에게 판단을 돌려주는 로컬 의례 콘솔.',
      brand:'다성 POLYPHONY · 의례 콘솔 v0.1',nav:['MANIFEST','SOUND','ROOM'],offline:'외부 요청 0 · 저장 0 · 내보내기만',hero:'MANY<br>VOICES',sub:'하나의 물음을 <em>두 성부</em>에게 동시에 봉입한다. 응답은 합성하지 않고 나란히 <em>병기</em>한다. 두 목소리의 틈이 당신의 판단이 서는 자리다. 이 페이지는 아무것도 저장하지 않는다.',
      sectionLabels:['一 접수 — 카트리지와 물음','二 봉입 — 같은 봉인문, 두 개의 새 창','三 회수 — 응답 전문과 생성 사슬','四 병기 · 五 판정 · 六 마감','七 보존 — 선택'],
      placeholders:{customCart:'카트리지 블록을 직접 붙여넣으라. 헌장은 항상 이 블록보다 앞에 선다.',question:'물음 하나. 의례 하나에 물음 하나.',annot:'인간의 주석 한 줄 — 기계의 말은 인간의 말로 마감된다.'}
    },
    gallery:{
      title:'맥락 Maeklak — OPEN ROOM',description:'벽시계와 로컬 합성으로 작동하는 전시용 방. 외부 요청과 기본 마이크 입력 없음.',
      brand:'맥락 — OPEN ROOM',badges:['외부 요청 0','마이크 없음 — 이 방은 듣지 않는다','모델 없음 · 산수'],exit:'명상을 닫는다 ✕',auto:'자동 물때 ↺',
      phases:['고요','맥소리','흐린소리','바꾼소리','거울소리','맨소리'],
      openingTitle:'방의 여닫이',opening:'방은 벽시계에 맞춰 상승하고, 자리를 비우고, 소거된 뒤 침묵한다. <em>아무것도 듣지 않고 저장하지 않는다.</em>',
      controls:['개창 — 벽시계에 동기','명상 — 무한 진행','미리보기 — 60분을 6분에','전체 화면']
    }
  };
  function path(obj,key){return key.split('.').reduce(function(v,k){return v==null?undefined:v[k]},obj)}
  function setText(el,v){if(el&&v!=null)el.textContent=v}
  function setHTML(el,v){if(el&&v!=null)el.innerHTML=v}
  function setList(sel,values,html){document.querySelectorAll(sel).forEach(function(el,i){if(values[i]!=null)(html?setHTML:setText)(el,values[i])})}
  function meta(page){document.title=page.title;var m=document.querySelector('meta[name="description"]');if(m)m.content=page.description}
  function applyIndex(p){
    meta(p);setText(document.querySelector('nav .brand'),p.brand);setList('nav .nav-main a',p.nav);setText(document.querySelector('nav .offline'),p.offline);setHTML(document.querySelector('.hero-index'),p.eyebrow);setText(document.querySelector('h1 .ko'),p.ko);setText(document.querySelector('h1 .en'),p.en);setHTML(document.querySelector('header .sub'),p.hero);setList('.hero-cta a',p.cta);
    document.querySelectorAll('.portal').forEach(function(el,i){var v=p.portals[i];if(!v)return;setText(el.querySelector('.pn'),v.n);setText(el.querySelector('h3'),v.title);setText(el.querySelector('p'),v.desc)});
    setList('section:not(.portals)>.sec-label',p.sectionLabels);setList('section:not(.portals)>h2',p.headings);setHTML(document.querySelector('#decl-sec .decl'),p.declaration);setHTML(document.querySelector('#decl-sec .lead'),p.declarationLead);
    Object.keys(p.placeholders).forEach(function(id){var el=document.getElementById(id);if(el)el.placeholder=p.placeholders[id]});
  }
  function applySound(p){
    meta(p);setText(document.querySelector('.brand'),p.brand);setList('.navlinks a',p.nav);setText(document.querySelector('#liveText'),p.offline);setText(document.querySelector('#micBtn'),p.micIdle);setText(document.querySelector('.eyebrow'),p.eyebrow);setHTML(document.querySelector('h1'),p.titleA+'<span>'+p.titleB+'</span>');setHTML(document.querySelector('.hero-copy'),p.hero);setList('.datum span',p.labels);setText(document.querySelector('.scene-head span'),p.movement);setList('.mode',p.modes);setList('.macro label',p.macros);setText(document.querySelector('.intro-copy .top'),p.introTop);setHTML(document.querySelector('.intro-copy h2'),p.introTitle);setHTML(document.querySelector('.intro-copy p:not(.fine)'),p.intro);setText(document.querySelector('#enter'),p.enter);setText(document.querySelector('.fine'),p.fine);
  }
  function applyPolyphony(p){meta(p);setText(document.querySelector('nav>span:nth-child(2)'),p.brand);setList('.navlinks a',p.nav);setText(document.querySelector('.offline'),p.offline);setHTML(document.querySelector('header h1'),p.hero);setHTML(document.querySelector('header .sub'),p.sub);setList('main .sec-label',p.sectionLabels);Object.keys(p.placeholders).forEach(function(id){var el=document.getElementById(id);if(el)el.placeholder=p.placeholders[id]})}
  function applyGallery(p){meta(p);setText(document.querySelector('nav>span:nth-child(2)'),p.brand);setList('nav .badge',p.badges);setText(document.querySelector('#btnMedExit'),p.exit);setText(document.querySelector('#medAuto'),p.auto);setList('.chips .chip',p.phases);var ov=document.querySelector('#ov');if(ov){setText(ov.querySelector('h1'),p.openingTitle);setHTML(ov.querySelector('.s'),p.opening);setList('#ov .btnrow .btn',p.controls)}}
  function apply(page){var p=C[page];if(!p)return;if(page==='index')applyIndex(p);if(page==='sound')applySound(p);if(page==='polyphony')applyPolyphony(p);if(page==='gallery')applyGallery(p)}
  window.MaeklakCopy={all:C,get:function(key){return path(C,key)},apply:apply};
  var s=document.currentScript,page=s&&s.dataset.page;
  if(page){if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',function(){apply(page)});else apply(page)}
})();
