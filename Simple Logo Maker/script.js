const brandInput = document.getElementById("brandInput");
const color1 = document.getElementById("color1");
const color2 = document.getElementById("color2");
const shapePicker = document.getElementById("shapePicker");
const fontPicker = document.getElementById("fontPicker");
const brandName = document.getElementById("brandName");
const logoSVG = document.getElementById("logoSVG");
const shape = document.getElementById("shape");

document.getElementById("generateBtn").addEventListener("click", () => {
  const text = brandInput.value.trim() || "BRAND";
  brandName.textContent = text.toUpperCase();

  // Update gradient
  const grad = document.getElementById("grad");
  grad.innerHTML = `
    <stop offset="0%" stop-color="${color1.value}"/>
    <stop offset="100%" stop-color="${color2.value}"/>
  `;

  // Update shape attributes
  const type = shapePicker.value;

  if(type === "circle") {
    shape.tagName = "circle";
    shape.setAttribute("cx", "150");
    shape.setAttribute("cy", "150");
    shape.setAttribute("r", "120");
    shape.setAttribute("fill", "url(#grad)");
  } 
  else if(type === "square") {
    const rect = document.createElementNS("http://www.w3.org/2000/svg","rect");
    rect.setAttribute("id","shape");
    rect.setAttribute("x","70");
    rect.setAttribute("y","70");
    rect.setAttribute("width","160");
    rect.setAttribute("height","160");
    rect.setAttribute("rx","20");
    rect.setAttribute("fill","url(#grad)");
    shape.replaceWith(rect);
  } 
  else if(type === "oval") {
    const ellipse = document.createElementNS("http://www.w3.org/2000/svg","ellipse");
    ellipse.setAttribute("id","shape");
    ellipse.setAttribute("cx","150");
    ellipse.setAttribute("cy","150");
    ellipse.setAttribute("rx","150");
    ellipse.setAttribute("ry","100");
    ellipse.setAttribute("fill","url(#grad)");
    shape.replaceWith(ellipse);
  }

  // Update brand name
  brandName.setAttribute("font-family", fontPicker.value);
  brandName.setAttribute("x","150");
  brandName.setAttribute("y","150");
  brandName.setAttribute("text-anchor","middle");
  brandName.setAttribute("alignment-baseline","middle");
});

// Download as PNG
document.getElementById("downloadBtn").addEventListener("click", () => {
  html2canvas(document.getElementById("logoContainer")).then(canvas => {
    const link = document.createElement("a");
    link.download = "logo.png";
    link.href = canvas.toDataURL();
    link.click();
  });
});