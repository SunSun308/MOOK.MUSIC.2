const PASS="1234";
const login=document.getElementById("adminLogin"),dash=document.getElementById("adminDashboard");
document.getElementById("adminLoginBtn").addEventListener("click",()=>{
 if(document.getElementById("adminPassword").value!==PASS){alert("รหัสผ่านไม่ถูกต้อง");return;}
 login.hidden=true;dash.hidden=false;renderOrders();
});
document.getElementById("logoutBtn").addEventListener("click",()=>{dash.hidden=true;login.hidden=false;document.getElementById("adminPassword").value="";});
let activeFilter="all";
document.querySelectorAll("[data-admin-filter]").forEach(b=>b.addEventListener("click",()=>{
 document.querySelectorAll("[data-admin-filter]").forEach(x=>x.classList.remove("active"));b.classList.add("active");activeFilter=b.dataset.adminFilter;renderOrders();
}));
function getOrders(){return JSON.parse(localStorage.getItem("sweetCakeOrders")||"[]");}
function saveOrders(a){localStorage.setItem("sweetCakeOrders",JSON.stringify(a));}
function baht(n){return "฿"+Number(n).toLocaleString("th-TH");}
function renderOrders(){
 const all=getOrders(), done=o=>o.status==="จัดส่งแล้ว"||o.status==="เสร็จสิ้น";
 document.getElementById("orderCount").textContent=all.length;
 document.getElementById("salesTotal").textContent=baht(all.reduce((s,o)=>s+o.total,0));
 document.getElementById("pendingCount").textContent=all.filter(o=>!done(o)).length;
 const rows=all.filter(o=>activeFilter==="all"||(activeFilter==="done"?done(o):!done(o)));
 document.getElementById("adminOrders").innerHTML=rows.length?rows.map(o=>`
 <article class="admin-order"><div class="admin-order-head"><b>${o.orderNo}</b><span>${o.createdAt}</span></div>
 <p><b>${o.customer}</b> · ${o.phone}</p><p>${o.address}</p>${o.note?`<p>หมายเหตุ: ${o.note}</p>`:""}
 <div class="admin-items">${o.items.map(i=>`${i.name} × ${i.qty}`).join("<br>")}</div>
 <div class="admin-order-foot"><span>${o.method==="cod"?"เก็บเงินปลายทาง":"PromptPay"} · <b>${baht(o.total)}</b></span>
 <select data-status="${o.orderNo}"><option ${o.status.includes("รอ")?"selected":""}>${o.status}</option><option>กำลังเตรียมสินค้า</option><option>กำลังจัดส่ง</option><option>จัดส่งแล้ว</option><option>เสร็จสิ้น</option><option>ยกเลิก</option></select>
 <button class="chat-order-btn" data-chat="${o.orderNo}">💬 แชทลูกค้า</button><button class="receipt-order-btn" data-receipt="${o.orderNo}">ใบเสร็จ / PDF</button><button class="delete-order" data-delete="${o.orderNo}">ลบ</button></div></article>`).join(""):'<p class="empty-cart">ยังไม่มีคำสั่งซื้อในรายการนี้</p>';
 document.querySelectorAll("[data-status]").forEach(s=>s.addEventListener("change",()=>{const a=getOrders(),o=a.find(x=>x.orderNo===s.dataset.status);if(o){o.status=s.value;saveOrders(a);renderOrders();}}));
 document.querySelectorAll("[data-delete]").forEach(b=>b.addEventListener("click",()=>{if(confirm("ลบคำสั่งซื้อนี้หรือไม่?")){saveOrders(getOrders().filter(o=>o.orderNo!==b.dataset.delete));renderOrders();}}));
 document.querySelectorAll("[data-chat]").forEach(b=>b.addEventListener("click",()=>openAdminChat(b.dataset.chat)));
 document.querySelectorAll("[data-receipt]").forEach(b=>b.addEventListener("click",()=>printAdminReceipt(b.dataset.receipt)));
}
document.getElementById("exportOrders").addEventListener("click",()=>{
 const rows=getOrders();if(!rows.length){alert("ยังไม่มีคำสั่งซื้อ");return;}
 const csv=[["เลขที่","วันที่","ลูกค้า","โทรศัพท์","ที่อยู่","สินค้า","ยอดรวม","วิธีชำระ","สถานะ"],...rows.map(o=>[o.orderNo,o.createdAt,o.customer,o.phone,o.address,o.items.map(i=>`${i.name} x${i.qty}`).join("; "),o.total,o.method,o.status])];
 const content="\\uFEFF"+csv.map(r=>r.map(v=>'"'+String(v??"").replaceAll('"','""')+'"').join(",")).join("\\n");
 const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([content],{type:"text/csv;charset=utf-8"}));a.download="sweet-cake-orders.csv";a.click();URL.revokeObjectURL(a.href);
});

