// Sipariş listesi
let order = [];
let totalPrice = 0;

// Sipariş ekleme fonksiyonu
function addToOrder(itemName, price) {
    // Eğer ürün zaten varsa, miktarını artır
    const existingItem = order.find(item => item.name === itemName);
    
    if (existingItem) {
        existingItem.quantity += 1;
        existingItem.totalPrice += price;
    } else {
        order.push({
            name: itemName,
            price: price,
            quantity: 1,
            totalPrice: price
        });
    }
    
    updateOrderDisplay();
}

// Sipariş görüntüleme güncelleme
function updateOrderDisplay() {
    const orderList = document.getElementById('orderList');
    const totalPriceElement = document.getElementById('totalPrice');
    
    // Listeyi temizle
    orderList.innerHTML = '';
    totalPrice = 0;
    
    // Her sipariş öğesini göster
    order.forEach((item, index) => {
        const orderItem = document.createElement('div');
        orderItem.className = 'order-item';
        orderItem.innerHTML = `
            <span>${item.name} x${item.quantity}</span>
            <span>${item.totalPrice}₺</span>
        `;
        orderList.appendChild(orderItem);
        
        totalPrice += item.totalPrice;
    });
    
    totalPriceElement.textContent = totalPrice + '₺';
}

// Mutfağa gönderme fonksiyonu
function sendToKitchen() {
    if (order.length === 0) {
        alert('Lütfen önce bir şeyler sipariş edin!');
        return;
    }
    
    // Sipariş özeti hazırla
    let orderSummary = '🍽️ YENİ SİPARİŞ - MASA 13\n\n';
    
    order.forEach(item => {
        orderSummary += `• ${item.name} x${item.quantity} = ${item.totalPrice}₺\n`;
    });
    
    orderSummary += `\n💰 TOPLAM: ${totalPrice}₺`;
    
    // Mutfak bildirimi simülasyonu
    alert('✅ Sipariş mutfağa gönderildi!\n\n' + orderSummary);
    
    // Ödeme butonunu göster
    showPaymentOption();
}

// Ödeme seçeneği göster
function showPaymentOption() {
    const container = document.querySelector('.container');
    
    const paymentSection = document.createElement('div');
    paymentSection.innerHTML = `
        <div style="margin-top: 30px; padding: 20px; background: #e8f5e8; border-radius: 10px; text-align: center;">
            <h3>💳 Ödeme</h3>
            <p>Toplam: <strong>${totalPrice}₺</strong></p>
            <button onclick="makePayment()" style="background: #007bff; margin: 10px;">Ödeme Yap</button>
        </div>
    `;
    
    container.appendChild(paymentSection);
}

// Ödeme yapma fonksiyonu
function makePayment() {
    alert('💳 Ödeme başarılı!\n\nTeşekkür ederiz! 😊');
    
    // Sayfayı sıfırla
    setTimeout(() => {
        location.reload();
    }, 2000);
}