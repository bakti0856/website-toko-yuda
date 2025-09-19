import React, { useState } from 'react';

const ContactProductOnlineStore = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    // Di sini bisa ditambahkan logika pengiriman form
    alert('Pesan berhasil dikirim! Kami akan menghubungi Anda segera.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="bg-primary text-primary-foreground py-4 px-6">
        <div className="container mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-secondary rounded-full flex items-center justify-center">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                      d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              </svg>
            </div>
            <h1 className="text-xl font-bold">Toko Online Mantap</h1>
          </div>
          
          <nav className="hidden md:flex space-x-6">
            <a href="#" className="hover:text-secondary-foreground transition-colors">Beranda</a>
            <a href="#" className="hover:text-secondary-foreground transition-colors">Produk</a>
            <a href="#" className="text-secondary-foreground font-medium">Kontak</a>
            <a href="#" className="hover:text-secondary-foreground transition-colors">Tentang</a>
          </nav>
          
          <button className="md:hidden">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Hubungi Kami untuk Produk Berkualitas
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kami menyediakan berbagai produk terbaik dengan kualitas terjamin. 
            Silakan hubungi kami untuk informasi lebih lanjut atau pemesanan produk.
          </p>
        </section>

        {/* Featured Products */}
        <section className="mb-12">
          <h3 className="text-2xl font-semibold text-foreground mb-6">Produk Unggulan</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Product 1 */}
            <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <img 
                src="https://placeholder-image-service.onrender.com/image/400x300?prompt=fashionable%20casual%20t-shirt%20display&id=6e769586-33ed-46e4-86f4-721c743363f3" 
                alt="Kaos casual dengan desain modern dan bahan katun premium" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-foreground">Kaos Casual Modern</h4>
                <p className="text-muted-foreground text-sm mb-2">Bahan katun premium, nyaman dipakai</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary font-bold">Rp 149.000</span>
                  <button className="bg-primary text-primary-foreground px-3 py-1 rounded text-sm hover:bg-primary/90 transition-colors">
                    Pesan
                  </button>
                </div>
              </div>
            </div>

            {/* Product 2 */}
            <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <img 
                src="https://placeholder-image-service.onrender.com/image/400x300?prompt=stylish%20backpack%20outdoor%20adventure&id=6e769586-33ed-46e4-86f4-721c743363f3" 
                alt="Tas ransel outdoor dengan desain stylish dan banyak kompartemen" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-foreground">Tas Ransel Outdoor</h4>
                <p className="text-muted-foreground text-sm mb-2">Tahan air, banyak kompartemen</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary font-bold">Rp 349.000</span>
                  <button className="bg-primary text-primary-foreground px-3 py-1 rounded text-sm hover:bg-primary/90 transition-colors">
                    Pesan
                  </button>
                </div>
              </div>
            </div>

            {/* Product 3 */}
            <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <img 
                src="https://placeholder-image-service.onrender.com/image/400x300?prompt=smartwatch%20fitness%20tracker%20modern&id=6e769586-33ed-46e4-86f4-721c743363f3" 
                alt="Smartwatch fitness tracker dengan layar sentuh dan fitur kesehatan" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-foreground">Smartwatch Fitness</h4>
                <p className="text-muted-foreground text-sm mb-2">Monitor kesehatan, tahan air</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary font-bold">Rp 899.000</span>
                  <button className="bg-primary text-primary-foreground px-3 py-1 rounded text-sm hover:bg-primary/90 transition-colors">
                    Pesan
                  </button>
                </div>
              </div>
            </div>

            {/* Product 4 */}
            <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <img 
                src="https://placeholder-image-service.onrender.com/image/400x300?prompt=premium%20headphones%20wireless%20music&id=6e769586-33ed-46e4-86f4-721c743363f3" 
                alt="Headphone nirkabel premium dengan peredam bising dan kualitas suara tinggi" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-foreground">Headphone Wireless</h4>
                <p className="text-muted-foreground text-sm mb-2">Noise canceling, bass mantap</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary font-bold">Rp 1.299.000</span>
                  <button className="bg-primary text-primary-foreground px-3 py-1 rounded text-sm hover:bg-primary/90 transition-colors">
                    Pesan
                  </button>
                </div>
              </div>
            </div>

            {/* Product 5 */}
            <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <img 
                src="https://placeholder-image-service.onrender.com/image/400x300?prompt=minimalist%20desk%20lamp%20modern%20office&id=6e769586-33ed-46e4-86f4-721c743363f3" 
                alt="Lampu meja minimalist dengan desain modern dan pencahayaan LED" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-foreground">Lampu Meja Minimalist</h4>
                <p className="text-muted-foreground text-sm mb-2">LED, adjustable, hemat energi</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary font-bold">Rp 299.000</span>
                  <button className="bg-primary text-primary-foreground px-3 py-1 rounded text-sm hover:bg-primary/90 transition-colors">
                    Pesan
                  </button>
                </div>
              </div>
            </div>

            {/* Product 6 */}
            <div className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <img 
                src="https://placeholder-image-service.onrender.com/image/400x300?prompt=ceramic%20coffee%20mug%20set%20elegant&id=6e769586-33ed-46e4-86f4-721c743363f3" 
                alt="Set gelas kopi keramik elegan dengan desain modern dan handle ergonomis" 
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold text-foreground">Set Gelas Keramik</h4>
                <p className="text-muted-foreground text-sm mb-2">4 pcs, tahan panas, elegan</p>
                <div className="flex justify-between items-center">
                  <span className="text-primary font-bold">Rp 199.000</span>
                  <button className="bg-primary text-primary-foreground px-3 py-1 rounded text-sm hover:bg-primary/90 transition-colors">
                    Pesan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="bg-card rounded-lg p-6 shadow-md mb-12">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">Kontak Kami</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Alamat</p>
                    <p className="text-muted-foreground">Jl. Toko Online No. 123, Jakarta</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Telepon</p>
                    <p className="text-muted-foreground">+62 812-3456-7890</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <div className="bg-primary/10 p-2 rounded-full">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} 
                            d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="font-medium text-foreground">Email</p>
                    <p className="text-muted-foreground">info@tokoonlinemantap.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-foreground mb-4">Kirim Pesan</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-1">
                    Nama Lengkap
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Masukkan nama lengkap"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="email@contoh.com"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-foreground mb-1">
                    Pesan
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                    rows={4}
                    className="w-full px-3 py-2 border border-border rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="Tulis pesan Anda di sini..."
                  />
                </div>
                
                <button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground py-2 px-4 rounded-md hover:bg-primary/90 transition-colors"
                >
                  Kirim Pesan
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-8">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-lg font-semibold mb-4">Toko Online Mantap</h4>
              <p className="text-sm opacity-80">
                Menyediakan berbagai produk berkualitas dengan harga terjangkau. 
                Belanja mudah dan aman hanya di toko kami.
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Jam Operasional</h4>
              <p className="text-sm opacity-80">
                Senin - Jumat: 08.00 - 17.00<br />
                Sabtu: 09.00 - 15.00<br />
                Minggu: Tutup
              </p>
            </div>
            
            <div>
              <h4 className="text-lg font-semibold mb-4">Ikuti Kami</h4>
              <div className="flex space-x-4">
                <a href="#" className="hover:opacity-75 transition-opacity">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                </a>
                <a href="#" className="hover:opacity-75 transition-opacity">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10zm-1.327 16.8c-1.734 0-3.14-.59-4.173-1.34.244-.037.642-.214.918-.396.275-.183.458-.32.55-.412.275-.244.458-.427.55-.55.091-.122.153-.244.183-.366.03-.122.046-.275.046-.458 0-.244-.046-.458-.137-.642-.092-.183-.214-.367-.367-.55l-.366.183c-.122.061-.305.168-.55.32-.244.152-.427.29-.55.412a2.138 2.138 0 0 1-.366.367c-.122.091-.275.137-.458.137-.183 0-.336-.046-.458-.137-.122-.092-.183-.214-.183-.367 0-.122.03-.244.091-.366.061-.122.153-.275.275-.458.122-.183.275-.397.458-.642.183-.244.366-.518.55-.825.183-.305.336-.642.458-1.008.122-.367.183-.734.183-1.1 0-.488-.107-.899-.32-1.238-.214-.336-.55-.504-1.008-.504-.458 0-.825.168-1.1.504-.275.336-.412.75-.412 1.238 0 .366.061.734.183 1.1.122.367.275.703.458 1.009.183.305.366.58.55.824.183.245.336.46.458.642.122.183.214.336.275.458.061.122.091.244.091.367 0 .152-.061.275-.183.366-.122.092-.275.138-.458.138-.183 0-.336-.046-.458-.138-.122-.091-.244-.244-.366-.458-.122-.213-.305-.427-.55-.64-.244-.214-.55-.443-.917-.687a6.222 6.222 0 0 0-1.1-.642c.488-.977 1.253-1.739 2.293-2.293 1.04-.553 2.201-.83 3.484-.83 1.282 0 2.385.244 3.3.733.918.488 1.619 1.158 2.11 2.018.488.855.733 1.828.733 2.935 0 1.104-.244 2.077-.733 2.934-.488.855-1.192 1.525-2.11 2.018-.915.489-2.018.733-3.3.733zm8.18-5.5c0 .367-.03.733-.092 1.1-.061.367-.152.703-.275 1.009-.122.305-.275.58-.458.824-.183.245-.366.46-.55.642-.122.183-.244.336-.366.458-.122.122-.275.214-.458.275-.183.061-.336.092-.458.092-.152 0-.275-.03-.367-.092-.092-.061-.137-.153-.137-.275 0-.122.03-.244.091-.367.062-.122.153-.275.275-.458.122-.183.275-.397.458-.642.183-.244.366-.518.55-.825.183-.305.336-.642.458-1.008.122-.367.183-.734.183-1.1 0-.488-.107-.899-.32-1.238-.214-.336-.55-.504-1.008-.504-.458 0-.825.168-1.1.504-.275.336-.412.75-.412 1.238 0 .366.061.734.183 1.1.122.367.275.703.458 1.009.183.305.366.58.55.824.183.245.336.46.458.642.122.183.214.336.275.458.061.122.091.244.091.367 0 .152-.061.275-.183.366-.122.092-.275.138-.458.138-.183 0-.336-.046-.458-.138-.122-.091-.244-.244-.366-.458-.122-.213-.305-.427-.55-.64-.244-.214-.55-.443-.917-.687a6.222 6.222 0 0 0-1.1-.642c.488-.977 1.253-1.739 2.293-2.293 1.04-.553 2.201-.83 3.484-.83 1.282 0 2.385.244 3.3.733.918.488 1.619 1.158 2.11 2.018.488.855.733 1.828.733 2.935z"/>
                  </svg>
                </a>
                <a href="#" className="hover:opacity-75 transition-opacity">
                  <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10zm-1.5 15.5H7.5v-9h3v9zm-1.5-10.5c-.828 0-1.5-.672-1.5-1.5s.672-1.5 1.5-1.5 1.5.672 1.5 1.5-.672 1.5-1.5 1.5zm10.5 10.5h-3v-5.25c0-.825-.675-1.5-1.5-1.5s-1.5.675-1.5 1.5v5.25h-3v-9h3v1.5c.45-.675 1.275-1.125 2.25-1.125 1.725 0 3 1.575 3 3.75v5.875z"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
            <p className="text-sm opacity-80">
              © 2024 Toko Online Mantap. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ContactProductOnlineStore;