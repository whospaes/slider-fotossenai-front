const API_URL = 'https://slider-fotossenai-back.onrender.com/fotos'

const imgElement = document.getElementById('imagem')
const legendaElement = document.getElementById('legenda')
const dataElement = document.getElementById('data')

let currentIndex = 0
let imagesData = []
let slideInterval = null

// Buscar as imagens da API
async function fetchImages() {
    try {
        const response = await fetch(API_URL)
        if (!response.ok) {
            throw new Error('Erro ao carregar as imagens')
        }

        imagesData = await response.json()

        if (imagesData.length > 0) {
            renderCurrentImage()
            startAutoPlay()
        } else {
            legendaElement.textContent = 'Nenhuma imagem encontrada.'
        }
    } catch (error) {
        console.error(error)
        legendaElement.textContent = 'Erro ao carregar imagens. Verifique a API.'
    }
}

// Renderizar a imagem atual no HTML
function renderCurrentImage() {
    const imagemAtual = imagesData[currentIndex]
    imgElement.src = imagemAtual.imagem
    imgElement.alt = imagemAtual.legenda
    legendaElement.textContent = imagemAtual.legenda
    dataElement.textContent = `Data: ${imagemAtual.data}`
}

// Função para ir para a próxima imagem
function proximo() {
    currentIndex = (currentIndex + 1) % imagesData.length
    renderCurrentImage()
    resetAutoPlay()
}

// Função para voltar para a imagem anterior
function anterior() {
    currentIndex = (currentIndex - 1 + imagesData.length) % imagesData.length
    renderCurrentImage()
    resetAutoPlay()
}

// Auto play
function startAutoPlay() {
    slideInterval = setInterval(() => {
        proximo()
    }, 5000)
}

// Resetar autoplay ao trocar manualmente
function resetAutoPlay() {
    clearInterval(slideInterval)
    startAutoPlay()
}

document.addEventListener('DOMContentLoaded', fetchImages)
