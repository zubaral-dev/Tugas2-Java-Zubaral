document.getElementById('tombol-ubah').addEventListener('click', function() {
    alert('Tampilan akan diubah!');
    
    const kotak = document.getElementById('kotak-utama');
    const judul = document.getElementById('judul');
    const deskripsi = document.getElementById('deskripsi');

    kotak.style.backgroundColor = '#e0f7fa';
    kotak.style.border = '2px solid #00796b';
    
    judul.style.color = '#00796b';
    judul.textContent = 'Berhasil!';
    
    deskripsi.textContent = 'Style halaman ini diubah oleh JavaScript.';
    deskripsi.style.color = 'black';
});