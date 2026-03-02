import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCeUfkYsOs98j18k6D8tuXVVDxnN1rDBrc",
    authDomain: "pegboard-a2256.firebaseapp.com",
    projectId: "pegboard-a2256",
    storageBucket: "pegboard-a2256.firebasestorage.app",
    messagingSenderId: "426441975623",
    appId: "1:426441975623:web:c6dd625bdbbdf0e62ece62",
    measurementId: "G-PGKSQKYJM6"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

const PRODUCT_PRICE = 5900;

// North: generally closer to capital and major coast cities
// Highlands/Inland: mid country
// South: deeper south
// Far South: extreme south
const WILAYAS = [
    { id: 1, name: "أدرار", zone: "far-south" },
    { id: 2, name: "الشلف", zone: "north" },
    { id: 3, name: "الأغواط", zone: "highlands" },
    { id: 4, name: "أم البواقي", zone: "highlands" },
    { id: 5, name: "باتنة", zone: "highlands" },
    { id: 6, name: "بجاية", zone: "north" },
    { id: 7, name: "بسكرة", zone: "south" },
    { id: 8, name: "بشار", zone: "south" },
    { id: 9, name: "البليدة", zone: "north" },
    { id: 10, name: "البويرة", zone: "north" },
    { id: 11, name: "تمنراست", zone: "far-south" },
    { id: 12, name: "تبسة", zone: "highlands" },
    { id: 13, name: "تلمسان", zone: "north" },
    { id: 14, name: "تيارت", zone: "highlands" },
    { id: 15, name: "تيزي وزو", zone: "north" },
    { id: 16, name: "الجزائر", zone: "north" },
    { id: 17, name: "الجلفة", zone: "highlands" },
    { id: 18, name: "جيجل", zone: "north" },
    { id: 19, name: "سطيف", zone: "north" },
    { id: 20, name: "سعيدة", zone: "highlands" },
    { id: 21, name: "سكيكدة", zone: "north" },
    { id: 22, name: "سيدي بلعباس", zone: "north" },
    { id: 23, name: "عنابة", zone: "north" },
    { id: 24, name: "قالمة", zone: "highlands" },
    { id: 25, name: "قسنطينة", zone: "north" },
    { id: 26, name: "المدية", zone: "highlands" },
    { id: 27, name: "مستغانم", zone: "north" },
    { id: 28, name: "المسيلة", zone: "highlands" },
    { id: 29, name: "معسكر", zone: "north" },
    { id: 30, name: "ورقلة", zone: "south" },
    { id: 31, name: "وهران", zone: "north" },
    { id: 32, name: "البيض", zone: "highlands" },
    { id: 33, name: "إليزي", zone: "far-south" },
    { id: 34, name: "برج بوعريريج", zone: "highlands" },
    { id: 35, name: "بومرداس", zone: "north" },
    { id: 36, name: "الطارف", zone: "north" },
    { id: 37, name: "تندوف", zone: "far-south" },
    { id: 38, name: "تيسمسيلت", zone: "highlands" },
    { id: 39, name: "الوادي", zone: "south" },
    { id: 40, name: "خنشلة", zone: "highlands" },
    { id: 41, name: "سوق أهراس", zone: "highlands" },
    { id: 42, name: "تيبازة", zone: "north" },
    { id: 43, name: "ميلة", zone: "north" },
    { id: 44, name: "عين الدفلى", zone: "north" },
    { id: 45, name: "النعامة", zone: "highlands" },
    { id: 46, name: "عين تموشنت", zone: "north" },
    { id: 47, name: "غرداية", zone: "south" },
    { id: 48, name: "غليزان", zone: "north" },
    { id: 49, name: "تيميمون", zone: "south" },
    { id: 50, name: "برج باجي مختار", zone: "far-south" },
    { id: 51, name: "أولاد جلال", zone: "south" },
    { id: 52, name: "بني عباس", zone: "south" },
    { id: 53, name: "عين صالح", zone: "far-south" },
    { id: 54, name: "عين قزام", zone: "far-south" },
    { id: 55, name: "تقرت", zone: "south" },
    { id: 56, name: "جانت", zone: "far-south" },
    { id: 57, name: "المغير", zone: "south" },
    { id: 58, name: "المنيعة", zone: "south" },
    { id: 59, name: "أفلو", zone: "highlands" },
    { id: 60, name: "بريكة", zone: "highlands" },
    { id: 61, name: "قصر البخاري", zone: "highlands" },
    { id: 62, name: "بئر العاتر", zone: "highlands" },
    { id: 63, name: "بوسعادة", zone: "highlands" },
    { id: 64, name: "قصر الشلالة", zone: "highlands" },
    { id: 65, name: "مسعد", zone: "highlands" },
    { id: 66, name: "عين وسارة", zone: "highlands" },
    { id: 67, name: "الأبيض سيدي الشيخ", zone: "highlands" },
    { id: 68, name: "العريشة", zone: "highlands" },
    { id: 69, name: "القنطرة", zone: "highlands" }
];

