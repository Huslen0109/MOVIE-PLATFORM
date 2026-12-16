// ===== Kinonii delgerengvi tsonh =====
// (.zurg) dr darahad tuhain kinonii zurag, ner , medeelel, traileriin holboos garna.
// Ner, on zurgiig kartaas uuruus n unshna. Busad medeelliig .zurg-iin data-* shinjees awna.
// datar-genre="Action , Sci-Fi" data-time="3h 1m" data-desc="..." data-trailer="https://..."
// data-trailer uguugvi bol Youtube deer "<ner>trailer" gj haisn holboos awtomataar garna.

const modal = document.querySelector('.movie-modal');
const modalPoster = modal.querySelector('.modal-poster');
const modalTitle = modal.querySelector('.modal-title');
const modalYear = modal.querySelector('.modal-year');
const modalGenre = modal.querySelector('.modal-genre');
const modalTime = modal.querySelector('.modal-time');
const modalDesc = modal.querySelector('.modal-desc');
const modalTrailer = modal.querySelector('.modal-trailer');

function openMovie(card) {
    const img = card.querySelector('img');
    const ner = card.querySelector('.ner');
    const yearEl = ner.querySelector('p');
    // .ner iin ehnii text = kinonii ner (<p. dotorh oniig oruulku)
    const title = ner.firstChild.textContent.trim();
    const year = yearEl ? yearEl.textContent.replace(/[()]/g,'').trim() : '';
        modalPoster.src = img.src;
        modalPoster.alt = title;
        modalTitle.textContent = title;
        modalYear.textContent = year;
        modalGenre.textContent = card.dataset.genre || '';
        modalTime.textContent = card.dataset.time || '';
        modalDesc.textContent = card.dataset.desc || 'Medeelel udahgui nemegdene.';
        modalTrailer.href = card.dataset.trailer || 'https://www.youtube.com/results?search_query=' + encodeURIComponent(title + ' trailer');
        modal.classList.add('is-open');
        document.body.classList.add('modal-is-open');
}

function closeMovie() {
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-is-open');
}

document.querySelectorAll('.zurg').forEach((card) => {
    card.addEventListener('click', () => openMovie(card));
});

modal.querySelector('.modal-close').addEventListener('click', closeMovie);

//Tsagaan hairtsgaas gadna (baraan dewsger deer) haragdana
modal.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeMovie();
    }
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeMovie();
    }
});