const inputTugas = document.getElementById('input-tugas');
const btnTambah = document.getElementById('btn-tambah');
const daftarTugas = document.getElementById('daftar-tugas');
const sisaTugas = document.getElementById('sisa-tugas');
const btnHapusSelesai = document.getElementById('btn-hapus-selesai');

let dataTugas = JSON.parse(localStorage.getItem('tugas_harian')) || [];

function simpanData() {
    localStorage.setItem('tugas_harian', JSON.stringify(dataTugas));
}

function perbaruiRingkasan() {
    const jumlahBelumSelesai = dataTugas.filter((item) => !item.selesai).length;
    sisaTugas.textContent = `${jumlahBelumSelesai} tugas belum selesai`;
}

function tampilkanTugas() {
    daftarTugas.innerHTML = '';

    if (dataTugas.length === 0) {
        const liKosong = document.createElement('li');
        liKosong.textContent = 'Belum ada tugas hari ini';
        liKosong.className = 'pesan-kosong';
        daftarTugas.appendChild(liKosong);
        perbaruiRingkasan();
        return;
    }

    dataTugas.forEach((item, index) => {
        const li = document.createElement('li');
        if (item.selesai) {
            li.classList.add('selesai');
        }

        const span = document.createElement('span');
        span.textContent = item.teks;
        span.addEventListener('click', () => {
            dataTugas[index].selesai = !dataTugas[index].selesai;
            simpanData();
            tampilkanTugas();
        });

        const btnHapus = document.createElement('button');
        btnHapus.textContent = 'Hapus';
        btnHapus.className = 'btn-hapus';
        btnHapus.addEventListener('click', () => {
            dataTugas.splice(index, 1);
            simpanData();
            tampilkanTugas();
        });

        li.appendChild(span);
        li.appendChild(btnHapus);
        daftarTugas.appendChild(li);
    });

    perbaruiRingkasan();
}

function tambahTugas() {
    const teks = inputTugas.value.trim();
    if (teks === '') return;

    dataTugas.push({ teks: teks, selesai: false });
    inputTugas.value = '';
    simpanData();
    tampilkanTugas();
}

btnTambah.addEventListener('click', tambahTugas);

inputTugas.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        tambahTugas();
    }
});

btnHapusSelesai.addEventListener('click', () => {
    dataTugas = dataTugas.filter((item) => !item.selesai);
    simpanData();
    tampilkanTugas();
});

tampilkanTugas();