let menuLinks = [
  {text: 'about', href: '/about'},
  {text: 'catalog', href: '#', subLinks: [
    {text: 'all', href: '/catalog/all'},
    {text: 'top selling', href: '/catalog/top'},
    {text: 'search', href: '/catalog/search'},
  ]},
  {text: 'orders', href: '#' , subLinks: [
    {text: 'new', href: '/orders/new'},
    {text: 'pending', href: '/orders/pending'},
    {text: 'history', href: '/orders/history'},
  ]},
  {text: 'account', href: '#', subLinks: [
    {text: 'profile', href: '/account/profile'},
    {text: 'sign out', href: '/account/signout'},
  ]},
];


//part 1
const mainEl = document.querySelector("main");
//A
mainEl.style.backgroundColor = "let(--main-bg)";
//B
mainEl.innerHTML = "<h1>DOM Manipulation</h1>";
//C
mainEl.classList.add("flex-ctr");

//Part 2
const topMenuEl = document.querySelector("#top-menu");
// A
topMenuEl.style.height = "100%";
// B
topMenuEl.style.backgroundColor = "let(--top-menu-bg)";
//C
topMenuEl.classList.add("flex-around");

//Part 3
for (let i of menuLinks) {
  let anchor = document.createElement("a");
  anchor.setAttribute("href", i.href);
  anchor.textContent = i.text;
  topMenuEl.appendChild(anchor);
}

//DOM MANIPULATION PART 2: 
// select and cache the <nav id="sub-menu"> element in a variable named subMenuEl
const submenuEl = document.getElementById("sub-menu");
// set the height subMenuEl element to be "100%"
submenuEl.style.height = "100%";
//set the background color of subMenuEl to 
//the value stored in the --sub-menu-bg CSS custom property 
submenuEl.style.backgroundColor = "let(--sub-menu-bg)"; 

//Add the class of flex around to the subMenuEl element 
submenuEl.classList.add(flexaround); 

//Set the CSS position property of subMenuEl to the value of absolute.
submenuEl.style.position = "absolute"; 
//Set the CSS top property of subMenuEl to the value of 0.
submenuEl.style.top = "0"; 

//Part 4 
//Select and cache the all of the <a> elements
//inside of topMenuEl in a variable named topMenuLinks.
topMenuLinks = document.querySelectorAll("a"); 

//Attach a delegated 'click' event listener to topMenuEl.
//The first line of code of the event listener function should call the event object's preventDefault() method.
//The second line of code of the function should immediately return if the element clicked was not an <a> element.
//Log the content of the <a> to verify the handler is working.

//PART 5: 
//Within the event listener, if the clicked <a> element does not yet have a class of "active" (it was inactive when clicked):
//If the clicked <a> element's "link" object within menuLinks has a subLinks property (all do, except for the "link" object for ABOUT), 
// set the CSS top property of subMenuEl to 100%.


//Otherwise, set the CSS top property of subMenuEl to 0.
//Hint: Caching the "link" object will come in handy for passing its subLinks array later.


topMenuEl.addEventListener("click", menie)

function menie(e) {
  console.log("test")
  e.preventDefault()
  if(!(e.target.tagName === "A")) return; 
  
console.dir(e.target);

//clicked link's text 
const linkText = e.target.textContent.toLowerCase(); 
//finding the link object in menu links 
const clickedLink = menuLinks.find(link => links.text === linkText); 
// link has subLinks property 
if (clickedLink.subLinks) {
submenuEl.style.top = "100%"; 
} else {
  submenuEl.style.top = "0"
}
}

