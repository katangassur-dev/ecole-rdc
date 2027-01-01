if("serviceWorker" in navigator) navigator.serviceWorker.register("sw-ecole.js").catch(()=>{});
addEventListener("beforeinstallprompt",e=>{e.preventDefault();const b=document.createElement("button");b.textContent="📲 Installer l’application";
b.style.cssText="position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;padding:14px;border:0;border-radius:12px;background:#087443;color:#fff;font:600 16px system-ui";
b.onclick=()=>{e.prompt();b.remove()};document.body.appendChild(b)});
