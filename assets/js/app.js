const projects=[
{id:"mostrar",category:"Web .NET",title:"API FINANCIERA",icon:"bi-braces",accent:"#36d6c6",description:"Aplicación pequeña para una financiera, priorizando API, SQL, seguridad básica usando JWT y una pantalla funcional. La aplicación nos permite consultar los productos financieros de sus clientes, ademas buscar un cliente y visualizar sus cuentas y movimientos recientes.",
tech:["ASP.NET Core","JWT Bearer","Entity Framework Core"],
resources:[["Guía Resolución","recursos/api/GuiaResolucion.pdf","PDF","bi-file-earmark-pdf"],
["Examen Practico","recursos/api/Examen_Practico.pdf","PDF","bi-file-earmark-pdf"],
["Entity Framework","recursos/api/Entity_Framework_Core.pdf","PDF","bi-file-earmark-pdf"],
["Plantilla HTML","recursos/api/plantillaHtml.zip","ZIP","bi-file-earmark-zip"],
["Código fuente del proyecto","recursos/api/proyecto.zip","ZIP","bi-file-earmark-zip"]]},


//api de contactos

{id:"contactos",category:"Web .NET",title:"Crud Contactos React",icon:"bi-braces",accent:"#36d6c6",description:"Crud de una tabla contactos utilizando Entity Framework con asp.net core y consumido usando react",
tech:["ASP.NET Core","React","Entity Framework Core"],
resources:[["Guía Resolución","recursos/apicontactos/ManualTecnico.pdf","PDF","bi-file-earmark-pdf"],

["Api Contactos","recursos/apicontactos/ApiContactos.zip","ZIP","bi-file-earmark-zip"],
["Código fuente react","recursos/apicontactos/contactos-frontend.zip","ZIP","bi-file-earmark-zip"]]},


//Aplicacion web core sencilla

{id:"contactos",category:"Web .NET",title:"Crud en .net core",icon:"bi-braces",accent:"#36d6c6",description:"Crud sencillo utilizando solo entity framework core (Sin api)",
tech:["ASP.NET Core","Entity Framework Core"],
resources:[["Guía Resolución","recursos/coresencillo/GuiaCrudCoreBasico.pdf","PDF","bi-file-earmark-pdf"],
["Código fuente","recursos/coresencillo/CRUDCORE.zip","ZIP","bi-file-earmark-zip"]]},


//tutoriales pdf


{id:"Tutoriales",category:"Tutoriales",title:"Tutoriales",icon:"bi-cloud-download",accent:"#b28cff",description:"Documentos pdf en donde se describe como crear sitios web usando entity Framework y ademas como habilitar cors en aplicaciones web anteriores a core .net, de igual forma se responde algunos cuestionarios, de preguntas realizadas en examenes anteriores"
,tech:["Habilitar Cors","Oracle"],
 resources:[["AnotacionesEntrevista","recursos/tutoriales/AnotacionesEntrevista.pdf","PDF","bi-file-earmark-pdf"],
["Seguridad en api usando JWT ","recursos/tutoriales/APIsBearer.pdf","PDF","bi-file-earmark-pdf"],
["Conexion oracle en .Net ","recursos/tutoriales/Documentacion_NET_Oracle.pdf","PDF","bi-file-earmark-pdf"],
["Habilitar Cors ","recursos/tutoriales/HabilitarCors.pdf","PDF","bi-file-earmark-pdf"],
["MVC .net","recursos/tutoriales/Mvc.pdf","PDF","bi-file-earmark-pdf"],
["Cuestionario Api","recursos/tutoriales/Cuestionario.pdf","PDF","bi-file-earmark-pdf"]
]},




{id:"react",category:"react",title:"Proyectos en React",icon:"bi-window",accent:"#7de762",
description:"Proyectos desarrollado en react, En dichas aplicaciones se pone en practica consumir api, se usan api ya desarrollado como la de pokemon",tech:["React","Web Api"],
resources:[["React UseState","recursos/react/ReactUseState.pdf","PDF","bi-file-earmark-pdf"],
["Consumir Api","recursos/react/consumirApi.zip","ZIP","bi-file-earmark-zip"],
["Pokemon","recursos/react/pokemon.zip","ZIP","bi-file-earmark-zip"],
["Uso State","recursos/react/useState.zip","ZIP","bi-file-earmark-zip"]]}
];
let filter="Todos";const grid=document.getElementById("cards");
function render(){const q=document.getElementById("search").value.toLowerCase().trim();const data=projects.filter(p=>(filter==="Todos"||p.category===filter)&&(p.title+" "+p.category+" "+p.description+" "+p.tech.join(" ")+" "+p.resources.map(x=>x[0]).join(" ")).toLowerCase().includes(q));
document.getElementById("count").textContent=data.length;
grid.innerHTML=data.map(p=>`<div class="col-md-6 col-xl-4"><article class="project-card" style="--accent:${p.accent}"><div class="accent"></div><div class="card-body"><div class="head"><div class="p-icon"><i class="bi ${p.icon}"></i></div><span class="category">${p.category}</span></div><h3>${p.title}</h3><p class="description">${p.description}</p><div class="tags">${p.tech.map(t=>`<span class="tag">${t}</span>`).join("")}</div><div class="resource-head"><strong><i class="bi bi-paperclip me-1"></i> Recursos disponibles</strong><span>${p.resources.length} archivos</span></div><div class="resources">${p.resources.map(r=>`<a class="resource" href="${r[1]}" download><span class="file-icon"><i class="bi ${r[3]}"></i></span><span class="file-info"><span class="file-name">${r[0]}</span><span class="file-type">${r[2]} · Descargar archivo</span></span><i class="bi bi-download"></i></a>`).join("")}</div></div></article></div>`).join("");
document.getElementById("empty").classList.toggle("d-none",data.length>0);}
document.getElementById("search").addEventListener("input",render);
document.getElementById("filters").addEventListener("click",e=>{const b=e.target.closest("[data-filter]");if(!b)return;filter=b.dataset.filter;document.querySelectorAll(".chip").forEach(x=>x.classList.toggle("active",x===b));render();});render();