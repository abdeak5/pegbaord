import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-app.js";
import { getFirestore, collection, getDocs, query, orderBy } from "https://www.gstatic.com/firebasejs/10.8.1/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "AIzaSyCeUfkYsOs98j18k6D8tuXVVDxnN1rDBrc",
    authDomain: "pegboard-a2256.firebaseapp.com",
    projectId: "pegboard-a2256",
    storageBucket: "pegboard-a2256.firebasestorage.app",
    messagingSenderId: "426441975623",
    appId: "1:426441975623:web:c6dd625bdbbdf0e62ece62",
    measurementId: "G-PGKSQKYJM6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

document.addEventListener("DOMContentLoaded", async () => {
    const ordersBody = document.getElementById("orders-body");
    const loadingDiv = document.getElementById("loading");
    const totalOrdersCount = document.getElementById("total-orders-count");

    // Login Elements
    const loginOverlay = document.getElementById("login-overlay");
    const mainContent = document.getElementById("main-content");
    const passwordInput = document.getElementById("admin-password");
    const loginBtn = document.getElementById("login-btn");
    const loginError = document.getElementById("login-error");

    const checkPassword = () => {
        if (passwordInput.value === "2026") {
            loginOverlay.style.display = "none";
            mainContent.style.display = "block";
            fetchOrders();
        } else {
            loginError.style.display = "block";
            passwordInput.value = "";
        }
    };

    loginBtn.addEventListener("click", checkPassword);
    passwordInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            checkPassword();
        }
    });

    const fetchOrders = async () => {

        try {
            const q = query(collection(db, "orders"), orderBy("timestamp", "desc"));
            const querySnapshot = await getDocs(q);

            loadingDiv.style.display = "none";

            let count = 0;

            querySnapshot.forEach((doc) => {
                count++;
                const data = doc.data();

                // Format timestamp
                let dateStr = "غير معروف";
                if (data.timestamp) {
                    const date = data.timestamp.toDate();
                    dateStr = date.toLocaleString('ar-DZ');
                }

                const tr = document.createElement("tr");

                tr.innerHTML = `
                <td dir="ltr" style="text-align: right;">${dateStr}</td>
                <td>${data.firstName || ''} ${data.lastName || ''}</td>
                <td dir="ltr" style="text-align: right;">${data.phone || ''}</td>
                <td>${data.wilaya || ''}</td>
                <td>${data.address || ''}</td>
                <td>${data.deliveryType || ''}</td>
                <td style="font-weight: bold; color: var(--primary);">${data.totalPrice || ''}</td>
                <td><span class="status-badge status-pending">${data.status === 'pending' ? 'قيد الانتظار' : (data.status || 'قيد الانتظار')}</span></td>
            `;

                ordersBody.appendChild(tr);
            });

            totalOrdersCount.textContent = count;

            if (count === 0) {
                ordersBody.innerHTML = `<tr><td colspan="8" style="text-align: center; padding: 20px;">لا توجد طلبات بعد</td></tr>`;
            }

        } catch (error) {
            console.error("Error fetching orders: ", error);
            loadingDiv.textContent = "حدث خطأ أثناء تحميل الطلبات.";
            loadingDiv.style.color = "red";
        }
    };
});
