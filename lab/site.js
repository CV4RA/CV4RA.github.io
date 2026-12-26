'use strict';
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
let en = !['zh','zh-cn'].includes(new URLSearchParams(location.search).get('lang')?.toLowerCase());
const t = (zh, english) => en ? english : zh;
const external = (url, text) => '<a class="link" target="_blank" rel="noopener" href="'+url+'">'+text+' ↗</a>';
const team = [
  {
    id:'li', name:'李振雨', english:'Zhenyu Li', group:1,
    role:['课题组负责人','Principal investigator'],
    focus:['机器人视觉、自动驾驶与具身智能','Robot vision, autonomous driving and embodied AI'],
    bio:[
      ['齐鲁工业大学（山东省科学院）机械工程学部教师。2023 年获同济大学机械工程博士学位，曾在同济大学智能汽车研究所和自主智能无人系统中心开展研究，获慕尼黑工业大学和多伦多大学联合培养邀请。','Zhenyu Li is a faculty member at Qilu University of Technology (Shandong Academy of Sciences). He earned his PhD in mechanical engineering from Tongji University in 2023. He worked at Tongji’s Institute of Intelligent Vehicles and Center for Autonomous Intelligent Unmanned Systems and received invitations for joint doctoral research from the Technical University of Munich and the University of Toronto.'],
      ['研究自动驾驶、机器人视觉、跨模态定位和复杂环境中的自主导航。已发表学术论文 50 余篇，成果见于 CVPR、NeurIPS、AAAI 及 IEEE 多种汇刊。2019 年入围 IEEE ROBIO 最佳论文奖。','He studies autonomous driving, robot vision, cross-modal localization and navigation in complex environments. His 50+ publications include work at CVPR, NeurIPS and AAAI, and in IEEE journals. He was a Best Paper Award finalist at IEEE ROBIO 2019.'],
      ['担任 IEEE TPAMI、TMECH、TII、TITS、TAI、TASE 等期刊审稿人，并在 CVPR、NeurIPS、ICLR、AAAI、IROS 和 ICRA 担任高级程序委员会委员或程序委员会委员。','He reviews for IEEE TPAMI, TMECH, TII, TITS, TAI and TASE, and has served on program committees or senior program committees for CVPR, NeurIPS, ICLR, AAAI, IROS and ICRA.']
    ],
    links:[['Google Scholar','https://scholar.google.com/citations?user=VZi8rpAAAAAJ'],['CV · PDF','_pages/LZY-CV.pdf'],['QLU','https://me.qlu.edu.cn/2026/0417/c9191a276292/page.htm']]
  },
  {
    id:'dong', name:'董书涵', english:'Shuhan Dong', group:2,
    role:['本科生 · 机器人工程','Undergraduate · Robotics'],
    focus:['语言引导的三维点云与视觉定位','Language-guided 3D point cloud and visual localization'],
    bio:[
      ['齐鲁工业大学（山东省科学院）机器人工程专业本科生，2026 年 9 月加入 CV4RA 实验室。','Shuhan Dong studies robotics engineering at Qilu University of Technology (Shandong Academy of Sciences). He joined CV4RA in September 2026.'],
      ['研究自动驾驶场景下的语言引导定位，关注如何将人对道路、建筑和周围物体的描述与三维点云和图像匹配，进而推断车辆位置。','He investigates how descriptions of roads, buildings and nearby objects can be matched to 3D point clouds and images to localize vehicles.']
    ]
  },
  {
    id:'xu', name:'徐若彤', english:'Ruotong Xu', group:2,
    role:['本科生 · 机器人工程','Undergraduate · Robotics'],
    focus:['大规模室外场景的语言与视觉定位','Vision-language localization in large outdoor environments'],
    bio:[
      ['齐鲁工业大学（山东省科学院）机器人工程专业本科生，2026 年 10 月加入 CV4RA 实验室。','Ruotong Xu studies robotics engineering at Qilu University of Technology (Shandong Academy of Sciences). She joined CV4RA in October 2026.'],
      ['研究大规模室外场景中的跨模态机器人定位，关注当观察视角和空间尺度变化时，机器人如何结合语言描述与视觉线索识别同一地点。','She studies cross-modal localization in large outdoor environments, focusing on how robots combine language and visual cues to recognize places across changes in viewpoint and scale.']
    ]
  },
  {
    id:'shang', name:'尚天翼', english:'Tianyi Shang', group:3,
    role:['毕业成员 · 普渡大学博士生','Alumnus · PhD student at Purdue'],
    focus:['生成式人工智能、智能感知与导航','Generative AI, intelligent perception and navigation'],
    bio:[
      ['2026 年获福州大学电子信息工程学士学位，目前在美国普渡大学攻读博士学位，获全额奖学金。研究方向包括生成式人工智能、智能感知、视觉定位与导航。','Tianyi Shang earned a bachelor’s degree in electronic information engineering from Fuzhou University in 2026. He is pursuing a fully funded PhD at Purdue University. His interests include generative AI, intelligent perception, visual localization and navigation.'],
      ['本科二年级至四年级在 CV4RA 实验室实习，师从李振雨老师。其间以第一作者发表论文 7 篇，另合作发表 5 篇，成果见于 NeurIPS、AAAI、IEEE T-ITS、IEEE RA-L 和 IROS。','He interned at CV4RA from his second through fourth undergraduate years under Zhenyu Li’s supervision. He published seven first-author papers and co-authored five others, with work appearing at NeurIPS, AAAI and IROS and in IEEE T-ITS and RA-L.']
    ],
    links:[['Google Scholar','https://scholar.google.com/citations?user=YmHM1XkAAAAJ'],['GitHub','https://github.com/nuozimiaowu']]
  }
];
const areas = [
  [['机器人视觉定位','Visual localization'],['在雨天、夜间或视角变化时，利用连续图像和场景几何特征，帮助机器人认出曾经到过的地方。','We combine image sequences and scene geometry to recognize familiar places in rain, at night and from new viewpoints.']],
  [['跨模态定位','Cross-modal localization'],['把自然语言中的方位、物体和空间关系与图像和三维点云对应起来，从一句描述推断人在地图上的位置。','We match objects and spatial relations in spoken or written descriptions to images and 3D point clouds to locate a person on a map.']],
  [['自动驾驶与具身导航','Autonomous navigation'],['让车辆和移动机器人结合历史观测与当前画面，判断遮挡、理解环境变化并选择行进路线。','We study how vehicles and mobile robots use past and present observations to reason about occlusion, interpret changes and choose routes.']]
];
let group = 0;
let filter = 'featured';
function tabs(id, options, current) {
  $(id).innerHTML = options.map(([value,label])=>'<button data-key="'+value+'" aria-pressed="'+(value===current)+'">'+label+'</button>').join('');
}
function showPeople() {
  tabs('#groups',[[0,t('全部','All')],[1,t('负责人','PI')],[2,t('在读学生','Students')],[3,t('毕业成员','Alumni')]],group);
  $('#people').innerHTML = team.filter(p=>!group||p.group===group).map(p=>
    '<button class="person" data-id="'+p.id+'"><img alt="" width="300" height="300" src="lab/people/'+p.id+'.webp">'+
    '<span class="who">'+t(p.name,p.english)+' <small>'+t(p.english,p.name)+'</small></span><span class="role">'+t(...p.role)+'</span><span class="focus">'+t(...p.focus)+'</span>'+
    '<span class="more">'+t('个人简介','View profile')+' <span>↗</span></span></button>').join('');
}
function openBio(person) {
  $('#bio').innerHTML='<div class="biohead"><img alt="" src="lab/people/'+person.id+'.webp"><div><h2 id="profile-name">'+t(person.name,person.english)+'</h2>'+t(...person.role)+'</div></div>'+
    person.bio.map(line=>'<p>'+t(...line)+'</p>').join('')+
    '<div class="resources">'+(person.links||[]).map(([name,url])=>external(url,name)).join('')+'<a class="link" id="by-author" href="#publications">'+t('相关成果','Related work')+' →</a></div>';
  $('#by-author').onclick=()=>{ $('#profile').close(); setFilter('all',person.english); };
  $('#profile').showModal();
}
const benchmarks=[
  ['AcrossPlace','across','2611.15314','https://acrossplace.ornatesparrow2.chatgpt.site/','https://drive.google.com/file/d/13639QpS-GX7ZeibqKaxd45dHxIo5Cf5W/view?usp=drive_link',
   ['覆盖 23 座城市、56,726 个地点。用不同视角的街景与文字描述做双向检索，评估模型能否认出同一地点。','Text and images from different viewpoints test bidirectional place retrieval across 56,726 locations in 23 cities.']],
  ['ChronoVPR-VQA','chrono','2612.01396','https://cv4ra.github.io/ChronoVPR-VQA/','https://github.com/CV4RA/ChronoVPR-VQA/blob/main/data/DATASET_CARD.md',
   ['覆盖 30,113 个地点。用同一地点的历史街景和互补视角，回答有关遮挡、视野外物体及环境变化的问题。','Historical and complementary views of 30,113 places support questions about occlusions, out-of-view objects and changes over time.']],
  ['OccReason-KITTI','occ','2612.05038',null,'https://github.com/CV4RA/OccReason-KITTI/tree/benchmark-data/data-release/archives',
   ['基于 SemanticKITTI 构建三维遮挡推理任务。给定单帧激光雷达或前视图像，判断被遮挡的区域是否有物体。','Built on SemanticKITTI, this benchmark asks whether an occluded region is occupied, given a single LiDAR sweep or front-facing image.']]
];
const gallery=[
  ['night','昼夜街景定位 · 注意力热图','Day and night localization · attention maps'],
  ['cloud','激光雷达点云 · 道路场景','Road scene · LiDAR point cloud'],
  ['navigation','多模态导航 · 街景、注意力与语义分割','Multimodal navigation · input, attention and segmentation'],
  ['match','昼夜街景定位 · 特征匹配','Day and night localization · feature matching'],
  ['street','HiGraLoc · 三维场景中的位置预测','HiGraLoc · localization in a 3D scene'],
  ['rain','雨天视觉定位 · 雨景样例','Rainy-day localization · sample scene'],
  ...benchmarks.map(([name,id])=>[id,name+' · 基准概览',name+' · overview']),
];
let pictureIndex=0;
function photo(i){
  const [id,zh,eng]=gallery[i];
  return '<button class="photo" data-photo="'+i+'"><img loading="lazy" src="lab/figures/'+id+'.webp" alt="'+t(zh,eng)+'"></button>';
}
function showPicture(index){
  const hero = index === null;
  pictureIndex=hero ? null : (index+gallery.length)%gallery.length;
  const [id,zh,eng]=hero
    ? ['birmingham','伯明翰街区 · 按高度着色的三维点云','Birmingham · 3D point cloud colored by elevation']
    : gallery[pictureIndex];
  $('#prev').hidden=$('#next').hidden=hero;
  $('#full').src='lab/figures/'+id+'.webp';
  $('#full').alt=t(zh,eng);
  $('#caption').textContent=(hero?'':(pictureIndex+1)+' / '+gallery.length+'　')+t(zh,eng);
  if(!$('#picture').open)$('#picture').showModal();
}
$('#gallery').onclick=()=>showPicture(null);
$('#prev').onclick=()=>showPicture(pictureIndex-1);
$('#next').onclick=()=>showPicture(pictureIndex+1);
$('#dismiss').onclick=()=>$('#picture').close();
$('#picture').onclick=e=>{if(e.target===$('#picture'))$('#picture').close();};
$('#picture').onkeydown=e=>{
  if(pictureIndex===null)return;
  if(e.key==='ArrowLeft')showPicture(pictureIndex-1);
  if(e.key==='ArrowRight')showPicture(pictureIndex+1);
};
function research() {
  $('#dismiss').ariaLabel=t('关闭','Close');
  $('#prev').ariaLabel=t('上一张','Previous image');
  $('#next').ariaLabel=t('下一张','Next image');
  $('#bench').innerHTML=benchmarks.map(([name,id,arxiv,web,data,desc],i)=>
    '<article>'+photo(i+6)+'<h3>'+name+'</h3><p>'+t(...desc)+'</p><div class="resources">'+
    (web?external(web,t('主页','Project')):'')+external('https://arxiv.org/abs/'+arxiv,t('论文','Paper'))+
    external('https://github.com/CV4RA/'+name,t('代码','Code'))+external(data,t('数据','Data'))+'</div></article>').join('');
  $('#areas').innerHTML=areas.map(([name,desc],i)=>'<article>'+photo(i)+'<h3>'+t(...name)+'</h3><p>'+t(...desc)+'</p><a class="link" data-topic="'+i+'" href="#publications">'+t('相关成果','Related work')+' →</a></article>').join('');
  // Ordered as in the original homepage News section, one entry per announcement.
  const news = [
    [
      "One paper has been accepted by《IEEE Transactions on Intelligent Transportation Systems》 !",
      "一篇论文已被 IEEE Transactions on Intelligent Transportation Systems 录用！",
      "well done👏👏👏!!!",
      ""
    ],
    [
      "Two papers have been accepted by《NeurIPS 2026》 !",
      "两篇论文已被 NeurIPS 2026 录用！",
      "well done👏👏👏!!!",
      " Congratulations to Tianyi （本科生）！！！"
    ],
    [
      "Our paper \"Hybrid State Space Modeling for Sequence-based Robot Localization Under Challenging Environments\" has been accepted by《IEEE Transactions on Automation Science and Engineering》 !",
      "论文《Hybrid State Space Modeling for Sequence-based Robot Localization Under Challenging Environments》已被 IEEE Transactions on Automation Science and Engineering 录用！",
      "well done👏👏👏!!!",
      ""
    ],
    [
      "Our paper \"A2GC: Asymmetric Aggregation with Geometric Constraints for Locally Aggregated Descriptors\" has been accepted by《CVPR 2026》 !",
      "论文《A2GC: Asymmetric Aggregation with Geometric Constraints for Locally Aggregated Descriptors》已被 CVPR 2026 录用！",
      "well done👏👏👏!!!",
      ""
    ],
    [
      "Our paper \"Vehicle-SceneInteraction: A Text-Driven 3-D Lidar Place Recognition Method for Autonomous Driving\" has been accepted by《IEEE Transactions on Intelligent Transportation Systems》 !",
      "论文《Vehicle-SceneInteraction: A Text-Driven 3-D Lidar Place Recognition Method for Autonomous Driving》已被 IEEE Transactions on Intelligent Transportation Systems 录用！",
      "well done👏👏👏!!!",
      " Congratulations to Tianyi （本科生）！！！"
    ],
    [
      "Our paper \"Seeing Through the Rain: Multi-Stage Attention with Depth-Guided Restoration for Robust Localization\" has been accepted by《IEEE Transactions on Industrial Informatics》 !",
      "论文《Seeing Through the Rain: Multi-Stage Attention with Depth-Guided Restoration for Robust Localization》已被 IEEE Transactions on Industrial Informatics 录用！",
      "well done👏👏👏!!!",
      ""
    ]
  ];
  $('#updates').innerHTML=news.map(([english,chinese,cheer,congratulations])=>
    '<li><img src="_pages/new.gif" alt=""><div>'+t(chinese,english)+
    ' <strong>'+t('祝贺！👏👏👏',cheer)+'</strong>'+
    (congratulations?t(' 祝贺本科生尚天翼！',congratulations):'')+'</div></li>'
  ).join('');

}
function setFilter(key,query=''){
  filter=key; $('#search').value=query; showPapers();
}
function showPapers(){
  const q=$('#search').value.trim().toLowerCase().replaceAll('²','2');
  const types=[['featured',t('代表作','Selected')],['all',t('全部','All')],['conference',t('会议','Conferences')],['journal',t('期刊','Journals')],['preprint',t('预印本','Preprints')]];
  const topic=filter.startsWith('area')?Number(filter.slice(4)):null;
  if(topic!==null) types.push([filter,t(...areas[topic][0])]);
  tabs('#types',types,filter);
  const subset=papers.filter(p=>{
    const kind=p.venue==='arXiv'?'preprint':['NeurIPS','CVPR','IROS'].includes(p.venue)?'conference':'journal';
    const names=team.filter(m=>p.authors.includes(m.english)).map(m=>m.name).join(' ');
    const info=[p.title,p.authors,p.venue,p.year,p.code,names].join(' ').toLowerCase().replaceAll('²','2');
    return (filter==='all'||(filter==='featured'&&p.featured)||filter===kind||p.topic===topic)&&q.split(/\s+/).every(w=>info.includes(w));
  });
  $('#results').innerHTML=t('共 '+subset.length+' 项','Showing '+subset.length+' results')+(q||topic!==null?' <button class="link" id="reset">'+t('重置','Reset')+'</button>':'');
  $('#list').innerHTML=subset.map(p=>{
    const resources=[['url',t('论文','Paper')],['code',t('代码','Code')],['poster',t('海报','Poster')],['video',t('视频','Video')],['pdf','arXiv']];
    const authors=p.authors.split(', ').map(a=>team.some(m=>m.english===a)?'<strong>'+a+'</strong>':a).join(', ');
    const venue=p.venue==='arXiv'?t('arXiv 预印本','arXiv preprint'):p.venue;
    return '<article class="paper"><div class="venue"><b>'+venue+'</b><span>'+p.year+'</span></div><div><h3><a target="_blank" rel="noopener" href="'+p.url+'">'+p.title+'</a></h3><p>'+authors+'</p><div class="resources">'+resources.filter(([key])=>p[key]).map(([key,name])=>external(p[key],name)).join('')+(p.figure?external('lab/figures/'+p.figure,t('图示','Figure')):'')+'</div></div></article>';
  }).join('')||'<p>'+t('没有匹配的成果，请尝试其他关键词。','No matches. Try another keyword.')+'</p>';
}
function render(){
  document.documentElement.lang=t('zh-CN','en');
  document.title='CV4RA | Computer Vision for Robot Automation';
  all('[data-zh]').forEach(el=>{el.dataset.en??=el.textContent;el.textContent=t(el.dataset.zh,el.dataset.en);});
  $('#gallery').ariaLabel=t('放大伯明翰街区三维点云','Enlarge Birmingham point cloud');
  $('#gallery img').alt=t('伯明翰街区三维点云','Birmingham 3D point cloud');
  $('#lang').ariaLabel=t('English','中文');
  $('#menu').ariaLabel=t('导航','Menu');
  $('#close').ariaLabel=t('关闭','Close');
  $('#search').placeholder=t('搜索标题、作者或期刊会议','Title, author or venue');
  $('#search').ariaLabel=t('搜索论文','Search publications');
  showPeople(); research(); showPapers(); activeNav();
}
function menu(open){$('#menu').setAttribute('aria-expanded',open);$('#nav').classList.toggle('open',open);}
function activeNav(){
  const links=all('nav a');
  let active=links.filter(a=>$(a.hash).getBoundingClientRect().top<=115).pop()||links[0];
  if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)active=links.at(-1);
  links.forEach(a=>a===active?a.setAttribute('aria-current','location'):a.removeAttribute('aria-current'));
}
$('#lang').onclick=()=>{
  en=!en;
  const url=new URL(location.href);
  en?url.searchParams.delete('lang'):url.searchParams.set('lang','zh');
  if(location.protocol!=='file:')history.replaceState(null,'',url);
  render();
};
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false);});
document.addEventListener('click',e=>{
  if(!e.target.closest('#menu')) menu(false);
  const el=e.target.closest('a,button');
  if(e.target===$('#profile')) $('#profile').close();
  if(!el)return;
  if(el.closest('#groups')){group=Number(el.dataset.key);showPeople();$('#groups [aria-pressed="true"]').focus({preventScroll:true});}
  if(el.matches('.photo'))showPicture(Number(el.dataset.photo));
  if(el.matches('.person'))openBio(team.find(p=>p.id===el.dataset.id));
  if(el.id==='close')$('#profile').close();
  if(el.closest('#types')){setFilter(el.dataset.key);$('#types [aria-pressed="true"]').focus({preventScroll:true});}
  if(el.id==='reset')setFilter('all');
  if(el.dataset.topic)setFilter('area'+el.dataset.topic);
});
$('#find').onclick=()=>{setFilter('all');$('#search').focus({preventScroll:true});};
$('#search').oninput=()=>{if(filter==='featured')filter='all';showPapers();};
window.addEventListener('scroll',activeNav,{passive:true});
window.addEventListener('resize',activeNav);
render();
