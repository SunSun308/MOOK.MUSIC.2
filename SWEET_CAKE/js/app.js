// Sweet Cake: เมนู 30 รายการ + ตะกร้าและคำนวณเงินทอน
const imagePool = [
  "photo-1565958011703-44f9829ba187",
  "photo-1578985545062-69928b1d9587",
  "photo-1533134242443-d4fd215305ad",
  "photo-1606313564200-e75d5e30476c",
  "photo-1571877227200-a0d98ea607e9",
  "photo-1464349095431-e9a21285b5f3",
  "photo-1524351199678-941a58a3df50",
  "photo-1555507036-ab1f4038808a",
  "photo-1488477181946-6428a0291777",
  "photo-1486427944299-d1955d23e34d",
  "photo-1509365465985-25d11c17e812",
  "photo-1571115177098-24ec42ed204d",
  "photo-1562777717-dc6984f65a63",
  "photo-1586985289688-ca3cf47d3e6e",
  "photo-1557925923-cd4648e6a7e8",
  "photo-1563729784474-d77dbb933a9e",
  "photo-1576618148400-f54bed99fcfd",
  "photo-1519869325930-281384150729",
  "photo-1542826438-bd32f43d626f",
  "photo-1562440499-64c9a111f713",
  "photo-1499636136210-6f4ee915583e",
  "photo-1509440159596-0249088772ff",
  "photo-1501436513145-30f24e19fcc4",
  "photo-1517433670267-08bbd4be890f",
  "photo-1519915028121-7d3463d5b1ff",
  "photo-1550617931-e17a7b70dce2",
  "photo-1558961363-fa8fdf82db35",
  "photo-1562376552-0d160a2f238d",
  "photo-1574085733277-851d9d856a3a",
  "photo-1587241321921-91a834d6d191"
];
const menu = [
 ["สตรอว์เบอร์รีชอร์ตเค้ก","ครีมนุ่มละมุนกับสตรอว์เบอร์รีสด",125,"cake",0,"ขายดี"],
 ["บลูเบอร์รีชีสเค้ก","ชีสเค้กเนื้อแน่น ราดซอสบลูเบอร์รี",145,"cheese",2],
 ["ช็อกโกแลตฟัดจ์","เข้มข้นด้วยช็อกโกแลตแท้",135,"chocolate",3,"ใหม่"],
 ["มัทฉะโรลเค้ก","ชาเขียวหอมละมุน ไส้ครีมสด",110,"roll",4],
 ["เลมอนชีสเค้ก","เปรี้ยวหวานสดชื่น หอมเลมอน",140,"cheese",6],
 ["เค้กวานิลลามินิมอล","เนื้อเค้กนุ่ม ตกแต่งเรียบง่าย",120,"cake",5],
 ["เค้กมะพร้าวอ่อน","ครีมมะพร้าวหอมมัน เนื้อนุ่ม",135,"cake",8],
 ["เค้กส้มหน้านิ่ม","ซอสส้มรสเปรี้ยวหวาน",115,"fruit",9],
 ["เค้กเรดเวลเวท","เนื้อเค้กสีแดงกับครีมชีส",150,"cake",10],
 ["เค้กกาแฟ","หอมกาแฟเข้มข้น ตัดกับครีมนุ่ม",130,"cake",11],
 ["โอรีโอชีสเค้ก","ชีสเค้กผสมโอรีโอกรุบกรอบ",150,"cheese",12],
 ["นิวยอร์กชีสเค้ก","ชีสเค้กสไตล์นิวยอร์กเนื้อเนียน",155,"cheese",13],
 ["บาสก์ชีสเค้ก","หน้าไหม้หอม เนื้อในละมุน",160,"cheese",14],
 ["ชีสเค้กชาไทย","หอมชาไทย รสเข้มข้น",145,"cheese",2],
 ["ชีสเค้กมัทฉะ","ชาเขียวเข้ากับครีมชีส",155,"cheese",4],
 ["โรลเค้กสตรอว์เบอร์รี","โรลวานิลลาไส้ครีมและผลไม้",115,"roll",0],
 ["โรลเค้กช็อกโกแลต","โรลโกโก้ไส้ครีมสด",115,"roll",3],
 ["โรลเค้กบลูเบอร์รี","ครีมสดและซอสบลูเบอร์รี",120,"roll",2],
 ["โรลเค้กวานิลลา","วานิลลาหอมละมุน เนื้อเบา",100,"roll",5],
 ["โรลเค้กกาแฟ","ครีมกาแฟหอมเข้มในเนื้อนุ่ม",115,"roll",11],
 ["ช็อกโกแลตลาวา","เค้กช็อกโกแลตไส้เยิ้ม",145,"chocolate",3],
 ["เค้กช็อกโกแลตหน้านิ่ม","โกโก้เข้มข้น เนื้อเค้กนุ่ม",125,"chocolate",10],
 ["เค้กช็อกโกแลตมูส","มูสช็อกโกแลตเนียนละเอียด",155,"chocolate",12],
 ["เค้กกล้วยหอม","กล้วยหอมสุก หวานกำลังดี",85,"cake",8],
 ["เค้กแครอท","แครอทและถั่วหอม ๆ พร้อมครีมชีส",130,"cake",13],
 ["เค้กพีช","พีชฉ่ำ ๆ กับครีมสด",145,"fruit",9],
 ["เค้กองุ่น","องุ่นสดท็อปบนครีมนุ่ม",150,"fruit",6],
 ["เค้กมะม่วง","มะม่วงสุกหวานหอม",140,"fruit",0],
 ["เค้กผลไม้รวม","ผลไม้สดหลากชนิด",155,"fruit",14],
 ["เค้กสับปะรด","สับปะรดหอมหวานอมเปรี้ยว",120,"fruit",10]
];
const categoryNames = {cake:"เค้ก",cheese:"ชีสเค้ก",roll:"โรลเค้ก",chocolate:"ช็อกโกแลต",fruit:"ผลไม้"};
const grid = document.getElementById("productGrid");
grid.innerHTML = menu.map((p,i)=>`
  <article class="product-card" data-category="${p[3]}" data-name="${p[0]}" data-price="${p[2]}">
    <div class="product-image">
      <img src="https://images.unsplash.com/${imagePool[i]}?auto=format&fit=crop&w=700&q=80" alt="${p[0]}" loading="lazy">
      ${p[5] ? `<span class="tag ${p[5]==="ใหม่"?"new":""}">${p[5]}</span>`:""}
      <button class="heart" aria-label="ถูกใจ">♡</button>
    </div>
    <div class="product-info"><div><h3>${p[0]}</h3><p>${p[1]}</p></div>
      <div class="product-bottom"><b>฿${p[2].toLocaleString("th-TH")}</b><button class="add-btn">+ เพิ่ม</button></div>
    </div>
  </article>`).join("");

