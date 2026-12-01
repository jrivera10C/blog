const projects = [
 {id:"api",title:"API REST de clientes y cuentas",category:"Web .NET",icon:"bi-braces",cover:"cover-blue",summary:"Servicio REST para administrar clientes, cuentas y transacciones con autenticación y acceso a SQL Server.",problem:"Se necesitaba centralizar las operaciones de clientes y cuentas, validar las solicitudes y exponer información a otros consumidores.",solution:"Se diseñó una API con endpoints organizados por recurso, persistencia con Entity Framework Core, validaciones y autenticación JWT. La conexión se configura mediante appsettings.",tech:["C#",".NET Web API","SQL Server","Entity Framework","JWT"],resources:[["Manual técnico PDF","proyectos/aspnet-api/docs/manual.pdf","bi-file-earmark-pdf"],["Código de ejemplo ZIP","proyectos/aspnet-api/source.zip","bi-file-earmark-zip"]]},
 {id:"sql",title:"Consultas SQL para reportes de cartera",category:"SQL Query",icon:"bi-database",cover:"cover-purple",summary:"Colección de consultas SQL para análisis, seguimiento y generación de reportes operativos.",problem:"Los usuarios necesitaban obtener información consolidada desde distintas tablas y aplicar reglas de negocio de forma consistente.",solution:"Se organizaron consultas por objetivo, con filtros parametrizables, joins documentados y ejemplos de validación. Se incluyeron recomendaciones para revisar resultados y rendimiento.",tech:["SQL Server","T-SQL","Stored Procedures","Views"],resources:[["Guía de consultas PDF","proyectos/sql-reportes/docs/manual.pdf","bi-file-earmark-pdf"],["Scripts SQL ZIP","proyectos/sql-reportes/source.zip","bi-file-earmark-zip"]]},
 {id:"angular",title:"Módulo de administración de préstamos",category:"Angular",icon:"bi-window",cover:"cover-orange",summary:"Interfaz web para consultar, registrar y editar préstamos consumiendo una API desarrollada en .NET.",problem:"Se requería una interfaz sencilla para gestionar registros y comunicarse con un backend mediante HTTP.",solution:"Se construyeron componentes standalone, rutas para listado y formularios, servicio de comunicación HTTP y formularios reactivos. La API administra los datos en SQL Server.",tech:["Angular","TypeScript","Bootstrap","ASP.NET Core API","SQL Server"],resources:[["Documentación PDF","proyectos/angular-prestamos/docs/manual.pdf","bi-file-earmark-pdf"],["Código de ejemplo ZIP","proyectos/angular-prestamos/source.zip","bi-file-earmark-zip"]]}
];
let activeFilter="Todos";
const grid=document.getElementById("projectGrid");
function renderProjects(){
 const q=document.getElementById("searchInput").value.toLowerCase().trim();
 const filtered=projects.filter(p=>(activeFilter==="Todos"||p.category===activeFilter)&&(p.title+" "+p.summary+" "+p.tech.join(" ")).toLowerCase().includes(q));
 grid.innerHTML=filtered.map(p=>`<div class="col-md-6 col-xl-4"><article class="project-card"><div class="project-cover ${p.cover}"><i class="bi ${p.icon}"></i></div><div class="project-body"><span class="category-label">${p.category}</span><h5>${p.title}</h5><p>${p.summary}</p><div class="d-flex flex-wrap gap-2">${p.tech.slice(0,3).map(t=>`<span class="tech-pill">${t}</span>`).join("")}</div><div class="card-actions"><button class="btn-detail" onclick="openProject('${p.id}')">Ver proyecto <i class="bi bi-arrow-right ms-1"></i></button><span class="resource-count"><i class="bi bi-paperclip me-1"></i>${p.resources.length} recursos</span></div></div></article></div>`).join("");
 document.getElementById("emptyState").classList.toggle("d-none",filtered.length!==0);
}
function openProject(id){
 const p=projects.find(x=>x.id===id); if(!p)return;
 document.getElementById("modalCategory").textContent=p.category;
 document.getElementById("modalTitle").textContent=p.title;
 document.getElementById("modalSummary").textContent=p.summary;
 document.getElementById("modalProblem").textContent=p.problem;
 document.getElementById("modalSolution").textContent=p.solution;
 document.getElementById("modalTech").innerHTML=p.tech.map(t=>`<span class="tech-pill">${t}</span>`).join("");
 document.getElementById("modalDownloads").innerHTML=p.resources.map(r=>`<a class="download-link" href="${r[1]}" download><i class="bi ${r[2]}"></i>${r[0]}<i class="bi bi-download ms-1"></i></a>`).join("");
 bootstrap.Modal.getOrCreateInstance(document.getElementById("projectModal")).show();
}
document.getElementById("searchInput").addEventListener("input",renderProjects);
document.getElementById("filterBar").addEventListener("click",e=>{const b=e.target.closest("button[data-filter]");if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll(".filter-btn").forEach(x=>x.classList.toggle("active",x===b));renderProjects();});
document.getElementById("year").textContent=new Date().getFullYear();
document.getElementById("projectCount").textContent=String(projects.length).padStart(2,"0");
renderProjects();