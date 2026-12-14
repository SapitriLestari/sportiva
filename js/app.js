/* SPORTIVA - Inventory & Sales Management
   Penyimpanan data menggunakan LocalStorage browser.
   Data contoh dapat diubah atau dihapus melalui halaman Data Produk.
*/
const STORAGE_KEYS={products:"sportiva_products_v1",sales:"sportiva_sales_v1"};
const seedProducts=[
 {id:"PRD001",name:"Sepatu Running Aero",category:"Sepatu",price:425000,stock:12,emoji:"👟"},
 {id:"PRD002",name:"Jersey Sport Pro",category:"Pakaian",price:185000,stock:4,emoji:"👕"},
 {id:"PRD003",name:"Bola Basket Street",category:"Peralatan",price:275000,stock:8,emoji:"🏀"},
 {id:"PRD004",name:"Raket Badminton",category:"Peralatan",price:350000,stock:3,emoji:"🏸"},
 {id:"PRD005",name:"Botol Minum Active",category:"Aksesori",price:85000,stock:25,emoji:"🥤"},
 {id:"PRD006",name:"Tas Gym Flex",category:"Aksesori",price:210000,stock:9,emoji:"🎒"},
 {id:"PRD007",name:"Celana Training",category:"Pakaian",price:145000,stock:15,emoji:"🩳"}
];
function readData(key,fallback){try{const raw=localStorage.getItem(key);return raw?JSON.parse(raw):fallback;}catch(error){console.error("Gagal membaca data:",error);return fallback;}}
function saveData(key,data){localStorage.setItem(key,JSON.stringify(data));}
function getProducts(){const data=readData(STORAGE_KEYS.products,null);if(data===null){saveData(STORAGE_KEYS.products,seedProducts);return [...seedProducts];}return data;}
function getSales(){return readData(STORAGE_KEYS.sales,[]);}
function money(value){return new Intl.NumberFormat("id-ID",{style:"currency",currency:"IDR",maximumFractionDigits:0}).format(Number(value)||0);}
function escapeHTML(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[char]));}
function setDateLabel(){const el=document.getElementById("todayLabel");if(el)el.textContent=new Intl.DateTimeFormat("id-ID",{weekday:"long",day:"numeric",month:"long",year:"numeric"}).format(new Date());}
function setupNavigation(){const toggle=document.getElementById("menuToggle"),side=document.getElementById("sidebar");if(toggle&&side)toggle.addEventListener("click",()=>side.classList.toggle("open"));}
document.addEventListener("DOMContentLoaded",setupNavigation);

function renderDashboard(){
 const products=getProducts(),sales=getSales();
 document.getElementById("totalProducts").textContent=products.length;
 document.getElementById("totalStock").textContent=products.reduce((sum,p)=>sum+Number(p.stock),0);
 document.getElementById("totalTransactions").textContent=sales.length;
 document.getElementById("totalRevenue").textContent=money(sales.reduce((sum,s)=>sum+s.total,0));
 const low=products.filter(p=>p.stock<=5);document.getElementById("lowStockCount").textContent=low.length;
 document.getElementById("lowStockList").innerHTML=low.length?low.slice(0,4).map(p=>`<div class="compact-item"><div class="product-thumb">${p.emoji||"📦"}</div><div><b>${escapeHTML(p.name)}</b><small>${escapeHTML(p.category)}</small></div><span class="stock-warning">${p.stock} tersisa</span></div>`).join(""):'<div class="empty-state">Semua stok dalam kondisi aman ♡</div>';
 const sorted=[...sales].sort((a,b)=>new Date(b.date)-new Date(a.date)).slice(0,5);
 document.getElementById("recentTransactions").innerHTML=sorted.length?sorted.map(s=>`<tr><td class="id-text">${escapeHTML(s.id)}</td><td>${escapeHTML(s.customer)}</td><td>${formatDate(s.date)}</td><td><b>${money(s.total)}</b></td><td><span class="status">Selesai</span></td></tr>`).join(""):'<tr><td colspan="5" class="empty-row">Belum ada transaksi. Yuk, catat penjualan pertamamu!</td></tr>';
 renderChart(sales);
}
function renderChart(sales){
 const container=document.getElementById("salesChart");if(!container)return;
 const months=Array.from({length:7},(_,i)=>{const d=new Date();d.setMonth(d.getMonth()-(6-i));return {month:d.getMonth(),year:d.getFullYear(),value:0};});
 sales.forEach(s=>{const d=new Date(s.date);const found=months.find(m=>m.month===d.getMonth()&&m.year===d.getFullYear());if(found)found.value+=s.total;});
 const max=Math.max(...months.map(m=>m.value),1);
 container.innerHTML=months.map(m=>`<div class="bar-col"><div class="bar" title="${money(m.value)}" style="height:${Math.max(4,(m.value/max)*100)}%"></div></div>`).join("");
}
function formatDate(date){return new Intl.DateTimeFormat("id-ID",{day:"2-digit",month:"short",year:"numeric"}).format(new Date(date));}