// Delivery pricing estimates for ZR Express based on zones
const PRICING = {
    "north": { desk: 500, home: 550 },
    "highlands": { desk: 700, home: 850 },
    "south": { desk: 900, home: 1100 },
    "far-south": { desk: 1100, home: 1400 }
};

document.addEventListener("DOMContentLoaded", () => {
    const wilayaSelect = document.getElementById("wilaya");
    const deliveryTypeRadios = document.querySelectorAll('input[name="deliveryType"]');
    const deliveryPriceSpan = document.getElementById("delivery-price");
    const totalPriceSpan = document.getElementById("total-price");
    const form = document.getElementById("order-form");
    const submitBtn = document.getElementById("submit-btn");
    const spinner = document.getElementById("spinner");
    const formMessage = document.getElementById("form-message");

    // Modal Elements
    const successModal = document.getElementById("success-modal");
    const modalOrderId = document.getElementById("modal-order-id");
    const closeModalBtn = document.getElementById("close-modal-btn");

    if (closeModalBtn) {
        closeModalBtn.addEventListener("click", () => {
            successModal.style.display = "none";
        });
    }

    // Populate Wilayas
    WILAYAS.forEach(w => {
        const option = document.createElement("option");
        option.value = w.id;
        option.textContent = `${w.id} - ${w.name}`;
        wilayaSelect.appendChild(option);
    });

    const updatePrice = () => {
        const selectedId = wilayaSelect.value;
        const deliveryType = document.querySelector('input[name="deliveryType"]:checked').value;

        let deliveryCost = 0;

        if (selectedId) {
            const wilaya = WILAYAS.find(w => w.id == selectedId);
            if (wilaya && PRICING[wilaya.zone]) {
                deliveryCost = PRICING[wilaya.zone][deliveryType];
            }
        }

        deliveryPriceSpan.textContent = `${deliveryCost} دج`;
        totalPriceSpan.textContent = `${PRODUCT_PRICE + deliveryCost} دج`;
    };

    wilayaSelect.addEventListener("change", updatePrice);
    deliveryTypeRadios.forEach(radio => radio.addEventListener("change", updatePrice));

    // Form Submission
    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        // Reset message
        formMessage.className = "form-message";
        formMessage.style.display = "none";

        // Form Data
        const formData = {
            firstName: document.getElementById("firstName").value,
            lastName: document.getElementById("lastName").value,
            phone: document.getElementById("phone").value,
            wilaya: WILAYAS.find(w => w.id == document.getElementById("wilaya").value)?.name || "",
            address: document.getElementById("address").value,
            deliveryType: document.querySelector('input[name="deliveryType"]:checked').value === "home" ? "المنزل" : "المكتب",
            totalPrice: totalPriceSpan.textContent
        };

        // UI Loading State
        submitBtn.disabled = true;
        spinner.style.display = "block";

        try {
            const docRef = await addDoc(collection(db, "orders"), {
                ...formData,
                timestamp: serverTimestamp(),
                status: 'pending'
            });

            // Show success modal
            if (successModal) {
                modalOrderId.textContent = docRef.id;
                successModal.style.display = "flex";
            } else {
                formMessage.textContent = "تم استلام طلبك بنجاح! سنتصل بك قريباً للتأكيد.";
                formMessage.classList.add("success");
            }

            form.reset();
            updatePrice();
        } catch (error) {
            console.error("Error adding document: ", error);
            formMessage.textContent = "عذراً، حدث خطأ في الاتصال. يرجى التأكد من اتصالك بالإنترنت.";
            formMessage.classList.add("error");
        } finally {
            submitBtn.disabled = false;
            spinner.style.display = "none";
        }
    });
});
