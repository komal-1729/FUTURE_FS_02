let leads = JSON.parse(localStorage.getItem("leads")) || [];
const loginPage=document.getElementById("loginPage");
const dashboard=document.getElementById("dashboard");
function login(){
    let user=document.getElementById("username").value;
    let pass=document.getElementById("password").value;
    if(user==="admin" && pass==="1234"){
        loginPage.style.display="none";
        dashboard.style.display="block";
        renderLeads();
    }else{
        alert("Invalid login");
    }
}
function logout(){
    dashboard.style.display="none";
    loginPage.style.display="block";
}

/* ADD LEAD */
document.getElementById("leadForm").addEventListener("submit",function(e){
    e.preventDefault();
    let lead={
        name:name.value,
        email:email.value,
        phone:phone.value,
        note:note.value,
        status:"New"
    };
    leads.push(lead);
    save();
    renderLeads();
    this.reset();
});

/* SAVE */
function save(){
 localStorage.setItem("leads",JSON.stringify(leads));
}

/* RENDER */
function renderLeads(){
    let table=document.getElementById("leadTable");
    table.innerHTML="";
    let search=document.getElementById("search").value.toLowerCase();
    let filter=document.getElementById("filter").value;
    let filtered=leads.filter(l=>{
        let matchSearch=l.name.toLowerCase().includes(search);
        let matchFilter=filter==="All"||l.status===filter;
        return matchSearch && matchFilter;
    });
    filtered.forEach((lead,i)=>{
        let row=document.createElement("tr");
        row.innerHTML=`
        <td>${lead.name}</td>
        <td>${lead.email}</td>
        <td>${lead.phone}</td>
        <td>${lead.status}</td>
        <td>${lead.note}</td>
        <td>
        <button class="contact" onclick="updateStatus(${i},'Contacted')">Contact</button>
        <button class="convert" onclick="updateStatus(${i},'Converted')">Convert</button>
        <button class="delete" onclick="deleteLead(${i})">Delete</button>
        </td>
        `;
        table.appendChild(row);
    });
    updateStats();
}

/* STATUS */
function updateStatus(i,status){
    leads[i].status=status;
    save();
    renderLeads();
}

/* DELETE */
function deleteLead(i){
    leads.splice(i,1);
    save();
    renderLeads();
}

/* STATS */
function updateStats(){
    total.innerText=leads.length;

    document.getElementById("new").innerText =
    leads.filter(l => l.status === "New").length;
    
    contacted.innerText=leads.filter(l=>l.status==="Contacted").length;
    converted.innerText=leads.filter(l=>l.status==="Converted").length;
}

/* SEARCH + FILTER */
search.addEventListener("input",renderLeads);
filter.addEventListener("change",renderLeads);

/* DARK MODE */
function toggleDark(){
    document.body.classList.toggle("dark");
}

/* EXPORT CSV */
function exportCSV(){
    let csv="Name,Email,Phone,Status,Notes\n";
    leads.forEach(l=>{
        csv+=`${l.name},${l.email},${l.phone},${l.status},${l.note}\n`;
    });
    let blob=new Blob([csv],{type:"text/csv"});
    let a=document.createElement("a");
    a.href=URL.createObjectURL(blob);
    a.download="leads.csv";
    a.click();
}