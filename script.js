let chart;
let parsedData;

document.getElementById("fileInput").addEventListener("change", function(e){
 const file = e.target.files[0];
 const reader = new FileReader();

 reader.onload = function(evt){
  const data = new Uint8Array(evt.target.result);
  const workbook = XLSX.read(data,{type:"array"});
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  parsedData = XLSX.utils.sheet_to_json(sheet,{header:1});
  alert("File loaded!");
 };

 reader.readAsArrayBuffer(file);
});

function generateChart(){

 if(!parsedData){
  alert("Upload file first");
  return;
 }

 const labels = parsedData.slice(1).map(r=>r[0]);
 const values = parsedData.slice(1).map(r=>r[1]);

 const ctx = document.getElementById("chartCanvas");

 if(chart) chart.destroy();

 chart = new Chart(ctx,{
  type: document.getElementById("chartType").value,
  data:{
   labels: labels,
   datasets:[{
    label:"Values",
    data: values,
    borderWidth:1
   }]
  }
 });
}

function downloadChart(type){
 if(!chart){
  alert("Create chart first");
  return;
 }

 const link = document.createElement("a");
 link.download="chart."+type;
 link.href=document.getElementById("chartCanvas").toDataURL("image/"+type);
 link.click();
}
