// ===== Settings: change the WhatsApp number here (international format, digits only) =====
const WA_NUMBER = "201000000000"; // PLACEHOLDER - replace with the real number

// Products shown in the cards
const PRODUCTS = [
  {name: "عنبر ذهبي",    price: "850 ج.م",  img: "img/p1.jpg", desc: "عطر دافئ بنفحات العنبر والفانيليا، مناسب للمساء."},
  {name: "أزرق ملكي",    price: "950 ج.م",  img: "img/p2.jpg", desc: "انتعاش بحري مع لمسة خشبية، مثالي للنهار."},
  {name: "عود الفخامة",  price: "1200 ج.م", img: "img/p3.jpg", desc: "عود أصيل ممزوج بالمسك، ثبات عالٍ ورائحة فاخرة."},
  {name: "أخضر الواحة",  price: "780 ج.م",  img: "img/p4.jpg", desc: "نفحات خضراء منعشة مع قاعدة من المسك الأبيض."}
];

// Build a wa.me link with the message prefilled
const wa = text => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

const grid = document.getElementById("grid");
PRODUCTS.forEach(p => {
  const el = document.createElement("article");
  el.className = "card";
  el.innerHTML = `
    <img src="${p.img}" alt="زجاجة عطر ${p.name}" loading="lazy">
    <div class="card__body">
      <h3>${p.name}</h3>
      <p>${p.desc}</p>
      <div class="price">${p.price}</div>
      <a class="btn" target="_blank" rel="noopener" href="${wa("مرحباً، أريد طلب عطر: " + p.name)}">اطلب عبر واتساب</a>
    </div>`;
  grid.appendChild(el);
});

// General WhatsApp links
const general = wa("مرحباً، أريد الاستفسار عن العطور");
document.getElementById("waGeneral").href = general;
document.getElementById("waFab").href = general;
const n = document.getElementById("waNumber");
n.href = general;
