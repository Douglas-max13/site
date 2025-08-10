document.querySelectorAll('.dropdown').forEach(function(drop) {
    drop.addEventListener('mouseenter', function() {
        this.querySelector('.dropdown-content').style.display = 'block';
    });
    drop.addEventListener('mouseleave', function() {
        this.querySelector('.dropdown-content').style.display = 'none';
    });
});

// Carrossel Simples
let currentIndex = 0;
const produtos = document.querySelectorAll('.carrossel .produto');
const total = produtos.length;

function mostrarProduto(index) {
    produtos.forEach((el, i) => {
        el.style.display = (i === index) ? 'block' : 'none';
    });
}

document.getElementById('carrossel-prev')?.addEventListener('click', function() {
    currentIndex = (currentIndex - 1 + total) % total;
    mostrarProduto(currentIndex);
});
document.getElementById('carrossel-next')?.addEventListener('click', function() {
    currentIndex = (currentIndex + 1) % total;
    mostrarProduto(currentIndex);
});

if (produtos.length > 0) mostrarProduto(currentIndex);