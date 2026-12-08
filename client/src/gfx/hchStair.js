import * as THREE from 'three';
import horsePrint from '../../assets/art/ma-dao.webp';

export function addHchStair(root, spec) {
  if (!spec) return;
  const {cx, cz, inner, outer, steps, rise, turns} = spec;
  const tread = new THREE.MeshStandardMaterial({color:0x967654, roughness:0.65});
  const steel = new THREE.MeshStandardMaterial({color:0x394e62, metalness:0.45, roughness:0.48});
  const count = steps*turns, angle = 2*Math.PI/steps;
  function post(a,b,r) {
    const delta = b.clone().sub(a);
    const mesh = new THREE.Mesh(new THREE.CylinderGeometry(r,r,delta.length(),8),steel);
    mesh.position.copy(a).addScaledVector(delta,0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());
    root.add(mesh);
  }
  const point = (r,a,y)=>new THREE.Vector3(cx+r*Math.sin(a),y,cz+r*Math.cos(a));
  post(point(0,0,0), point(0,0,count*rise+1),0.17);
  for (let i=0;i<count;i++) {
    const a=i*angle, b=(i+1)*angle, y=(i+1)*rise;
    const shape=new THREE.Shape();
    for(const [r,t] of [[inner,a],[outer,a],[outer,(a+b)/2],[outer,b],[inner,b]]) {
      const x=r*Math.sin(t), z=-r*Math.cos(t);
      if (!shape.curves.length && r===inner && t===a) shape.moveTo(x,z);
      else shape.lineTo(x,z);
    }
    shape.closePath();
    const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(shape,{depth:0.14,bevelEnabled:false}),tread);
    mesh.rotation.x=-Math.PI/2;
    mesh.position.set(cx,y-0.14,cz);
    mesh.castShadow=mesh.receiveShadow=true;
    root.add(mesh);
    post(point(0,a,y-.10),point(inner+.15,a,y-.10),.065);
    // Keep an opening in the handrail wherever the spiral meets a landing.
    if(i%steps>0 && i%steps<steps-1) {
      post(point(outer-.06,a,y),point(outer-.06,a,y+.91),.025);
      post(point(outer-.06,a,y+.91),point(outer-.06,b,y+.91+rise),.042);
    }
  }
  const texture=new THREE.TextureLoader().load(horsePrint);
  texture.colorSpace=THREE.SRGBColorSpace;
  const painting=new THREE.Mesh(new THREE.PlaneGeometry(3.6,1.2),
    new THREE.MeshBasicMaterial({map:texture}));
  painting.position.set(5.1,1.77,-11.73);
  const frame=new THREE.Mesh(new THREE.BoxGeometry(3.74,1.34,.08),steel);
  frame.position.copy(painting.position); frame.position.z-=.05;
  root.add(frame,painting);
}