function renderProducts(){
 const products=getProducts();document.getElementById("productCount").textContent=products.length;document.getElementById("productStock").textContent=products.reduce((s,p)=>s+Number(p.stock),0);document.getElementById("productLow").textContent=products.filter(p=>p.stock<=5).length;
 const search=(document.getElementById("productSearch").value||"").toLowerCase(),category=document.getElementById("categoryFilter").value;
 const filtered=products.filter(p=>(p.name.toLowerCase().includes(search)||p.id.toLowerCase().includes(search))&&(!category||p.category===category));
 document.getElementById("productTable").innerHTML=filtered.length?filtered.map(p=>`<tr><td><div class="product-name"><div class="product-thumb">${p.emoji||"📦"}</div><div><b>${escapeHTML(p.name)}</b><small>${escapeHTML(p.id)}</small></div></div></td><td><span class="category-tag">${escapeHTML(p.category)}</span></td><td><b>${money(p.price)}</b></td><td class="${p.stock<=5?"stock-low":"stock-good"}">${p.stock} unit</td><td><span class="status" style="${p.stock<=5?'background:#fff2e9;color:#d58b45':''}">${p.stock<=5?"Stok menipis":"Tersedia"}</span></td><td><button class="action-btn" data-edit="${p.id}" aria-label="Edit ${escapeHTML(p.name)}">Edit</button><button class="action-btn delete" data-delete="${p.id}" aria-label="Hapus ${escapeHTML(p.name)}">Hapus</button></td></tr>`).join(""):'<tr><td colspan="6" class="empty-row">Produk tidak ditemukan.</td></tr>';
 document.getElementById("productFoot").textContent=`Menampilkan ${filtered.length} dari ${products.length} produk`;
}
function openProductModal(product=null){
 const modal=document.getElementById("productModal"),form=document.getElementById("productForm");form.reset();document.getElementById("productError").textContent="";
 document.getElementById("modalTitle").textContent=product?"Edit informasi produk":"Tambah produk baru";
 document.getElementById("editProductId").value=product?product.id:"";
 if(product){document.getElementById("productName").value=product.name;document.getElementById("productCategory").value=product.category;document.getElementById("productPrice").value=product.price;document.getElementById("productQty").value=product.stock;}
 modal.classList.add("show");
}
function initProductEvents(){
 document.getElementById("addProductBtn").addEventListener("click",()=>openProductModal());
 document.querySelectorAll('[data-close="productModal"]').forEach(b=>b.addEventListener("click",()=>document.getElementById("productModal").classList.remove("show")));
 document.getElementById("productModal").addEventListener("click",e=>{if(e.target.id==="productModal")e.currentTarget.classList.remove("show");});
 document.getElementById("productForm").addEventListener("submit",e=>{
  e.preventDefault();const id=document.getElementById("editProductId").value,name=document.getElementById("productName").value.trim(),category=document.getElementById("productCategory").value,price=Number(document.getElementById("productPrice").value),stock=Number(document.getElementById("productQty").value),error=document.getElementById("productError");
  if(!name||!category||!Number.isFinite(price)||price<=0||!Number.isInteger(stock)||stock<0){error.textContent="Lengkapi semua data. Harga harus lebih dari 0 dan stok tidak boleh negatif.";return;}
  const products=getProducts();
  if(id){const index=products.findIndex(p=>p.id===id);if(index>-1)products[index]={...products[index],name,category,price,stock};}
  else{products.push({id:"PRD"+Date.now().toString().slice(-7),name,category,price,stock,emoji:category==="Sepatu"?"👟":category==="Pakaian"?"👕":category==="Peralatan"?"🏀":"🎒"});}
  saveData(STORAGE_KEYS.products,products);document.getElementById("productModal").classList.remove("show");renderProducts();
 });
 document.getElementById("productTable").addEventListener("click",e=>{
  const edit=e.target.dataset.edit,del=e.target.dataset.delete;if(edit){const p=getProducts().find(x=>x.id===edit);if(p)openProductModal(p);}
  if(del&&confirm("Yakin ingin menghapus produk ini?")){saveData(STORAGE_KEYS.products,getProducts().filter(p=>p.id!==del));renderProducts();}
 });
 // jQuery dipakai untuk fitur pencarian produk secara langsung (real-time).
 if(window.jQuery){$("#productSearch").on("input",function(){renderProducts();});$("#categoryFilter").on("change",function(){renderProducts();});}
}
document.addEventListener("DOMContentLoaded",()=>{if(document.getElementById("productTable"))initProductEvents();});

