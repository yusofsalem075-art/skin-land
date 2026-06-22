function openTab(evt, skinType) {
    // 1. إخفاء جميع أقسام المحتوى عن طريق إزالة الفئة active
    const tabContents = document.getElementsByClassName("normal");
    for (let i = 0; i < tabContents.length; i++) {
        tabContents[i].classList.remove("btn2");
    }

    // 2. إزالة فئة active من كافة الأزرار لإعادة شكلها الافتراضي
    const tabButtons = document.getElementsByClassName("btn1");
    for (let i = 0; i < tabButtons.length; i++) {
        tabButtons[i].classList.remove("btn2");
    }

    // 3. إظهار القسم المطلوب المحدد بالـ id
    document.getElementById(skinType).classList.add("btn2");
    
    // 4. إضافة فئة active للزر الذي قمت بالضغط عليه حالياً
    evt.currentTarget.classList.add("btn2");
}

// 1. تحميل السلة من الـ localStorage
let cart = JSON.parse(localStorage.getItem('myCart')) || [];

// 2. تحديد عناصر واجهة المستخدم
const addToCartButtons = document.querySelectorAll('.add-to-cart');
const cartCountElement = document.getElementById('cart-count'); 
const cartIconBtn = document.getElementById('cart-btn');        

// عناصر النافذة المنبثقة (Modal)
const cartModal = document.getElementById('cartModal');
const closeButton = document.querySelector('.close-button');
const cartItemsList = document.getElementById('cartItemsList');
const modalTotalPrice = document.getElementById('modalTotalPrice');
const checkoutBtn = document.querySelector('.checkout-btn'); 

// تشغيل التحديث فوراً عند تحميل الصفحة
updateCartUI();

// 3. أحداث فتح وإغلاق النافذة المنبثقة
if (cartIconBtn) {
    cartIconBtn.addEventListener('click', () => {
        cartModal.style.display = 'flex'; // إظهار النافذة مغبشة في منتصف الشاشة
        renderCartItems(); // استدعاء الدالة المحدثة لعرض المنتجات أو رسالة التنبيه بالفراغ
    });
}

if (closeButton) {
    closeButton.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });
}

window.addEventListener('click', (e) => {
    if (e.target === cartModal) {
        cartModal.style.display = 'none';
    }
});

// 4. حدث الضغط على زر "إتمام عملية الشراء"
if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
        // إذا ضغط المستخدم إتمام الشراء والسلة فارغة
        if (cart.length === 0) {
            alert("Sorry, your cart is currently empty. Please select and purchase some products first.");
            return;
        }

        // إذا كانت السلة تحتوي على منتجات بالفعل
        alert("Thank you for your purchase from our store! Your order has been successfully registered.");
        
        // تصفير السلة بعد الشراء الناجح
        cart = [];
        saveCartToLocalStorage();
        updateCartUI();
        cartModal.style.display = 'none'; // إغلاق النافذة
    });
}

// 5. إضافة حدث الضغط لكل أزرار الإضافة "+" في الصفحة
addToCartButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        const productElement = e.target.closest('.product1');
        
        const product = {
            id: productElement.getAttribute('data-id'),
            name: productElement.getAttribute('data-name'),
            price: parseFloat(productElement.getAttribute('data-price')),
            quantity: 1
        };

        addToCart(product);
    });
});

// 6. دالة إضافة المنتج للسلة
function addToCart(product) {
    const existingProduct = cart.find(item => item.id === product.id);

    if (existingProduct) {
        existingProduct.quantity += 1;
    } else {
        cart.push(product);
    }

    saveCartToLocalStorage();
    updateCartUI();
    
    if (cartModal && cartModal.style.display === 'flex') {
        renderCartItems();
    }
}

// 7. دالة حذف أو إنقاص منتج
function removeFromCart(productId) {
    const productIndex = cart.findIndex(item => item.id === productId);

    if (productIndex !== -1) {
        if (cart[productIndex].quantity > 1) {
            cart[productIndex].quantity -= 1;
        } else {
            cart.splice(productIndex, 1);
        }
    }

    saveCartToLocalStorage();
    updateCartUI();
    renderCartItems(); 
}

// 8. الدالة المحدثة: بناء وعرض المنتجات أو نص التنبيه إذا كانت السلة فارغة
function renderCartItems() {
    if (!cartItemsList) return;
    cartItemsList.innerHTML = ''; // تنظيف المحتوى القديم

    // التعديل المطلوب: إذا ضغط على السلة وهي فارغة يظهر هذا النص بالداخل
    if (cart.length === 0) {
        cartItemsList.innerHTML = `
            <div style="text-align: center; padding: 30px 10px; color: #e74c3c;">
                
                <p style="font-size: 0.9rem; color: #7f8c8d; margin-top: 5px;"><em>...The basket is currently empty</em></p>
            </div>
        `;
        return;
    }

    // إذا كانت السلة ممتلئة، يتم عرض المنتجات بشكل طبيعي
    cart.forEach(item => {
        const itemRow = document.createElement('div');
        itemRow.className = 'cart-item-row';
        itemRow.innerHTML = `
            <div style="text-align: right;">
                <strong>${item.name}</strong> <br>
                <small style="color: #777;">Pric: $${item.price} × ${item.quantity}</small>
            </div>
            <div style="display: flex; align-items: center; gap: 15px;">
                <span style="font-weight: bold;">$${item.price * item.quantity}</span>
                <button class="delete-btn" onclick="removeFromCart('${item.id}')"</button>Delet</button>
            </div>
        `;
        cartItemsList.appendChild(itemRow);
    });
}

// 9. حفظ البيانات في المتصفح
function saveCartToLocalStorage() {
    localStorage.setItem('myCart', JSON.stringify(cart));
}

// 10. تحديث العداد العلوي وإجمالي السعر
function updateCartUI() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCountElement) {
        cartCountElement.textContent = totalItems;
    }

    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    if (modalTotalPrice) {
        modalTotalPrice.textContent = `$${totalPrice}`;
    }
}