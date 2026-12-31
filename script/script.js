document.addEventListener('DOMContentLoaded', () => {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            navbar.classList.add('bg-black');
        } else {
            navbar.classList.remove('bg-black');
        }
    });

    const mobileBtn = document.getElementById('mobileBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileBtn && mobileMenu) {
        mobileBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('hidden');
        });
    }

    const blogDropdownBtn = document.getElementById('blogDropdownBtn');
    const blogDropdownMenu = document.getElementById('blogDropdownMenu');
    const blogChevron = document.getElementById('blogChevron');

    if (blogDropdownBtn && blogDropdownMenu && blogChevron) {
        blogDropdownBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            blogDropdownMenu.classList.toggle('hidden');
            blogChevron.classList.toggle('rotate-180');
        });

        document.addEventListener('click', (e) => {
            if (!blogDropdownBtn.contains(e.target) && !blogDropdownMenu.contains(e.target)) {
                blogDropdownMenu.classList.add('hidden');
                blogChevron.classList.remove('rotate-180');
            }
        });
    }

    const mobileBlogBtn = document.getElementById('mobileBlogBtn');
    const mobileBlogMenu = document.getElementById('mobileBlogMenu');
    const mobileBlogChevron = document.getElementById('mobileBlogChevron');

    if (mobileBlogBtn && mobileBlogMenu && mobileBlogChevron) {
        mobileBlogBtn.addEventListener('click', () => {
            mobileBlogMenu.classList.toggle('hidden');
            mobileBlogChevron.classList.toggle('rotate-180');
        });
    }

    const karyaData = [
        {
            category: 'Puisi',
            title: 'Jejak Tinta di Ujung Senja',
            excerpt: 'Sajak tentang ingatan, bahasa, dan kata-kata yang menolak tenggelam ditelan waktu di sudut ruang belajar.',
            author: 'Ahmad Fauzi',
            image: 'img/karya-puisi.jpg'
        },
        {
            category: 'Esai',
            title: 'Menulis di Era Informasi Cepat',
            excerpt: 'Refleksi tentang pentingnya membaca perlahan dan menulis secara mendalam di tengah arus konten singkat.',
            author: 'Siti Aisyah Rahma',
            image: 'img/karya-esai.jpg'
        },
        {
            category: 'Kritik Sastra',
            title: 'Membaca Simbol dalam Sastra Arab Modern',
            excerpt: 'Telaah singkat mengenai pergeseran metafora identitas dan ruang sosial dalam karya-karya kontemporer.',
            author: 'M. Rizky Pratama',
            image: 'img/karya-kritik.jpg'
        },
        {
            category: 'Opini',
            title: 'Menghidupkan Kembali Budaya Diskusi Kampus',
            excerpt: 'Gagasan tentang bagaimana ruang literasi inklusif merawat nalar kritis dan keberanian berpendapat mahasiswa.',
            author: 'Nadia Putri Amalia',
            image: 'img/karya-opini.jpg'
        }
    ];

    const karyaMeta = document.getElementById('karyaMeta');
    const karyaTitle = document.getElementById('karyaTitle');
    const karyaExcerpt = document.getElementById('karyaExcerpt');
    const karyaCounter = document.getElementById('karyaCounter');
    const karyaDots = document.getElementById('karyaDots');
    const cardPrev = document.getElementById('cardPrev');
    const cardActive = document.getElementById('cardActive');
    const cardNext = document.getElementById('cardNext');
    const prevSlide = document.getElementById('prevSlide');
    const nextSlide = document.getElementById('nextSlide');
    const prevSlideMobile = document.getElementById('prevSlideMobile');
    const nextSlideMobile = document.getElementById('nextSlideMobile');

    if (karyaMeta && karyaTitle && karyaCounter && cardActive) {
        let currentIndex = 0;

        const formatNumber = (num) => String(num).padStart(2, '0');

        const renderDots = () => {
            if (!karyaDots) return;
            karyaDots.innerHTML = karyaData.map((_, i) => {
                const active = i === currentIndex;
                return `<button type="button" data-index="${i}" aria-label="Lihat karya ${i + 1}" class="h-0.5 transition-all cursor-pointer ${active ? 'w-5 bg-neutral-950' : 'w-3 bg-neutral-300 hover:bg-neutral-500'}"></button>`;
            }).join('');

            karyaDots.querySelectorAll('button').forEach((btn) => {
                btn.addEventListener('click', () => {
                    currentIndex = Number(btn.dataset.index);
                    renderSlider();
                });
            });
        };

        const renderSlider = () => {
            const total = karyaData.length;
            const prevIndex = (currentIndex - 1 + total) % total;
            const nextIndex = (currentIndex + 1) % total;

            const active = karyaData[currentIndex];
            const prev = karyaData[prevIndex];
            const next = karyaData[nextIndex];

            karyaMeta.textContent = `${active.category} · ${active.author}`;
            karyaTitle.textContent = active.title;
            if (karyaExcerpt) karyaExcerpt.textContent = active.excerpt;
            karyaCounter.innerHTML = `<span class="text-neutral-950">${formatNumber(currentIndex + 1)}</span> / ${formatNumber(total)}`;

            const activeImg = cardActive.querySelector('.active-img');
            if (activeImg) {
                activeImg.src = active.image;
                activeImg.alt = active.title;
            }

            if (cardPrev) {
                const prevImg = cardPrev.querySelector('.prev-img');
                if (prevImg) {
                    prevImg.src = prev.image;
                    prevImg.alt = prev.title;
                }
            }

            if (cardNext) {
                const nextImg = cardNext.querySelector('.next-img');
                if (nextImg) {
                    nextImg.src = next.image;
                    nextImg.alt = next.title;
                }
            }

            renderDots();
        };

        const goPrev = () => {
            currentIndex = (currentIndex - 1 + karyaData.length) % karyaData.length;
            renderSlider();
        };

        const goNext = () => {
            currentIndex = (currentIndex + 1) % karyaData.length;
            renderSlider();
        };

        if (prevSlide) prevSlide.addEventListener('click', goPrev);
        if (nextSlide) nextSlide.addEventListener('click', goNext);
        if (prevSlideMobile) prevSlideMobile.addEventListener('click', goPrev);
        if (nextSlideMobile) nextSlideMobile.addEventListener('click', goNext);
        if (cardPrev) cardPrev.addEventListener('click', goPrev);
        if (cardNext) cardNext.addEventListener('click', goNext);

        renderSlider();
    }

    const contactForm = document.getElementById('contactForm');
    const formMessage = document.getElementById('formMessage');

    if (contactForm && formMessage) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const nama = document.getElementById('nama').value.trim();
            const email = document.getElementById('email').value.trim();
            const kategori = document.getElementById('kategori').value.trim();
            const judul = document.getElementById('judul').value.trim();
            const pesan = document.getElementById('pesan').value.trim();

            const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

            formMessage.classList.remove('hidden', 'text-red-600', 'text-emerald-600');

            if (!nama || !email || !kategori || !judul || !pesan) {
                formMessage.textContent = 'Harap lengkapi semua kolom sebelum mengirim.';
                formMessage.classList.add('text-red-600');
                return;
            }

            if (!emailValid) {
                formMessage.textContent = 'Format email tidak valid.';
                formMessage.classList.add('text-red-600');
                return;
            }

            formMessage.textContent = `Terima kasih, ${nama}. Karya "${judul}" (${kategori}) berhasil disimulasikan dan siap ditinjau.`;
            formMessage.classList.add('text-emerald-600');
            contactForm.reset();
        });
    }
});