let cart=[];
function initSales(){
 const select=document.getElementById("saleProduct");getProducts().forEach(p=>{const option=document.createElement("option");option.value=p.id;option.textContent=`${p.name} — ${money(p.price)} (stok ${p.stock})`;select.appendChild(option);});
 document.getElementById("addToCart").addEventListener("click",addCartItem);
 document.getElementById("saveSale").addEventListener("click",saveSale);
 document.getElementById("clearCart").addEventListener("click",()=>{cart=[];renderCart();});
 document.getElementById("cartItems").addEventListener("click",e=>{const id=e.target.dataset.remove;if(id){cart=cart.filter(item=>item.id!==id);renderCart();}});
 renderCart();renderSalesHistory();
}
function addCartItem(){
 const id=document.getElementById("saleProduct").value,qty=Number(document.getElementById("saleQty").value),error=document.getElementById("saleError"),product=getProducts().find(p=>p.id===id);
 if(!product||!Number.isInteger(qty)||qty<1){error.textContent="Pilih produk dan masukkan jumlah minimal 1.";return;}
 const existing=cart.find(item=>item.id===id),newQty=(existing?existing.qty:0)+qty;
 if(newQty>product.stock){error.textContent=`Stok ${product.name} tidak mencukupi. Stok tersedia: ${product.stock}.`;return;}
 if(existing)existing.qty=newQty;else cart.push({id:product.id,name:product.name,price:product.price,qty,emoji:product.emoji});
 error.textContent="";renderCart();
}
function renderCart(){
 const area=document.getElementById("cartItems");if(!area)return;
 area.innerHTML=cart.length?cart.map(item=>`<div class="cart-row"><div class="product-thumb">${item.emoji||"📦"}</div><div class="cart-row-info"><b>${escapeHTML(item.name)}</b><small>${item.qty} × ${money(item.price)}</small></div><strong>${money(item.qty*item.price)}</strong><button class="remove-cart" data-remove="${item.id}" aria-label="Hapus item">×</button></div>`).join(""):'<div class="empty-state">Keranjang masih kosong. Pilih produk untuk memulai.</div>';
 const total=cart.reduce((sum,item)=>sum+item.qty*item.price,0);document.getElementById("cartCount").textContent=cart.reduce((s,i)=>s+i.qty,0)+" item";document.getElementById("cartSubtotal").textContent=money(total);document.getElementById("cartTotal").textContent=money(total);
}
function saveSale(){
 const customer=document.getElementById("customerName").value.trim(),error=document.getElementById("saleError");
 if(!customer){error.textContent="Nama pelanggan wajib diisi.";document.getElementById("customerName").focus();return;}
 if(!cart.length){error.textContent="Keranjang masih kosong. Tambahkan produk terlebih dahulu.";return;}
 const products=getProducts();for(const item of cart){const p=products.find(x=>x.id===item.id);if(!p||p.stock<item.qty){error.textContent=`Stok ${item.name} berubah atau tidak mencukupi. Periksa kembali pesanan.`;return;}}
 cart.forEach(item=>{const p=products.find(x=>x.id===item.id);p.stock-=item.qty;});
 const total=cart.reduce((sum,item)=>sum+item.qty*item.price,0),sales=getSales();
 sales.push({id:"TRX"+Date.now().toString().slice(-8),customer,date:new Date().toISOString(),items:cart.map(item=>({...item})),total});
 saveData(STORAGE_KEYS.products,products);saveData(STORAGE_KEYS.sales,sales);cart=[];document.getElementById("saleForm").reset();document.getElementById("saleQty").value=1;error.textContent="";renderCart();renderSalesHistory();alert("Transaksi berhasil disimpan! Stok produk telah diperbarui.");
}
function renderSalesHistory(){
 const el=document.getElementById("salesHistory");if(!el)return;const sales=[...getSales()].reverse().slice(0,8);
 el.innerHTML=sales.length?sales.map(s=>`<tr><td class="id-text">${escapeHTML(s.id)}</td><td>${escapeHTML(s.customer)}</td><td>${formatDate(s.date)}</td><td><b>${money(s.total)}</b></td><td><span class="status">Selesai</span></td></tr>`).join(""):'<tr><td colspan="5" class="empty-row">Belum ada transaksi yang tercatat.</td></tr>';
}

