var coll = document.getElementsByClassName("collapsible");
var coll2 = document.getElementsByClassName("collapsibleodd");
var i;

for (i = 0; i < coll.length; i++) {
  coll[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var content = this.nextElementSibling;
    if (content.style.maxHeight){
      content.style.maxHeight = null;
      content.style.borderTop = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
      content.style.borderTop = "#fbdbb1ff 3px solid";
    } 
  });
}

for (i = 0; i < coll2.length; i++) {
  coll2[i].addEventListener("click", function() {
    this.classList.toggle("active");
    var content = this.nextElementSibling;
    if (content.style.maxHeight){
      content.style.maxHeight = null;
      content.style.borderTop = null;
    } else {
      content.style.maxHeight = content.scrollHeight + "px";
      content.style.borderTop = "#fbdbb1ff 3px solid";
    } 
  });
}