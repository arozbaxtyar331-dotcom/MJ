// Simple interactive flow for demo
document.addEventListener('DOMContentLoaded',()=>{
  const stepCities=document.getElementById('step-cities')
  const stepType=document.getElementById('step-type')
  const stepApartments=document.getElementById('step-apartments')
  const citiesDiv=document.getElementById('cities')
  const apartmentList=document.getElementById('apartment-list')
  const restart=document.getElementById('restart')

  // When a city is chosen, show type step
  citiesDiv.addEventListener('click', e => {
    const btn = e.target.closest('button')
    if (!btn) return
    stepCities.classList.add('hidden')
    stepType.classList.remove('hidden')
  })

  // Choose property type
  stepType.addEventListener('click', e => {
    const btn = e.target.closest('button')
    if (!btn) return
    const type = btn.dataset.type
    if (type === 'apartment') showApartments()
    else showHouseMessage()
  })

  function showApartments(){
    stepType.classList.add('hidden')
    stepApartments.classList.remove('hidden')
    apartmentList.innerHTML=''
    const apartments = [
      {img: 'images/apartment1.jpg'},
      {img: 'images/apartment2.jpg'}
    ]

    // create image cards (no duplicate details per card)
    apartments.forEach(a => {
      const card = document.createElement('div')
      card.className = 'card'
      const img = document.createElement('img')
      img.src = a.img
      img.alt = 'apartment'
      img.style.cursor = 'zoom-in'
      img.onerror = function () {
        this.src = 'data:image/svg+xml;utf8,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"><rect width="100%" height="100%" fill="#eee"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#aaa" font-size="20">Image missing</text></svg>`)
      }
      // open lightbox on click
      img.addEventListener('click', () => openLightbox(img.src))
      card.appendChild(img)
      apartmentList.appendChild(card)
    })

    // add a single details block under the images
    const details = document.createElement('div')
    details.className = 'details-block'
    details.innerHTML = `<div class="price">Price: 100,000$</div><div class="size">200 m</div>`
    apartmentList.insertAdjacentElement('afterend', details)
  }

  function showHouseMessage(){
    stepType.classList.add('hidden')
    stepApartments.classList.remove('hidden')
    apartmentList.innerHTML = '<p style="padding:12px;text-align:center;color:var(--muted)">House option selected — demo only shows apartments. Click Start over to return.</p>'
  }

  restart.addEventListener('click',()=>{
    stepApartments.classList.add('hidden')
    stepCities.classList.remove('hidden')
  })

  // lightbox modal functions
  function openLightbox(src){
    // if overlay already exists, update image
    let overlay=document.querySelector('.lightbox-overlay')
    if(!overlay){
      overlay=document.createElement('div')
      overlay.className='lightbox-overlay'
      const img=document.createElement('img')
      img.src=src
      img.alt='large'
      const close=document.createElement('button')
      close.className='close'
      close.innerHTML='✕'
      close.addEventListener('click', closeLightbox)
      overlay.addEventListener('click', function(e){ if(e.target===overlay) closeLightbox() })
      overlay.appendChild(close)
      overlay.appendChild(img)
      document.body.appendChild(overlay)
      document.addEventListener('keydown', onKey)
    } else {
      const img=overlay.querySelector('img')
      img.src=src
      overlay.style.display='flex'
    }
  }

  function closeLightbox(){
    const overlay=document.querySelector('.lightbox-overlay')
    if(overlay) overlay.style.display='none'
    document.removeEventListener('keydown', onKey)
  }

  function onKey(e){ if(e.key==='Escape') closeLightbox() }
})
