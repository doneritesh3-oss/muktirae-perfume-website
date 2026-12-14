const stage=document.querySelector('#stage');
const status=document.querySelector('#stageStatus');
let renderer,scene,camera,controls,bottle,auto=true,THREE;
const setStatus=(s)=>{status.textContent=s};
function makeLabelTexture(){
  const tex = new THREE.TextureLoader().load('./assets/muktirae-brand-mark.png');
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}
function mesh(g,m,p,x=0,y=0,z=0){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);p.add(o);return o}
function createBottle(){bottle=new THREE.Group();const glass=new THREE.MeshPhysicalMaterial({color:0xf8e7df,roughness:.12,metalness:.05,transmission:.78,thickness:1.2,clearcoat:1,clearcoatRoughness:.08});const juice=new THREE.MeshPhysicalMaterial({color:0xc77e68,roughness:.2,transmission:.25,transparent:true,opacity:.82,clearcoat:1});const gold=new THREE.MeshStandardMaterial({color:0xc59a5e,metalness:.82,roughness:.2});const body=mesh(new THREE.BoxGeometry(2.25,2.65,1.08,8,8,8),glass,bottle,0,-.12,0);body.geometry.computeVertexNormals();
// inner perfume liquid
mesh(new THREE.BoxGeometry(2.05,2.22,.88),juice,bottle,0,-.28,0);
// polished shoulder and neck
mesh(new THREE.CylinderGeometry(.43,.48,.22,64),gold,bottle,0,1.28,0);mesh(new THREE.CylinderGeometry(.32,.32,.32,64),glass,bottle,0,1.52,0);
// cap with stepped gold bands
mesh(new THREE.CylinderGeometry(.49,.49,.58,64),gold,bottle,0,1.98,0);mesh(new THREE.CylinderGeometry(.51,.51,.08,64),new THREE.MeshStandardMaterial({color:0xe8c98e,metalness:.8,roughness:.16}),bottle,0,1.68,0);
// front label plane, facing camera
const labelMat=new THREE.MeshBasicMaterial({map:makeLabelTexture(),transparent:true,alphaTest:.025,side:THREE.DoubleSide,toneMapped:false});mesh(new THREE.PlaneGeometry(1.62,1.32),labelMat,bottle,0,-.12,.565);
// side glass glints
const shine=new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.22});mesh(new THREE.BoxGeometry(.035,2.15,.018),shine,bottle,-.94,-.12,.56);mesh(new THREE.BoxGeometry(.025,2.1,.018),shine,bottle,.94,-.12,.56);
// foot / weighted base
mesh(new THREE.BoxGeometry(2.1,.09,1),gold,bottle,0,-1.48,0);
scene.add(bottle)}
async function start(){try{setStatus('LOADING 3D BOTTLE…');THREE=await import('three');const {OrbitControls}=await import('three/addons/controls/OrbitControls.js');scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(34,stage.clientWidth/stage.clientHeight,.1,100);camera.position.set(4.5,2.5,7.8);renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(stage.clientWidth,stage.clientHeight);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;stage.appendChild(renderer.domElement);controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.dampingFactor=.055;controls.minDistance=4.7;controls.maxDistance=11;controls.target.set(0,.1,0);controls.maxPolarAngle=Math.PI*.78;
scene.add(new THREE.HemisphereLight(0xffffff,0x9b6870,2.4));const key=new THREE.DirectionalLight(0xffeadb,3.6);key.position.set(4,7,5);scene.add(key);const rim=new THREE.DirectionalLight(0xffffff,3);rim.position.set(-5,3,-4);scene.add(rim);const front=new THREE.PointLight(0xf3c6c0,32,12);front.position.set(-2,1,4);scene.add(front);createBottle();setStatus('3D EXPERIENCE READY');
const resize=()=>{if(!renderer)return;camera.aspect=stage.clientWidth/stage.clientHeight;camera.updateProjectionMatrix();renderer.setSize(stage.clientWidth,stage.clientHeight)};window.addEventListener('resize',resize);renderer.setAnimationLoop(()=>{if(auto)bottle.rotation.y+=.004;controls.update();renderer.render(scene,camera)});
}catch(err){console.error('3D failed:',err);setStatus('3D NEEDS INTERNET · SHOWING PREVIEW');}}
start();document.querySelector('#autoBtn').addEventListener('click',e=>{auto=!auto;e.currentTarget.classList.toggle('selected',auto);e.currentTarget.textContent=auto?'↻ AUTO ROTATE':'▶ AUTO ROTATE'});document.querySelector('#resetBtn').addEventListener('click',()=>{if(controls)controls.reset();if(bottle)bottle.rotation.set(0,0,0);auto=true;const b=document.querySelector('#autoBtn');b.classList.add('selected');b.textContent='↻ AUTO ROTATE'});

// Product interactions: size pricing, demo bag counter and wishlist.
let bagItems=0;
const sizeSelect=document.querySelector('#sizeSelect');
const productPrice=document.querySelector('#productPrice');
const priceFormat=value=>'₹'+Number(value).toLocaleString('en-IN');
if(sizeSelect){
 sizeSelect.addEventListener('change',()=>{
  const option=sizeSelect.selectedOptions[0];
  productPrice.textContent=priceFormat(option.dataset.price);
 });
}
document.querySelector('#addBtn').addEventListener('click',()=>{
 bagItems++;
 document.querySelector('#bagCount').textContent=bagItems;
 const size=sizeSelect?sizeSelect.value:'50';
 document.querySelector('#bagMsg').textContent=`Added ${size} ml Muktirae Bloom to your demo bag · ${bagItems} item(s).`;
});
document.querySelector('#wishBtn').addEventListener('click',e=>{
 const saved=e.currentTarget.getAttribute('aria-pressed')!=='true';
 e.currentTarget.setAttribute('aria-pressed',String(saved));
 e.currentTarget.classList.toggle('saved',saved);
 e.currentTarget.textContent=saved?'♥ SAVED TO WISHLIST':'♡ SAVE TO WISHLIST';
});
const moodCopy={
 soft:['YOUR MOOD: SOFT & ROMANTIC','Try a floral signature with rose, jasmine and a gentle musk finish.'],
 fresh:['YOUR MOOD: FRESH & RADIANT','Look for sparkling citrus, green notes and airy white florals.'],
 warm:['YOUR MOOD: WARM & CAPTIVATING','Explore amber, vanilla and smooth woods for a deeper evening trail.']
};
document.querySelectorAll('.mood').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('.mood').forEach(item=>item.classList.remove('active'));
 button.classList.add('active');
 const copy=moodCopy[button.dataset.mood];
 document.querySelector('#recommendation').innerHTML=`<b>${copy[0]}</b><span>${copy[1]}</span>`;
}));
