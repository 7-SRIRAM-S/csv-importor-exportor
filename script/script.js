const text = document.querySelector("#inputText");
const submitBtn = document.querySelector("#submit-btn");
const importAction = document.getElementById("import");
const exportAction = document.getElementById("export");
const importContainer = document.getElementById("import-container")
const exportContainer = document.getElementById("export-container")
const fileInput = document.querySelector("#csv-file");
const importBtn = document.querySelector("#import-btn");
const table = document.querySelector("table");
const chooseFile = document.querySelector("#chooseFile");
const closeData = document.querySelector("#closeData");
const showCsvData = document.querySelector("#show-csv-data");
const importbox = document.querySelector("#importbox");
const thead = document.querySelector("thead");
const tbody = document.querySelector("tbody");



submitBtn.addEventListener("click", () => {

     if (text.value.trim() != "") {

          const sanitizedContent = DOMPurify.sanitize(text.value);

          const content = "data:text/csv;charset=utf-8," + sanitizedContent;

          const encodedUri = encodeURI(content);

          downloadAsCSV(encodedUri);

     }
})

function downloadAsCSV() {
     let link = document.createElement("a");
     link.setAttribute("href", encodedUri);
     link.setAttribute("download", "mydata.csv");
     document.body.appendChild(link);
     link.click();
     document.body.removeChild(link);
}


importAction.addEventListener("click", () => {
     importContainer.style.display = "flex";
     exportContainer.style.display = "none"
})

exportAction.addEventListener("click", () => {
     importContainer.style.display = "none";
     exportContainer.style.display = "flex"
})




chooseFile.addEventListener("click", () => {
     fileInput.click(); 
 });
 
 importBtn.addEventListener("click", () => {
     if (!fileInput.files.length) {
          alert("first upload files then import");
         fileInput.click();
         return; 
     }
      readData();
 });
 

function readData() {
     let rowCount = 0;
     thead.innerHTML = "";
     const file = fileInput.files[0];
     const fileReader = new FileReader();
     showCsvData.style.display = "flex";
     tbody.innerHTML = "";
     importbox.style.display = "none";

     fileReader.readAsText(file);
     fileReader.onload = () => {
          const result = fileReader.result.trim().split("\n");
          if (result.length <= 1) {
               alert('no valuas found in this file');
               closeData.click();
               return;
          }
          const headerColumns = result[0].split(",");
          length = headerColumns.length;
          setHeading(headerColumns);
          let isValid = true;
          for (let i = 1; i < result.length; i++) {
               let rowData = result[i].split(",");
               if (rowData.length != length) {
                    isValid = false;
                    addColumns(rowData, true);
               } else {
                    addColumns(rowData);
               }
          }
          if (!isValid) {
               alert('import valid file with right columns values');
          }
     }
}

function addColumns(data, hasNoData = false) {
     const row = document.createElement("tr");
     let value;
     for (let i = 0; i < length; i++) {
          const col = document.createElement("td");
          if (hasNoData && !data[i]) {
               value = "no-data";
          }
          else {
               value = data[i];
          }
          col.textContent = value;
          row.appendChild(col);
     }

     tbody.appendChild(row);
}

function setHeading(headingColumns) {
     const header = document.querySelector("thead");
     const row = document.createElement("tr");
     header.appendChild(row);
     headingColumns.map((data) => {
          const col = document.createElement("td");
          col.textContent = data;
          row.appendChild(col);
     })
}


closeData.addEventListener("click", () => {
     importbox.style.display = "block";
     showCsvData.style.display = "none"
})