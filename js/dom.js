// =====================================================
// SEARCHING ELEMENT
// =====================================================

// Get sample element
// const demo = document.getElementById("demo-element");

// ----------------------------
// * getElementById()
// ----------------------------
// ^ Used to select ONE element by its unique ID.

const myName = document.getElementById("name");
const btn = document.getElementById("action");

btn.addEventListener("click", () => {
  myName.style.color = "red";
});

// ----------------------------
// * getElementsByClassName()
// ----------------------------
// ^ Returns an HTMLCollection (NOT an array)
// ^ Live collection: updates when DOM changes

// ----------------------------
// * getElementsByTagName()
// ----------------------------

// ----------------------------
// * querySelector()
// ----------------------------
// ^ Returns the FIRST element matching the CSS selector

// ----------------------------
// * querySelectorAll()
// ----------------------------
// ^ Returns a NodeList (NOT live)
// ^ Can be looped with forEach()

// =====================================================
// DOM NODE & ELEMENT PROPERTIES
// =====================================================

// Get sample element
// const demo = document.getElementById("demo-element");

// ----------------------------
// * nodeType
// ----------------------------
// ^ Helps determine if a node is an element, text, comment, etc.
// ^ 1 = Element, 3 = Text, 8 = Comment

// ----------------------------
// * nodeName / tagName
// ----------------------------
// ^ nodeName works for ALL node types
// ^ tagName works ONLY for elements
// ^ Usually returns UPPERCASE for HTML elements

// ----------------------------
// * innerHTML
// ----------------------------
// ^ Gets or sets the HTML INSIDE the element

// ----------------------------
// * outerHTML
// ----------------------------
// ^ Gets the FULL HTML including the element itself

// ----------------------------
// * textContent
// ----------------------------
// ^ Returns ONLY the text inside the element (no HTML tags)

// =====================================================
// ATTRIBUTE METHODS
// =====================================================

// Get sample element
// const demo = document.getElementById("demo-element");

// ----------------------------
// * hasAttribute()
// ----------------------------
// ^ Checks if an attribute exists on an element

// ----------------------------
// * getAttribute()
// ----------------------------
// ^ Gets the value of a specific attribute

// ----------------------------
// * setAttribute()
// ----------------------------
// ^ Sets or updates an attribute's value

// ----------------------------
// * removeAttribute()
// ----------------------------
// ^ Removes an attribute completely

// ----------------------------
// * attributes collection
// ----------------------------
// ^ Returns all attributes of an element (NamedNodeMap)
