const $=id=>document.getElementById(id);let ready=false,stream=null;
function loadImage(src){$('photo').onload=()=>{$('photo').hidden=false;$('empty').hidden=true;ready=true;$('analyze').disabled=false;$('result').hidden=true;$('emptyResult').hidden=false};$('photo').src=src}
$('file').addEventListener('change',e=>{const f=e.target.files[0];if(f&&f.type.startsWith('image/'))loadImage(URL.createObjectURL(f))});
$('openCam').onclick=async()=>{try{stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment'}});$('video').srcObject=stream;$('camBox').hidden=false;$('openCam').disabled=true}catch(e){alert('Không mở được camera. Hãy cấp quyền hoặc tải ảnh lên.')}};
function stop(){if(stream)stream.getTracks().forEach(t=>t.stop());stream=null;$('camBox').hidden=true;$('openCam').disabled=false}
$('closeCam').onclick=stop;
$('capture').onclick=()=>{const v=$('video'),c=$('canvas');if(!v.videoWidth)return;c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);loadImage(c.toDataURL('image/png'));stop()};
function median(a){a.sort((x,y)=>x-y);return a[Math.floor(a.length/2)]||0}
function colorAtCenter(){const img=$('photo'),c=$('canvas'),x=c.getContext('2d',{willReadFrequently:true});c.width=120;c.height=120;x.drawImage(img,0,0,img.naturalWidth,img.naturalHeight,0,0,120,120);const d=x.getImageData(42,42,36,36).data,r=[],g=[],b=[];for(let i=0;i<d.length;i+=4){r.push(d[i]);g.push(d[i+1]);b.push(d[i+2])}return{r:median(r),g:median(g),b:median(b)}}
function toHex(c){return '#'+[c.r,c.g,c.b].map(v=>v.toString(16).padStart(2,'0')).join('').toUpperCase()}
function lab(c){const f=v=>{v/=255;return v>.04045?((v+.055)/1.055)**2.4:v/12.92};let r=f(c.r),g=f(c.g),b=f(c.b),x=(r*.4124+g*.3576+b*.1805)/.95047,y=r*.2126+g*.7152+b*.0722,z=(r*.0193+g*.1192+b*.9505)/1.08883;const q=v=>v>.008856?Math.cbrt(v):7.787*v+16/116;x=q(x);y=q(y);z=q(z);return[116*y-16,500*(x-y),200*(y-z)]}
function de(a,b){const x=lab(a),y=lab(b);return Math.hypot(x[0]-y[0],x[1]-y[1],x[2]-y[2])}
const refs=[
 {n:1,c:'#96506F'},{n:1,c:'#A94E68'},{n:1,c:'#B65370'},{n:1,c:'#C45A78'},
 {n:2,c:'#B9A6C9'},{n:2,c:'#A99CAF'},{n:2,c:'#8291B6'},{n:2,c:'#477FA8'},{n:2,c:'#397DBD'},{n:2,c:'#0074E0'},
 {n:3,c:'#286B46'},{n:3,c:'#386C48'},{n:3,c:'#57966B'},{n:3,c:'#D5B94A'},{n:3,c:'#E6D879'},{n:3,c:'#E5D47D'}
].map(v=>({n:v.n,c:{r:parseInt(v.c.slice(1,3),16),g:parseInt(v.c.slice(3,5),16),b:parseInt(v.c.slice(5,7),16)}}));
function showResult(c,source='Ảnh tag'){const best=refs.map(v=>({...v,d:de(c,v.c)})).sort((a,b)=>a.d-b.d)[0];let n=best.n,title,desc;
if(best.d>20){n=0;title='Chưa đủ cơ sở đánh giá';desc='Màu nhận diện nằm ngoài khoảng màu mẫu hiện tại. Hãy chụp lại tag trong ánh sáng đều và đặt tag chiếm phần lớn vùng ảnh.'}
else if(n===1){title='Tín hiệu màu thuộc Mức 1';desc='Màu gần nhóm tím hồng/hồng đỏ sậm – vùng màu tham chiếu ban đầu. Điều này không chứng minh thịt an toàn.'}
else if(n===2){title='Tín hiệu màu thuộc Mức 2';desc='Màu gần nhóm tím xám nhạt/xanh dương – tín hiệu thay đổi màu cần thận trọng. Chưa đủ để kết luận thịt đã hư.'}
else{title='Tín hiệu màu thuộc Mức 3';desc='Màu gần nhóm xanh lục sẫm/vàng nhạt – tín hiệu biến đổi mạnh. Không dùng màu tag đơn độc để kết luận tình trạng an toàn thực phẩm.'}
$('emptyResult').hidden=true;$('result').hidden=false;$('swatch').style.background=toHex(c);$('hex').textContent=toHex(c);$('rgb').textContent=`RGB ${c.r}, ${c.g}, ${c.b}`;$('status').className='status l'+n;$('level').textContent=n?'MỨC '+n:'CHƯA PHÂN LOẠI';$('title').textContent=title;$('desc').textContent=desc;$('metric').textContent=`${source} · Delta E gần nhất: ${best.d.toFixed(1)} (ngưỡng thử nghiệm: 20)`}
$('analyze').onclick=()=>{if(ready)showResult(colorAtCenter())};

// Bảng màu thử nghiệm: mô phỏng màu đầu vào, không thay thế ảnh tag thật.
const testColors=[['Mức 1','#A94E68'],['Mức 1','#C45A78'],['Mức 2','#8291B6'],['Mức 2','#0074E0'],['Mức 3','#286B46'],['Mức 3','#E6D879']];
const testBox=$('testColors');if(testBox){testColors.forEach(([label,hex])=>{const b=document.createElement('button');b.type='button';b.className='test-chip';b.innerHTML=`<i style=\"background:${hex}\"></i><span>${label}<small>${hex}</small></span>`;b.onclick=()=>showResult({r:parseInt(hex.slice(1,3),16),g:parseInt(hex.slice(3,5),16),b:parseInt(hex.slice(5,7),16)},'Màu mẫu mô phỏng');testBox.appendChild(b)})}
