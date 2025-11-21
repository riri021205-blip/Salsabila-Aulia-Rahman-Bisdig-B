
        //  Kode document.addEventListener('DOMContentLoaded', function() { ... }); berfungsi sebagai gerbang utama untuk semua logika JavaScript Anda. Tujuannya adalah memastikan bahwa semua elemen HTML (seperti tombol dan tampilan kalkulator) telah selesai dibuat dan tersedia di Document Object Model (DOM) sebelum kode mencoba untuk mengakses atau memanipulasinya. Dengan cara ini, Anda mencegah terjadinya error di mana script mencoba berinteraksi dengan elemen yang belum dimuat browser, sehingga menjamin kalkulator dapat berfungsi dengan benar segera setelah struktur halamannya siap. 
        document.addEventListener('DOMContentLoaded', function() {
            
            //  Tiga baris kode ini adalah langkah inisialisasi elemen yang sangat mendasar dalam JavaScript, yang bertugas menghubungkan logika kode dengan antarmuka pengguna (UI) di HTML. Mereka secara spesifik memilih dan menyimpan referensi ke tiga komponen utama kalkulator: elemen tampilan (display), elemen gambar status (statusImage), dan koleksi dari semua tombol (buttons). Dengan menyimpan referensi ini dalam variabel konstanta, kode JavaScript dapat dengan mudah membaca, menulis, atau mendengarkan interaksi pada elemen-elemen tersebut di langkah-langkah berikutnya.
            const display = document.getElementById('display');
            const statusImage = document.getElementById('statusImage');
            const buttons = document.querySelectorAll('.btn-calc');

            //  Tiga konstanta ini berfungsi sebagai repositori alamat gambar yang akan digunakan untuk memperbarui elemen visual status pada kalkulator. Dengan menyimpan URL untuk kondisi Normal, Sukses, dan Error di awal, kode JavaScript (khususnya fungsi changeImage) dapat secara efisien dan dinamis mengubah gambar yang ditampilkan di antarmuka pengguna, memberikan umpan balik visual yang cepat dan intuitif kepada pengguna mengenai kondisi terkini dari proses perhitungan.
            const imgNormal = 'https://placehold.co/400x100/374151/E5E7EB?text=Kalkulator';
            const imgSuccess = 'https://placehold.co/400x100/16A34A/FFFFFF?text=Sukses!';
            const imgError = 'https://placehold.co/400x100/DC2626/FFFFFF?text=Error!';

            /**
              Fungsi changeImage adalah mekanisme umpan balik visual utama kalkulator. Fungsi ini menerima status (seperti 'success', 'error', atau lainnya) dan menggunakannya untuk secara dinamis memanipulasi atribut sumber (src) dari elemen gambar status di HTML. Tujuannya adalah memberikan indikasi visual yang jelas kepada pengguna: warna hijau untuk hasil sukses, warna merah untuk kesalahan, dan gambar normal ketika kalkulator siap. Ini membuat antarmuka pengguna lebih interaktif dan informatif.
             */
            function changeImage(state) {
                if (state === 'success') {
                    statusImage.src = imgSuccess;
                    statusImage.alt = "Perhitungan Sukses";
                } else if (state === 'error') {
                    statusImage.src = imgError;
                    statusImage.alt = "Error Perhitungan";
                } else {
                    //  Bagian else ini dijalankan jika kondisi sebelumnya (misalnya tampilan kosong atau error) tidak terpenuhi. Di dalamnya, statusImage.src = imgNormal mengubah gambar status kalkulator kembali ke kondisi normal, dan statusImage.alt = "Status Kalkulator" memberikan deskripsi alternatif untuk aksesibilitas. Secara keseluruhan, kode ini memastikan tampilan kalkulator kembali ke keadaan default ketika tidak ada error atau hasil perhitungan khusus, sehingga pengguna melihat indikator status yang netral.
                    statusImage.src = imgNormal;
                    statusImage.alt = "Status Kalkulator";
                }
            }

            /**
              Secara singkat, fungsi clearDisplay() digunakan untuk mengatur ulang kalkulator atau tampilan data dengan menghapus semua input yang terlihat dan mengembalikan elemen visual (gambar) ke keadaan normal.
             */
            function clearDisplay() {
                display.value = '';
                changeImage('normal'); // Memanggil function untuk merubah gambar
            }

            /**
              Secara singkat, fungsi deleteLastChar() bertindak sebagai tombol "Backspace" yang menghapus satu karakter dari ujung kanan tampilan setiap kali dipanggil.
             */
            function deleteLastChar() {
                display.value = display.value.slice(0, -1);
            }

            /**
              Fungsi appendToDisplay(value) digunakan untuk menambahkan teks atau angka ke dalam sebuah elemen input bernama display. Setiap kali fungsi ini dipanggil, nilai yang dikirim melalui parameter value akan disisipkan di akhir isi display dengan menggunakan operator +=. Dengan kata lain, fungsi ini berguna untuk memperbarui tampilan secara bertahap, misalnya saat membuat kalkulator yang menambahkan setiap tombol yang ditekan ke layar.
             */
            function appendToDisplay(value) {
                display.value += value;
            }

            /**
              Fungsi calculateResult() bertujuan memproses hasil perhitungan. Pada bagian kode ini, fungsi terlebih dahulu memeriksa apakah nilai pada display kosong. Jika display.value kosong, maka fungsi changeImage('error') dipanggil untuk menampilkan indikator kesalahan, kemudian teks "Kosong!" ditampilkan pada layar. Setelah itu, setTimeout(clearDisplay, 1500) digunakan untuk menghapus tampilan secara otomatis setelah 1,5 detik. Blok ini memastikan pengguna diberi peringatan jika mencoba menghitung tanpa memasukkan angka terlebih dahulu.
             */
            function calculateResult() {
                //  Fungsi calculateResult() ini bertujuan untuk menghitung ekspresi matematika yang ada di display. Pada bagian kode yang ditunjukkan, fungsi terlebih dahulu memeriksa apakah display.value kosong. Jika kosong, fungsi changeImage('error') dipanggil untuk menampilkan indikator visual error, dan display.value = 'Kosong!' menampilkan pesan kepada pengguna bahwa tidak ada input. Secara keseluruhan, bagian ini berfungsi sebagai pemeriksaan awal untuk mencegah kalkulasi pada input kosong dan memberi notifikasi visual serta teks kepada pengguna.
                if (display.value === '') {
                    changeImage('error');
                    display.value = 'Kosong!';
                    //  Baris setTimeout(clearDisplay, 1500); digunakan untuk menghapus isi display secara otomatis setelah 1,5 detik. Hal ini memberikan waktu bagi pengguna untuk melihat pesan "Kosong!" sebelum layar dibersihkan. Perintah return; memastikan bahwa eksekusi fungsi calculateResult() dihentikan setelah menangani kasus input kosong, sehingga perhitungan tidak dijalankan. Secara keseluruhan, bagian kode ini memberikan feedback visual sementara dan mencegah kesalahan perhitungan saat input kosong.
                    setTimeout(clearDisplay, 1500);
                    return;
                }

                try {
                    //  Kode di dalam blok try ini berfungsi untuk menghitung ekspresi matematika yang ditulis pada display. Variabel result menyimpan hasil perhitungan menggunakan eval(), namun sebelum dihitung, ekspresi tersebut diubah terlebih dahulu dengan replace(/%/g, '/100'). Bagian replace ini mengonversi tanda persen (%) menjadi pembagian 100, sehingga input seperti “50%” bisa dihitung dengan benar. Secara keseluruhan, bagian kode ini bertugas menyiapkan dan menghitung ekspresi yang dimasukkan pengguna dengan tetap menangani simbol persen secara tepat.
                    let result = eval(display.value
                        .replace(/%/g, '/100') //  Jelaskan Kodingan ini apa 
                    ); 
                    
                    //  Bagian kode ini berfungsi untuk memvalidasi hasil perhitungan sebelum ditampilkan. Pertama, isFinite(result) digunakan untuk memeriksa apakah hasil tersebut adalah angka yang valid dan bukan Infinity atau NaN. Jika valid, maka hasil ditampilkan ke display dan fungsi changeImage('success') dijalankan untuk menampilkan indikator keberhasilan. Namun, jika hasilnya tidak valid, kode akan memicu error dengan throw new Error("Hasil tidak valid") sehingga proses dapat ditangani oleh blok catch. Secara keseluruhan, bagian ini memastikan bahwa hanya hasil perhitungan yang valid yang akan ditampilkan kepada pengguna.
                    if (isFinite(result)) {
                        display.value = result;
                        changeImage('success'); //  Baris changeImage('success') digunakan untuk mengganti tampilan gambar atau ikon menjadi mode “berhasil” setelah hasil perhitungan dinyatakan valid. Ini memberi feedback visual bahwa proses berjalan dengan benar. Jika kondisi tidak terpenuhi dan hasil dianggap tidak valid, maka perintah throw new Error("Hasil tidak valid") akan memicu error sehingga eksekusi berpindah ke blok catch. Secara keseluruhan, bagian kode ini memastikan pengguna mendapat respons visual ketika perhitungan berhasil, dan memberi penanganan kesalahan ketika hasil tidak dapat diterima.
                    } else {
                        throw new Error("Hasil tidak valid");
                    }

                } catch (error) {
                    console.error("Error kalkulasi:", error);
                    display.value = 'Error';
                    changeImage('error'); //  Blok catch (error) dijalankan ketika terjadi kesalahan pada proses perhitungan di dalam blok try. Di dalamnya, pesan error dicetak ke console menggunakan console.error(), kemudian tampilan pada display diganti menjadi tulisan "Error" untuk memberi tahu pengguna bahwa terjadi masalah. Baris changeImage('error') digunakan untuk menampilkan ikon atau gambar yang menunjukkan kondisi error sebagai umpan balik visual. Setelah itu, setTimeout(clearDisplay, 1500) akan menghapus tampilan secara otomatis setelah 1,5 detik. Secara keseluruhan, bagian ini menangani kesalahan dengan rapi sekaligus memberi notifikasi visual dan teks kepada pengguna.
                    setTimeout(clearDisplay, 1500);
                }
            }


            //  Kode ini berfungsi untuk memberikan aksi pada setiap tombol yang ada. Baris buttons.forEach(button => { ... }) akan menelusuri seluruh elemen tombol satu per satu. Setiap tombol kemudian diberi event listener melalui button.addEventListener('click', ...) yang membuat fungsi dijalankan ketika tombol diklik. Di dalamnya, const value = button.getAttribute('data-value') digunakan untuk mengambil nilai yang tersimpan pada atribut data-value dari tombol tersebut. Secara keseluruhan, bagian kode ini memastikan bahwa setiap tombol dapat mengirim nilai yang benar saat diklik sehingga bisa diproses oleh fungsi kalkulator.
            buttons.forEach(button => {
                button.addEventListener('click', () => {
                    const value = button.getAttribute('data-value');

                    //  Bagian kode switch(value) digunakan untuk menentukan aksi apa yang harus dilakukan berdasarkan nilai tombol yang ditekan. Ketika nilai yang diterima adalah 'C', maka program akan menjalankan perintah khusus yang sesuai untuk tombol Clear (biasanya menghapus tampilan). Struktur switch ini mempermudah pengelompokan berbagai tindakan berdasarkan jenis input tombol. Secara keseluruhan, bagian ini berfungsi sebagai pengontrol logika untuk setiap jenis tombol dalam kalkulator.
                    switch(value) {
                        case 'C':
                            //  Bagian kode clearDisplay(); di dalam case 'C' berfungsi untuk menghapus seluruh isi tampilan ketika tombol C ditekan. Perintah break memastikan program keluar dari blok case tersebut setelah menjalankan fungsinya. Selanjutnya, ketika nilai yang diterima adalah 'DEL', program akan masuk ke case berikutnya untuk menangani perintah menghapus satu karakter. Secara keseluruhan, bagian ini mengatur respons kalkulator terhadap tombol C dan DEL, masing-masing untuk menghapus seluruh tampilan dan menghapus satu karakter terakhir.
                            clearDisplay();
                            break;
                        case 'DEL':
                            //  Pada bagian case 'DEL':, program menentukan bahwa jika tombol yang ditekan adalah DEL, maka fungsi deleteLastChar() harus dijalankan. Fungsi ini umumnya digunakan untuk menghapus satu karakter terakhir pada tampilan, mirip seperti tombol backspace. Setelah itu, break digunakan agar program keluar dari blok case tersebut dan tidak menjalankan case lain. Ketika nilai tombol adalah '=', program akan beralih ke case berikutnya untuk memproses perhitungan. Secara keseluruhan, bagian ini mengatur aksi khusus untuk tombol DEL dan mempersiapkan logika ketika tombol sama dengan (=) ditekan.
                            deleteLastChar();
                            break;
                        case '=':
                            //  Pada bagian case '=':, program menentukan bahwa jika tombol yang ditekan adalah tanda sama dengan (=), maka fungsi calculateResult() dijalankan untuk menghitung ekspresi matematika yang ada di tampilan. Setelah perhitungan dilakukan, break memastikan eksekusi keluar dari blok case agar tidak mengeksekusi case lain. Bagian default berikutnya menangani semua tombol yang tidak secara khusus disebutkan sebelumnya, sehingga memungkinkan penanganan nilai numerik atau operator lainnya. Secara keseluruhan, bagian ini menghubungkan tombol = dengan fungsi kalkulasi utama dan memastikan logika tombol berjalan tertib.
                            calculateResult();
                            break;
                        default:
                            //  Bagian kode ini menangani tombol-tombol selain C, DEL, dan = (misalnya angka atau operator). Pertama, if (statusImage.src === imgSuccess || statusImage.src === imgError) memeriksa apakah gambar status saat ini menunjukkan keberhasilan (success) atau kesalahan (error); jika iya, clearDisplay() dipanggil untuk membersihkan tampilan sebelum menambahkan input baru. Setelah itu, appendToDisplay(value) menambahkan nilai tombol yang ditekan ke tampilan. break digunakan untuk menghentikan eksekusi case saat ini. Secara keseluruhan, bagian ini memastikan input baru ditambahkan dengan benar sambil membersihkan tampilan jika sebelumnya menunjukkan hasil atau error.
                            if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                                clearDisplay();
                            }
                            appendToDisplay(value);
                            break;
                    }
                });
            });

            //  Kode ini menambahkan event listener untuk seluruh dokumen agar kalkulator bisa dikontrol menggunakan keyboard. Dengan document.addEventListener('keydown', (e) => {...}), setiap kali pengguna menekan tombol, program menangkap nilai tombol melalui e.key. Jika tombol berupa angka, titik, atau operator matematika, nilai tersebut ditambahkan ke tampilan dengan appendToDisplay(), dan tampilan dibersihkan terlebih dahulu jika sebelumnya menunjukkan hasil atau error. Jika tombol Enter atau = ditekan, fungsi calculateResult() dijalankan untuk menghitung ekspresi. Tombol Backspace menghapus satu karakter terakhir, sedangkan Escape atau C membersihkan seluruh tampilan. Semua aksi menggunakan e.preventDefault() untuk mencegah perilaku bawaan browser. Secara keseluruhan, kode ini memungkinkan interaksi kalkulator melalui keyboard dengan cara yang responsif dan intuitif.
            document.addEventListener('keydown', (e) => {
                const key = e.key;

                if (key >= '0' && key <= '9' || key === '.' || key === '+' || key === '-' || key === '*' || key === '/' || key === '%') {
                    if (statusImage.src === imgSuccess || statusImage.src === imgError) {
                        clearDisplay();
                    }
                    appendToDisplay(key);
                    e.preventDefault();
                } else if (key === 'Enter' || key === '=') {
                    calculateResult();
                    e.preventDefault();
                } else if (key === 'Backspace') {
                    deleteLastChar();
                    e.preventDefault();
                } else if (key === 'Escape' || key.toLowerCase() === 'c') {
                    clearDisplay();
                    e.preventDefault();
                }
            });

        });
    