// Menu show / hidden
const navMenu = document.getElementById('nav-menu')
const navToggle = document.getElementById('nav-toggle')
const navClose = document.getElementById('nav-close')

// Show
// If navToggle is present, add show-menu class to navMenu
if(navToggle){
    navToggle.addEventListener('click', () => {
        navMenu.classList.add('show-menu')
    })
}

// Hide

// If navClose is clicked, remove class show-menu
if(navClose){
    navClose.addEventListener('click', () => {
        navMenu.classList.remove('show-menu')
    })
}

// Active link scroll sections
const sections = document.querySelectorAll('section[id]')

function scrollActive(){
    const scrollY = window.pageYOffset

    sections.forEach(current =>{
        const sectionHeight = current.offsetHeight
        const sectionTop = current.offsetTop - 50;
        sectionId = current.getAttribute('id')

        if(scrollY > sectionTop && scrollY <= sectionTop + sectionHeight){
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.add('active-link')
        }else{
            document.querySelector('.nav__menu a[href*=' + sectionId + ']').classList.remove('active-link')
        }
    })
}
window.addEventListener('scroll', scrollActive)


// Change background header
function scrollHeader(){
    const nav = document.getElementById('header')
    // When the scroll is greater than 200 viewport height, add the scroll-header class to the header tag
    if(this.scrollY >= 80) nav.classList.add('scroll-header'); else nav.classList.remove('scroll-header')
}
window.addEventListener('scroll', scrollHeader)


// Show scroll to top
function scrollUp(){
    const scrollUp = document.getElementById('scroll-up');
    // When the scroll is higher than 560 viewport height, add the show-scroll class to the a tag with the scroll-top class
    if(this.scrollY >= 560) scrollUp.classList.add('show-scroll'); else scrollUp.classList.remove('show-scroll')
}
window.addEventListener('scroll', scrollUp)

// Remove Menu for Mobile
const navLink = document.querySelectorAll('.nav__link')

function linkAction() {
    const navMenu = document.getElementById('nav-menu')
    // If nav__link is clicked, remove class show-menu
    // Similar to navClose but applies to all nav__link
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', linkAction))


// Skills
const skillsContent = document.getElementsByClassName('skills__content')
const skillsHeader = document.querySelectorAll('.skills__header')

// Animates the list's height between 0 and its full height. CSS can't transition
// to height: auto, so we animate to the measured pixel height, then hand the
// height back to the CSS classes when the transition ends.
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

function skillsToggle(){
    const content = this.parentNode
    const list = content.querySelector('.skills__list')
    const opening = content.classList.contains('skills__close')

    // Respect the system "reduce motion" setting: just switch, no animation
    if(reduceMotion.matches){
        content.classList.toggle('skills__open', opening)
        content.classList.toggle('skills__close', !opening)
        return
    }

    // Start from the current height (also right if clicked mid-animation)
    list.style.height = list.getBoundingClientRect().height + 'px'
    content.classList.toggle('skills__open', opening)
    content.classList.toggle('skills__close', !opening)
    list.offsetHeight // force the browser to apply the start height first

    list.style.height = opening ? list.scrollHeight + 'px' : '0px'

    list.addEventListener('transitionend', function done(e){
        if(e.propertyName !== 'height') return
        list.style.height = '' // back to the class: max-content when open, 0 when closed
        list.removeEventListener('transitionend', done)
    })
}

skillsHeader.forEach((el) => {
    el.addEventListener('click', skillsToggle)
})


// Qualification
const tabs = document.querySelectorAll('[data-target]')
const tabContents = document.querySelectorAll('[data-content]')

tabs.forEach(tab => {
    tab.addEventListener('click', ()=> {
        const target = document.querySelector(tab.dataset.target)

        tabContents.forEach(tabContent => {
            tabContent.classList.remove('qualification__active')
        })
        target.classList.add('qualification__active')

        tabs.forEach(tab => {
            tab.classList.remove('qualification__active')
        })
        tab.classList.add('qualification__active')
    })
})


// Services Modal
const modalViews = document.querySelectorAll('.services__modal')
const modalButtons = document.querySelectorAll('.services__button')
const modalClose = document.querySelectorAll('.services__modal-close')

let modal = function(modalClick){
    modalViews[modalClick].classList.add('active-modal')
}

modalButtons.forEach((modalButton, i) =>{
    modalButton.addEventListener('click', ()=>{
        modal(i)
    })
})

modalClose.forEach((modalClose) => {
    modalClose.addEventListener('click', () => {
        modalViews.forEach((modalView) => {
            modalView.classList.remove('active-modal')
        })
    })
})

// Swiper
let swiper = new Swiper('.portfolio__container', {
    cssMode: true,
    loop: true,

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    // mousewheel: true,
    // keyboard: true,
});

// Theme Change
const themeButton = document.getElementById('theme-button')
const darkTheme = 'dark-theme'
const iconTheme = 'uil-sun'

// Previously selected topic (if user selected)
const selectedTheme = localStorage.getItem('selected-theme')
const selectedIcon = localStorage.getItem('selected-icon')

// We obtain the current theme that the interface has by validating the dark-theme class
const getCurrentTheme = () => document.body.classList.contains(darkTheme) ? 'dark' : 'light'
const getCurrentIcon = () => themeButton.classList.contains(iconTheme) ? 'uil-moon' : 'uil-sun'

// We validate if the user previously chose a topic
if (selectedTheme) {
  // If the validation is fulfilled, we ask what the issue was to know if we activated or deactivated the dark
  document.body.classList[selectedTheme === 'dark' ? 'add' : 'remove'](darkTheme)
  themeButton.classList[selectedIcon === 'uil-moon' ? 'add' : 'remove'](iconTheme)
}

// Activate / deactivate the theme manually with the button
themeButton.addEventListener('click', () => {
    // Add or remove the dark / icon theme
    document.body.classList.toggle(darkTheme)
    themeButton.classList.toggle(iconTheme)
    // We save the theme and the current icon that the user chose
    localStorage.setItem('selected-theme', getCurrentTheme())
    localStorage.setItem('selected-icon', getCurrentIcon())
})


/*==================== RESUME LINK ====================*/
// GitHub Pages can't list folders, so ask the GitHub API which PDF is in assets/PDF
// and point the download button at it. The href in index.html stays as a fallback.
const resumeLink = document.getElementById('resume-link')

if (resumeLink) {
    fetch('https://api.github.com/repos/luongtrantronghuy/luongtrantronghuy.github.io/contents/assets/PDF')
        .then(res => res.ok ? res.json() : Promise.reject(res.status))
        .then(files => {
            const pdf = files.find(f => f.type === 'file' && f.name.toLowerCase().endsWith('.pdf'))
            if (pdf) resumeLink.href = 'assets/PDF/' + encodeURIComponent(pdf.name)
        })
        .catch(() => { /* keep the fallback href */ })
}
