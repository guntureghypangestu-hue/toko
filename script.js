checkoutForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const nama = document.getElementById('nama').value.trim();
    const alamat = document.getElementById('alamat').value.trim();
    const nohp = document.getElementById('nohp').value.trim();

    if (!nama || !alamat || !nohp) {
        showToast("Semua field wajib diisi!");
        return;
    }

    let total = 0;
    let message = `🛍️ *Pesanan Baru!*\n\n👤 Nama: ${nama}\n🏠 Alamat: ${alamat}\n📞 Nomor: ${nohp}\n\n🛒 *Detail Pesanan:*\n`;
    cart.forEach((item, i) => {
        const price = Math.round(item.price * 15000);
        total += price;
        message += `${i + 1}. ${item.title.substring(0, 35)} - Rp ${price.toLocaleString('id-ID')}\n`;
    });
    message += `\n💰 *Total: Rp ${total.toLocaleString('id-ID')}*\n\nTerima kasih telah berbelanja! 😊`;

    const encodedMessage = encodeURIComponent(message);

    // Kirim ke nomor admin
    const adminPhone = "6282233278088"; // 🔧 Ganti dengan nomor admin kamu
    const waURL = `https://web.whatsapp.com/send?phone=${adminPhone}&text=${encodedMessage}`;
    window.open(waURL, '_blank');

    cart = [];
    updateCartCounter();
    hideCheckoutForm();
    showToast("Pesanan dikirim ke WhatsApp admin!");
});

