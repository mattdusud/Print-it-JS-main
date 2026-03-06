const slides = [
	{
		"image":"slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"slide2.jpg",
		"tagLine":"Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image":"slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

/////////Création des points avec 1er different////////////////

let i = 0
let points = document.querySelector(".dots")
slides.forEach((slide) => {
	let nouveauPoint = document.createElement("p")
	nouveauPoint.innerText = " "
	nouveauPoint.classList.add("dot")

	if(i===0) nouveauPoint.classList.add("dot_selected")

	nouveauPoint.classList.add("dot")
	points.appendChild(nouveauPoint)

	nouveauPoint.setAttribute("indexSlide",i)

	i++
}
)
////////////////////////////////////////////////////////////////

function maj_points(index){
	const pointSelected = document.querySelector(".dot_selected")
	pointSelected.classList.remove("dot_selected")
	
	const pointsModif = document.querySelectorAll(".dot")
	let pointModif =pointsModif[index]
	pointModif.classList.add("dot_selected")
}

function maj_image(index){
	let nouvelle_image = slides[index].image
	const slideImg = document.querySelector("#banner img")
	slideImg.src = "./assets/images/slideshow/"+nouvelle_image
}

function maj_texte(index){
	let nouveau_texte = slides[index].tagLine
	const slideTxt = document.querySelector("#banner p")
	slideTxt.innerHTML = nouveau_texte
}

const arrow_left = document.querySelector('#banner .arrow_left')
const arrow_right = document.querySelector('#banner .arrow_right')
let index_slide = 0

arrow_left.addEventListener('click', () => {

	index_slide--
	if(index_slide < 0) index_slide = points.childElementCount-1

	maj_points(index_slide)
	maj_image(index_slide)
	maj_texte(index_slide)
})

arrow_right.addEventListener('click', () => {

	

	index_slide++
	if(index_slide >= points.childElementCount) index_slide = 0

	maj_points(index_slide)
	maj_image(index_slide)
	maj_texte(index_slide)
})

// setInterval(() => {
// 	index_slide++
// 	if(index_slide >= points.childElementCount) index_slide = 0

// 	maj_points(index_slide)
// 	maj_image(index_slide)
// 	maj_texte(index_slide)
// }, 5000)

const clickPoints = document.querySelectorAll(".dot")
clickPoints.forEach((clickPoint) => {
		clickPoint.addEventListener('click', () => {
			let num = clickPoint.getAttribute("indexSlide")
			maj_points(num)
			maj_image(num)
			maj_texte(num)
			index_slide=num
	})
})