const products = [...document.querySelectorAll(".product-card")];
const filters = document.querySelectorAll(".filter");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(x => x.classList.remove("active"));
  btn.classList.add("active");
  const category = btn.dataset.category;
  products.forEach(card => card.style.display = category === "all" || card.dataset.category === category ? "" : "none");
}));
document.querySelectorAll(".heart").forEach(btn => btn.addEventListener("click", () => {
  btn.classList.toggle("liked"); btn.textContent = btn.classList.contains("liked") ? "♥" : "♡";
}));

let cart = [];
const panel = document.getElementById("cartPanel");
const overlay = document.getElementById("overlay");
const checkoutModal = document.getElementById("checkoutModal");
const openCart = () => {panel.classList.add("open");overlay.classList.add("show");panel.setAttribute("aria-hidden","false");};
const closeCart = () => {panel.classList.remove("open");overlay.classList.remove("show");panel.setAttribute("aria-hidden","true");};
document.getElementById("cartButton").addEventListener("click",openCart);
document.getElementById("closeCart").addEventListener("click",closeCart);
overlay.addEventListener("click",()=>{closeCart();closeCheckout();});
document.querySelectorAll(".add-btn").forEach(btn=>btn.addEventListener("click",()=>{
  const card=btn.closest(".product-card"),name=card.dataset.name,price=Number(card.dataset.price);
  const found=cart.find(item=>item.name===name);
  if(found)found.qty++;else cart.push({name,price,qty:1});
  renderCart();btn.textContent="เพิ่มแล้ว ✓";setTimeout(()=>btn.textContent="+ เพิ่ม",800);
}));
function money(n){return "฿"+Number(n).toLocaleString("th-TH",{maximumFractionDigits:2});}
function total(){return cart.reduce((sum,item)=>sum+item.price*item.qty,0);}
function renderCart(){
  document.getElementById("cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0);
  document.getElementById("cartItems").innerHTML=cart.length?cart.map((item,index)=>`
    <div class="cart-row"><div><b>${item.name}</b><small>${money(item.price)} × ${item.qty}</small>
    <div class="qty-controls"><button data-minus="${index}">−</button><span>${item.qty}</span><button data-plus="${index}">+</button></div></div>
    <div><b>${money(item.price*item.qty)}</b><button data-remove="${index}">ลบ</button></div></div>`).join(""):'<p class="empty-cart">ยังไม่มีสินค้าในตะกร้า</p>';
  document.getElementById("cartTotal").textContent=money(total());
  document.querySelectorAll("[data-remove]").forEach(b=>b.addEventListener("click",()=>{cart.splice(+b.dataset.remove,1);renderCart();}));
  document.querySelectorAll("[data-minus]").forEach(b=>b.addEventListener("click",()=>{const i=cart[+b.dataset.minus];i.qty--;if(i.qty<=0)cart.splice(+b.dataset.minus,1);renderCart();}));
  document.querySelectorAll("[data-plus]").forEach(b=>b.addEventListener("click",()=>{cart[+b.dataset.plus].qty++;renderCart();}));
}
function openCheckout(){
  if(!cart.length){alert("กรุณาเลือกสินค้าใส่ตะกร้าก่อน");return;}
  closeCart();
  document.getElementById("checkoutSummary").innerHTML=cart.map(i=>`<div class="summary-row"><span>${i.name} × ${i.qty}</span><b>${money(i.price*i.qty)}</b></div>`).join("");
  document.getElementById("checkoutGrand").textContent=money(total());
  document.getElementById("qrAmount").textContent=money(total());
  document.getElementById("customerName").value="";
  document.getElementById("customerPhone").value="";
  document.getElementById("customerAddress").value="";
  document.getElementById("deliveryNote").value="";
  document.getElementById("paymentSlip").value="";
  document.querySelector('input[name="paymentMethod"][value="promptpay"]').checked=true;
  togglePayment();
  checkoutModal.classList.add("show");checkoutModal.setAttribute("aria-hidden","false");overlay.classList.add("show");
}
function closeCheckout(){checkoutModal.classList.remove("show");checkoutModal.setAttribute("aria-hidden","true");}
function togglePayment(){
  const method=document.querySelector('input[name="paymentMethod"]:checked').value;
  document.getElementById("qrPayment").hidden=method!=="promptpay";
  document.getElementById("codNote").hidden=method!=="cod";
}
document.querySelectorAll('input[name="paymentMethod"]').forEach(r=>r.addEventListener("change",togglePayment));
document.getElementById("checkout").addEventListener("click",openCheckout);
document.getElementById("closeCheckout").addEventListener("click",()=>{closeCheckout();overlay.classList.remove("show");});
document.getElementById("confirmOrder").addEventListener("click",()=>{
  const customer=document.getElementById("customerName").value.trim();
  const phone=document.getElementById("customerPhone").value.trim();
  const address=document.getElementById("customerAddress").value.trim();
  const note=document.getElementById("deliveryNote").value.trim();
  const method=document.querySelector('input[name="paymentMethod"]:checked').value;
  if(!customer||!phone||!address){alert("กรุณากรอกชื่อ เบอร์โทรศัพท์ และที่อยู่จัดส่งให้ครบ");return;}
  if(!/^0[0-9\- ]{8,13}$/.test(phone)){alert("กรุณาตรวจสอบเบอร์โทรศัพท์");return;}
  if(method==="promptpay" && !confirm("ยืนยันว่าคุณได้สแกน QR และตรวจสอบชื่อผู้รับเงิน/ยอดโอนแล้วใช่หรือไม่?")) return;
  // บันทึกราคาต่อหน่วยและจำนวน ณ เวลาที่กดสั่งซื้อ ป้องกันราคาเปลี่ยนตามเมนูภายหลัง
  const orderNo="SC"+Date.now().toString().slice(-8);
  const frozenItems=cart.map(x=>({name:x.name,unitPrice:Number(x.price),qty:Number(x.qty),lineTotal:Number(x.price)*Number(x.qty)}));
  const frozenTotal=frozenItems.reduce((sum,x)=>sum+x.lineTotal,0);
  const order={orderNo,customer,phone,address,note,method,items:frozenItems,total:frozenTotal,
    status:method==="cod"?"รอจัดส่ง (เก็บเงินปลายทาง)":"รอตรวจสอบการโอน",createdAt:new Date().toLocaleString("th-TH"),messages:[]};
  const orders=JSON.parse(localStorage.getItem("sweetCakeOrders")||"[]");
  orders.unshift(order);localStorage.setItem("sweetCakeOrders",JSON.stringify(orders));
  lastCustomerOrder=orderNo;
  cart=[];renderCart();closeCheckout();overlay.classList.remove("show");
  showReceipt(order);
});
document.getElementById("menuToggle").addEventListener("click",()=>document.getElementById("nav").classList.toggle("show"));
document.querySelectorAll("#nav a").forEach(a=>a.addEventListener("click",()=>document.getElementById("nav").classList.remove("show")));

// รูปภาพสำรองเมื่อ URL รูปเดิมโหลดไม่สำเร็จ
document.querySelectorAll("img").forEach(img=>{
  img.addEventListener("error",()=>{
    if(img.dataset.fallbackDone)return;
    img.dataset.fallbackDone="1";
    img.style.display="none";
    const holder=img.parentElement;
    if(holder){holder.classList.add("image-unavailable");holder.setAttribute("aria-label","ภาพเมนูนี้ไม่พร้อมใช้งาน");}
  });
});

let lastCustomerOrder=localStorage.getItem("sweetCakeLastOrder")||"";
function safeText(v){return String(v??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function showReceipt(o){
 localStorage.setItem("sweetCakeLastOrder",o.orderNo);lastCustomerOrder=o.orderNo;
 const rows=o.items.map(i=>`<tr><td>${safeText(i.name)}</td><td>${i.qty}</td><td>${money(i.unitPrice??i.price)}</td><td>${money(i.lineTotal??(i.price*i.qty))}</td></tr>`).join("");
 document.getElementById("receiptContent").innerHTML=`<div class="receipt-print"><h2>🍰 SWEET CAKE</h2><p>ใบเสร็จรับคำสั่งซื้อ</p><hr><p>เลขที่: ${o.orderNo}</p><p>วันที่: ${o.createdAt}</p><p>ลูกค้า: ${safeText(o.customer)}</p><p>โทร: ${safeText(o.phone)}</p><p>ที่อยู่: ${safeText(o.address)}</p><table><thead><tr><th>รายการ</th><th>จำนวน</th><th>ราคา/ชิ้น</th><th>รวม</th></tr></thead><tbody>${rows}</tbody></table><h3>ยอดรวม ${money(o.total)}</h3><p>วิธีชำระ: ${o.method==="cod"?"เก็บเงินปลายทาง":"PromptPay (รอตรวจสอบ)"}</p><p>สถานะ: ${safeText(o.status)}</p><p>ขอบคุณที่อุดหนุน Sweet Cake ♡</p></div>`;
 document.getElementById("receiptModal").hidden=false;
 document.getElementById("customerChatOrder").textContent="คำสั่งซื้อ: "+o.orderNo;
 renderCustomerChat();
}
document.getElementById("printReceipt").addEventListener("click",()=>{
 const content=document.getElementById("receiptContent").innerHTML;
 const w=window.open("","_blank","width=800,height=700");
 if(!w){alert("กรุณาอนุญาต Pop-up เพื่อพิมพ์ใบเสร็จ");return;}
 w.document.write(`<!doctype html><html lang="th"><meta charset="utf-8"><title>ใบเสร็จ Sweet Cake</title><style>body{font-family:Arial,sans-serif;padding:30px;color:#382b2d}h2{text-align:center;color:#b66b80}table{width:100%;border-collapse:collapse;margin-top:20px}th,td{border-bottom:1px solid #ddd;padding:9px;text-align:left}h3{text-align:right}@media print{button{display:none}}</style><body>${content}<script>window.onload=()=>window.print()<\/script></body></html>`);
 w.document.close();
});
document.getElementById("closeReceipt").addEventListener("click",()=>document.getElementById("receiptModal").hidden=true);
document.getElementById("receiptDone").addEventListener("click",()=>document.getElementById("receiptModal").hidden=true);
document.getElementById("openCustomerChat").addEventListener("click",()=>{
 document.getElementById("customerChat").hidden=false;
 if(!lastCustomerOrder)lastCustomerOrder=localStorage.getItem("sweetCakeLastOrder")||"";
 renderCustomerChat();
});
document.getElementById("closeCustomerChat").addEventListener("click",()=>document.getElementById("customerChat").hidden=true);
function renderCustomerChat(){
 const box=document.getElementById("customerChatMessages");
 if(!lastCustomerOrder){box.innerHTML="<p>กรุณาสั่งซื้อสินค้าเพื่อเริ่มแชทกับร้าน</p>";return;}
 const o=JSON.parse(localStorage.getItem("sweetCakeOrders")||"[]").find(x=>x.orderNo===lastCustomerOrder);
 if(!o){box.innerHTML="<p>ไม่พบคำสั่งซื้อ กรุณาสั่งซื้อใหม่</p>";return;}
 document.getElementById("customerChatOrder").textContent="คำสั่งซื้อ: "+o.orderNo;
 box.innerHTML=(o.messages||[]).map(m=>`<div class="chat-bubble ${m.from==="customer"?"mine":"theirs"}"><small>${m.from==="customer"?"คุณ":"ร้านค้า"} · ${m.time}</small><div>${safeText(m.text)}</div></div>`).join("");
 box.scrollTop=box.scrollHeight;
}
document.getElementById("sendCustomerChat").addEventListener("click",()=>{
 const input=document.getElementById("customerChatInput"),msg=input.value.trim();if(!msg)return;
 const orders=JSON.parse(localStorage.getItem("sweetCakeOrders")||"[]"),o=orders.find(x=>x.orderNo===lastCustomerOrder);
 if(!o){alert("ยังไม่มีคำสั่งซื้อสำหรับแชท");return;}
 o.messages=o.messages||[];o.messages.push({from:"customer",text:msg,time:new Date().toLocaleString("th-TH")});
 localStorage.setItem("sweetCakeOrders",JSON.stringify(orders));input.value="";renderCustomerChat();
});
