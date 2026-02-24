document.addEventListener('DOMContentLoaded', function() { ;
 
    let imagenes = [
      {img: './EventosGaleria/25demayo.jpg'},
      {img: './EventosGaleria/25demayo (2).jpg'},
      {img: './EventosGaleria/25demayo (3).jpg'},
      {img: './EventosGaleria/25demayo (4).jpg'},
      {img: './EventosGaleria/25demayo (5).jpg'},
      {img: './EventosGaleria/CumpleTartagal.jpg'},
      {img: './EventosGaleria/CumpleTartagal (2).jpg'},
      {img: './EventosGaleria/CumpleTartagal (3).jpg'},
      {img: './EventosGaleria/CumpleTartagal (11).jpg'},
      {img: './EventosGaleria/25demayo (6).jpg'},
      {img: './EventosGaleria/25demayo (7).jpg'},
      {img: './EventosGaleria/25demayo (8).jpg'},
      {img: './EventosGaleria/25demayo (9).jpg'},
      {img: './EventosGaleria/25demayo (10).jpg'},
      {img: './EventosGaleria/CumpleTartagal (4).jpg'},
      {img: './EventosGaleria/CumpleTartagal (5).jpg'},
      {img: './EventosGaleria/CumpleTartagal (6).jpg'},
      {img: './EventosGaleria/25demayo (11).jpg'},
      {img: './EventosGaleria/25demayo (12).jpg'},
      {img: './EventosGaleria/25demayo (13).jpg'},
      {img: './EventosGaleria/25demayo (14).jpg'},
      {img: './EventosGaleria/25demayo (15).jpg'},
      {img: './EventosGaleria/CumpleTartagal (7).jpg'},
      {img: './EventosGaleria/CumpleTartagal (8).jpg'},
      {img: './EventosGaleria/CumpleTartagal (9).jpg'},
      {img: './EventosGaleria/25demayo (16).jpg'},
      {img: './EventosGaleria/25demayo (17).jpg'},
      {img: './EventosGaleria/25demayo (18).jpg'},
      {img: './EventosGaleria/25demayo (19).jpg'},
      {img: './EventosGaleria/CumpleTartagal (10).jpg'}
  
     ]

let contador = 0
const contenedor = document.querySelector('.slideshow')
const overlay = document.querySelector('.overlay')
const galeria_imagenes = document.querySelectorAll('.galeria img')
const img_slideshow = document.querySelector('.slideshow img')


contenedor.addEventListener('click', function (event){
    let atras = contenedor.querySelector('.atras'),
        adelante = contenedor.querySelector('.adelante'),
        img = contenedor.querySelector('img'),
        tgt = event.target
    if (tgt == atras){
        if (contador > 0){
            img.src = imagenes [contador - 1].img
            contador--
        } else{
            img.src = imagenes[imagenes.length - 1].img
            contador = imagenes.length - 1
        }

    } else if (tgt == adelante) {
        if (contador < imagenes.length -1) {
            img.src = imagenes [contador + 1].img 
            contador++
        } else {
            img.src = imagenes [0].img
            contador = 0
        }
    }

   })
   
   Array.from(galeria_imagenes).forEach(img=> {
    img.addEventListener('click', event => {
        const imagen_seleccionada = +event.target.dataset.imgMostrar
        img_slideshow.src = imagenes[imagen_seleccionada].img
        contador = imagen_seleccionada
        overlay.style.opacity = 1
        overlay.style.visibility = 'visible'
    })
   })

   document.querySelector('.btn_cerrar').addEventListener('click', () => {
    overlay.style.opacity = 0
    overlay.style.visibility = 'hidden'
   }) 
})
