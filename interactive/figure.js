'use strict';
function createPlateControls($,element){
  let budget=16;
  function sample(){
    let p=2,b=1;
    for(let n=3;n<=budget;n++){
      const d=Math.floor(2*n/5)+1;
      if(n*b>p*d){p=n;b=d}
    }
    $('choices').querySelector('output').textContent=budget;
    $('caption').textContent='With at most '+budget+' points, the best ratio below 5/2 is '+p+'/'+b+'. A grid of '+p+' points attains it.';
  }
  return {
    show(scene){
      if(scene!=='budget')return;
      $('text').append(
        element('p','At 5/2, the twelve-point grid gives the fraction 12/5. The best ratio next increases at seventeen points. Try changing the budget below the diagram.'),
        element('p','Each grid with p points gives the ratio p divided by the first integer strictly above 2p/5. Compare these fractions for every p up to the budget. The general theorem gives the eventual spacing for every reduced rational.'));
      const label=element('label','Point budget '),slider=element('input','');
      slider.type='range';slider.min=5;slider.max=32;slider.value=budget;
      slider.oninput=()=>{budget=Number(slider.value);sample()};
      label.append(element('output',''),slider);$('choices').append(label);sample();
    },
    save:()=>budget,
    restore(scene,value){
      if(scene!=='budget'||value==null)return;
      budget=value;
      $('choices').querySelector('input').value=budget;
      sample();
    }
  };
}
