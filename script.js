const projects = [
    {
        title: "Klasyczna Jodelka",
        desc: "Renowacja starego parkietu dębowego. Szlifowanie bezpyłowe i trzykrotne lakierowanie.",
        photos: [
            "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80",
            "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        title: "Schody Jesionowe",
        desc: "Kompleksowa odnowa schodów z drewna jesionowego. Usunięcie starej farby i nałożenie twardego oleju.",
        photos: [
            "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=1200&q=80"
        ]
    },
    {
        title: "Deska Barlinecka",
        desc: "Odświeżenie zniszczonej deski barlineckiej w salonie o powierzchni 40m2.",
        photos: [
            "https://placehold.co/1200x800/ebebeb/111?text=Deska+Przed",
            "https://placehold.co/1200x800/c7c7c7/111?text=Deska+W+trakcie",
            "https://placehold.co/1200x800/d9d9d9/111?text=Deska+Po"
        ]
    }
];

let currentProjectIndex = 0;
let currentPhotoIndex = 0;

const mainImage = document.getElementById("mainImage");
const projectTitle = document.getElementById("projectTitle");
const projectDesc = document.getElementById("projectDesc");
const projectCounter = document.getElementById("projectCounter");

const modal = document.getElementById("fullscreenModal");
const modalImage = document.getElementById("modalImage");
const modalPrevBtn = document.getElementById("modalPrevBtn");
const modalNextBtn = document.getElementById("modalNextBtn");
const photoPrevBtn = document.getElementById("photoPrevBtn");
const photoNextBtn = document.getElementById("photoNextBtn");

function updateProjectSlider() {
    const currentProject = projects[currentProjectIndex];
    projectTitle.textContent = currentProject.title;
    projectDesc.textContent = currentProject.desc;
    projectCounter.textContent = `${currentProjectIndex + 1}/${projects.length}`;
    updatePhotoSlider();
}

function updatePhotoSlider() {
    const currentProject = projects[currentProjectIndex];
    if (currentProject.photos.length > 0) {
        mainImage.style.opacity = 0;
        setTimeout(() => {
            mainImage.src = currentProject.photos[currentPhotoIndex];
            mainImage.style.opacity = 1;
        }, 150);
    }

    if (currentProject.photos.length <= 1) {
        photoPrevBtn.style.display = "none";
        photoNextBtn.style.display = "none";
    } else {
        photoPrevBtn.style.display = "flex";
        photoNextBtn.style.display = "flex";
    }
}

document.getElementById("nextProjectBtn").addEventListener("click", () => {
    currentProjectIndex = (currentProjectIndex + 1) % projects.length;
    currentPhotoIndex = 0;
    updateProjectSlider();
});

document.getElementById("prevProjectBtn").addEventListener("click", () => {
    currentProjectIndex = (currentProjectIndex - 1 + projects.length) % projects.length;
    currentPhotoIndex = 0;
    updateProjectSlider();
});

document.getElementById("photoNextBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    const currentProject = projects[currentProjectIndex];
    currentPhotoIndex = (currentPhotoIndex + 1) % currentProject.photos.length;
    updatePhotoSlider();
});

document.getElementById("photoPrevBtn").addEventListener("click", (e) => {
    e.stopPropagation();
    const currentProject = projects[currentProjectIndex];
    currentPhotoIndex = (currentPhotoIndex - 1 + currentProject.photos.length) % currentProject.photos.length;
    updatePhotoSlider();
});

function openFullscreen() {
    modal.style.display = "block";
    updateModalImage();
    const currentProject = projects[currentProjectIndex];
    if (currentProject.photos.length <= 1) {
        modalPrevBtn.style.display = "none";
        modalNextBtn.style.display = "none";
    } else {
        modalPrevBtn.style.display = "flex";
        modalNextBtn.style.display = "flex";
    }
}

function closeFullscreen() {
    modal.style.display = "none";
}

function updateModalImage() {
    const currentProject = projects[currentProjectIndex];
    modalImage.src = currentProject.photos[currentPhotoIndex];
}

function changeModalPhoto(direction) {
    const currentProject = projects[currentProjectIndex];
    currentPhotoIndex = (currentPhotoIndex + direction + currentProject.photos.length) % currentProject.photos.length;
    updateModalImage();
    updatePhotoSlider();
}

document.addEventListener('keydown', function(event) {
    if (event.key === "Escape") closeFullscreen();
});

const sections = document.querySelectorAll('.fullscreen-section');
const dots = document.querySelectorAll('.side-nav .dot');

function activateDot(index) {
    dots.forEach(dot => dot.classList.remove('active'));
    if(dots[index]) dots[index].classList.add('active');
}

window.addEventListener('scroll', () => {
    sections.forEach((section, index) => {
        const top = section.offsetTop;
        const height = section.clientHeight;
        if (window.scrollY >= top - height / 3) {
            activateDot(index);
        }
    });
});

const hamburgerBtn = document.getElementById('hamburgerBtn');
const navLinks = document.getElementById('navLinks');
hamburgerBtn.addEventListener('click', () => navLinks.classList.toggle('active'));
navLinks.querySelectorAll('a').forEach(item => item.addEventListener('click', () => navLinks.classList.remove('active')));

updateProjectSlider();