function renderReports(){
 const products=getProducts(),sales=getSales(),revenue=sales.reduce((sum,s)=>sum+s.total,0),units=sales.reduce((sum,s)=>sum+s.items.reduce((a,i)=>a+i.qty,0),0);
 document.getElementById("reportRevenue").textContent=money(revenue);document.getElementById("reportTransactions").textContent=sales.length;document.getElementById("reportUnits").textContent=units;document.getElementById("reportAverage").textContent=money(sales.length?revenue/sales.length:0);
 const sold={};sales.forEach(s=>s.items.forEach(i=>{sold[i.name]=(sold[i.name]||0)+i.qty;}));const ranking=Object.entries(sold).sort((a,b)=>b[1]-a[1]).slice(0,5);
 document.getElementById("topProducts").innerHTML=ranking.length?ranking.map(([name,qty],i)=>`<div class="rank-item"><span class="rank-no">${i+1}</span><div class="rank-info"><b>${escapeHTML(name)}</b><small>Jumlah unit terjual</small></div><span class="rank-value">${qty} unit</span></div>`).join(""):'<div class="empty-state">Belum ada data penjualan.</div>';
 const totalStock=products.reduce((s,p)=>s+p.stock,0),low=products.filter(p=>p.stock<=5).length,healthy=products.length-low;
 document.getElementById("inventorySummary").innerHTML=`<div><div class="inventory-line"><span>Stok aman</span><b>${healthy} produk</b></div><div class="inventory-meter"><span style="width:${products.length?healthy/products.length*100:0}%"></span></div></div><div class="inventory-line"><span>Stok menipis (≤ 5 unit)</span><b>${low} produk</b></div><div class="inventory-line"><span>Total unit tersedia</span><b>${totalStock} unit</b></div><div class="inventory-line"><span>Total jenis produk</span><b>${products.length} produk</b></div>`;
 document.getElementById("reportTable").innerHTML=sales.length?[...sales].reverse().map(s=>`<tr><td class="id-text">${escapeHTML(s.id)}</td><td>${escapeHTML(s.customer)}</td><td>${s.items.reduce((n,i)=>n+i.qty,0)} unit</td><td>${formatDate(s.date)}</td><td><b>${money(s.total)}</b></td></tr>`).join(""):'<tr><td colspan="5" class="empty-row">Belum ada transaksi untuk dilaporkan.</td></tr>';
 document.getElementById("printReport").addEventListener("click",()=>window.print());
}