let activeChatOrder="";
function openAdminChat(orderNo){
 activeChatOrder=orderNo;document.getElementById("adminChatTitle").textContent="แชทลูกค้า · "+orderNo;
 document.getElementById("adminChatModal").hidden=false;renderAdminChat();
}
function renderAdminChat(){
 const o=getOrders().find(x=>x.orderNo===activeChatOrder);if(!o)return;
 const box=document.getElementById("adminChatMessages");
 box.innerHTML=(o.messages||[]).map(m=>`<div class="chat-bubble ${m.from==="admin"?"mine":"theirs"}"><small>${m.from==="admin"?"แอดมิน":"ลูกค้า"} · ${m.time}</small><div>${String(m.text).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}</div></div>`).join("");
 box.scrollTop=box.scrollHeight;
}
document.getElementById("closeAdminChat").addEventListener("click",()=>document.getElementById("adminChatModal").hidden=true);
document.getElementById("sendAdminChat").addEventListener("click",()=>{
 const input=document.getElementById("adminChatInput"),textMsg=input.value.trim();if(!textMsg)return;
 const all=getOrders(),o=all.find(x=>x.orderNo===activeChatOrder);if(!o)return;
 o.messages=o.messages||[];o.messages.push({from:"admin",text:textMsg,time:new Date().toLocaleString("th-TH")});
 saveOrders(all);input.value="";renderAdminChat();
});
function printAdminReceipt(orderNo){
 const o=getOrders().find(x=>x.orderNo===orderNo);if(!o)return;
 const lines=o.items.map(i=>`<tr><td>${i.name}</td><td>${i.qty}</td><td>${baht(i.unitPrice??i.price)}</td><td>${baht(i.lineTotal??((i.unitPrice??i.price)*i.qty))}</td></tr>`).join("");
 const html=`<h2>🍰 SWEET CAKE</h2><h3>ใบเสร็จ / ใบสรุปคำสั่งซื้อ</h3><p>เลขที่: ${o.orderNo}</p><p>วันที่: ${o.createdAt}</p><p>ลูกค้า: ${o.customer}</p><p>โทร: ${o.phone}</p><p>ที่อยู่: ${o.address}</p><table><tr><th>รายการ</th><th>จำนวน</th><th>ราคา/ชิ้น</th><th>รวม</th></tr>${lines}</table><h3>ยอดรวม ${baht(o.total)}</h3><p>ชำระ: ${o.method==="cod"?"เก็บเงินปลายทาง":"PromptPay"}</p><p>สถานะ: ${o.status}</p>`;
 const w=window.open("","_blank","width=850,height=700");if(!w){alert("กรุณาอนุญาต Pop-up เพื่อพิมพ์ใบเสร็จ");return;}
 w.document.write(`<!doctype html><html lang="th"><meta charset="utf-8"><title>ใบเสร็จ ${o.orderNo}</title><style>body{font-family:Arial,sans-serif;padding:32px;color:#332}h2{text-align:center;color:#b66b80}table{width:100%;border-collapse:collapse;margin:20px 0}td,th{border-bottom:1px solid #ddd;text-align:left;padding:9px}h3:last-of-type{text-align:right}</style><body>${html}<script>window.onload=()=>window.print()<\/script></body></html>`);w.document.close();
}
