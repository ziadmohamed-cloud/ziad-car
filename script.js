// ================= تعبئة السيارة =================
function fillCar(carName){

document.getElementById("car").value = carName;

// نزول ناعم للفورم
document.getElementById("booking-form").scrollIntoView({
behavior:"smooth"
});

}


// ================= إرسال واتساب =================
function sendWhatsApp(){

let name = document.getElementById("username").value;
let phone = document.getElementById("phone").value;
let car = document.getElementById("car").value;
let pickup = document.getElementById("pickup").value;
let returnDate = document.getElementById("return").value;
let location = document.getElementById("location").value;

// تحقق من البيانات
if(
!name || !phone || !car || !pickup || !returnDate || !location
){
alert("أدخل كل البيانات");
return;
}

// رسالة
let message =
"طلب حجز جديد\n\n"+
"الاسم: "+name+"\n"+
"الهاتف: "+phone+"\n"+
"السيارة: "+car+"\n"+
"الاستلام: "+pickup+"\n"+
"التسليم: "+returnDate+"\n"+
"المكان: "+location;

// تحويل الرسالة لرابط
let url = "https://wa.me/201102643658?text=" + encodeURIComponent(message);

// فتح واتساب
window.open(url, "_blank");

}


// ================= أنيميشن عند النزول =================

// كل العناصر اللي هتتحرك
const elements = document.querySelectorAll('.fade-in, .card');

// function واحدة بدل 2
function showOnScroll(){

elements.forEach(el => {

const top = el.getBoundingClientRect().top;
const screenHeight = window.innerHeight;

// لو العنصر ظهر
if(top < screenHeight - 100){
el.classList.add('show');
}

});

}

// تشغيل عند التحريك
window.addEventListener('scroll', showOnScroll);

// تشغيل أول ما الصفحة تفتح
window.addEventListener('load', showOnScroll);