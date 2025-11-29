// Initialize Quill
const quill = new Quill('#editor', {
  theme: 'snow',
  modules: { toolbar: false }
});

// Ribbon elements
const fontFamily = document.getElementById('fontFamily');
const fontSize = document.getElementById('fontSize');
const fontColor = document.getElementById('fontColor');
const backgroundColor = document.getElementById('backgroundColor');
const pageColor = document.getElementById('pageColor');
const pageSize = document.getElementById('pageSize');
const addCommentBtn = document.getElementById('addComment');
const addTextBoxBtn = document.getElementById('addTextBox');
const addShapeBtn = document.getElementById('addShape');

const newDocBtn = document.getElementById('newDoc');
const saveDocBtn = document.getElementById('saveDoc');
const loadDocBtn = document.getElementById('loadDoc');
const printDocBtn = document.getElementById('printDoc');

// Font family
fontFamily.addEventListener('change', () => {
  quill.format('font', fontFamily.value);
});

// Font size
fontSize.addEventListener('change', () => {
  quill.format('size', fontSize.value);
});

// Bold, Italic, Underline buttons
document.querySelector('.ql-bold').addEventListener('click', () => quill.format('bold', true));
document.querySelector('.ql-italic').addEventListener('click', () => quill.format('italic', true));
document.querySelector('.ql-underline').addEventListener('click', () => quill.format('underline', true));

// Font color
fontColor.addEventListener('input', () => quill.format('color', fontColor.value));
backgroundColor.addEventListener('input', () => quill.format('background', backgroundColor.value));

// Page layout
pageColor.addEventListener('input', () => {
  document.querySelector('#editor').style.backgroundColor = pageColor.value;
});
pageSize.addEventListener('change', () => {
  const sizes = {A4: '210mm', Letter: '216mm', Legal: '216mm'};
  quill.root.style.width = sizes[pageSize.value];
});

// Add comment
addCommentBtn.addEventListener('click', () => {
  const comment = prompt("Enter comment:");
  if(comment) {
    const range = quill.getSelection();
    if(range) quill.insertText(range.index, ` [${comment}] `, {color: 'red', italic: true});
  }
});

// Add TextBox
addTextBoxBtn.addEventListener('click', () => {
  const range = quill.getSelection(true);
  quill.insertEmbed(range.index, 'block', ' ');
  quill.formatLine(range.index, 1, {background: '#ffff99'});
  quill.insertText(range.index, 'Text Box: ', {bold:true});
});

// Add Shape
addShapeBtn.addEventListener('click', () => {
  const range = quill.getSelection(true);
  quill.insertEmbed(range.index, 'block', ' ');
  quill.formatLine(range.index, 1, {background: '#99ccff'});
  quill.insertText(range.index, 'Shape', {bold:true});
});

// File tab actions
newDocBtn.addEventListener('click', () => quill.setContents([]));
saveDocBtn.addEventListener('click', () => {
  const doc = {html: quill.root.innerHTML, delta: quill.getContents()};
  localStorage.setItem('word-doc', JSON.stringify(doc));
  alert('Document saved!');
});
loadDocBtn.addEventListener('click', () => {
  const doc = JSON.parse(localStorage.getItem('word-doc'));
  if(doc){
    quill.setContents(doc.delta);
    alert('Document loaded!');
  } else alert('No saved document!');
});
printDocBtn.addEventListener('click', () => {
  const printWindow = window.open('', '', 'height=600,width=800');
  printWindow.document.write('<html><head><title>Document</title></head><body>');
  printWindow.document.write(quill.root.innerHTML);
  printWindow.document.write('</body></html>');
  printWindow.document.close();
  printWindow.print();
});