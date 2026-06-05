// let modalWrapper=document.querySelector(".modal-wrapper");
// let openModal=document.querySelector(".open-modal");
// let closeModal=document.querySelector(".close-modal");


// openModal.addEventListener("click", function(){
	// modalWrapper.style.display="flex";
// });

// closeModal.addEventListener("click", function(){
	// modalWrapper.style.display="none";
// });

// modalWrapper.addEventListener("click", function(){
	// if(event.target === modalWrapper) {
		// modalWrapper.style.display = "none"
	// }
// });

// document.addEventListener("keydown", function(event){
	// console.log(event.code);
	// if(event.code === "Escape") {
		// modalWrapper.style.display = "none"
	// }
// });

// Таби
let tabs=document.querySelectorAll(".tab");
let cards=document.querySelectorAll(".card");
// console.log(tabs)
// console.log(cards)

for (let tab of tabs) {
	tab.addEventListener("click", selectedTab);
}

function selectedTab(){
	for (let tab of tabs) {
		tab.classList.remove("tabs-active");
	}
	event.target.classList.add("tabs-active");
	let filter=event.target.getAttribute("data-target");
	console.log(filter);
	
	for (let card of cards) {
		let filters = card.getAttribute("data-id");
		if (filter === filters){
			card.style.display = "block";
		}
		else {
			card.style.display = "none";
		}
	}
}
	
for (let card of cards) {
	let filters = card.getAttribute("data-id");
	if ("сharacters" === filters){
		card.style.display = "block";
	}
	else {
		card.style.display = "none";
	}
}

// Слайдер
let slides = document.querySelectorAll(".slider .slide")
let dots = document.querySelectorAll(".slider .dot")
let next = document.querySelector(".slider .nextBtn")
let back = document.querySelector(".slider .backBtn")
console.log(slides)
console.log(dots)
console.log(next)
console.log(back)

let numb = 0;

show();

function show(){
	for(let slide of slides){
		slide.style.display = "none";
	}
	for(let dot of dots){
		dot.classList.remove("active")
	}
	slides[numb].style.display="flex"
	dots[numb].classList.add("active")
}

next.addEventListener("click", function(){
	numb = numb + 1;
	if (numb >= 4){
		numb = 0;
	}
	show();
})

back.addEventListener("click", function(){
	numb = numb - 1;
	if (numb <= -1){
		numb = 3;
	}
	show();
})



for (let i=0; i <=3; i = i + 1){
	dots[i].addEventListener("click", function(){
		numb = i;
		show();
	});
}

// слайдер2
let slides2 = document.querySelectorAll(".slider2 .slide")
let dots2 = document.querySelectorAll(".slider2 .dot")
let next2 = document.querySelector(".slider2 .nextBtn")
let back2 = document.querySelector(".slider2 .backBtn")
console.log(slides2)
console.log(dots2)
console.log(next2)
console.log(back2)

let numb2 = 0;

show2();

function show2(){
	for(let slide of slides2){
		slide.style.display = "none";
	}
	for(let dot of dots2){
		dot.classList.remove("active")
	}
	slides2[numb2].style.display="flex"
	dots2[numb2].classList.add("active")
}

next2.addEventListener("click", function(){
	numb2 = numb2 + 1;
	if (numb2 >= 4){
		numb2 = 0;
	}
	show2();
})

back2.addEventListener("click", function(){
	numb2 = numb2 - 1;
	if (numb2 <= -1){
		numb2 = 3;
	}
	show2();
})



for (let i=0; i <=3; i = i + 1){
	dots2[i].addEventListener("click", function(){
		numb2 = i;
		show2();
	});
}