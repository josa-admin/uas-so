function loadSystemStats() {
    const infoDiv = document.getElementById('system-info');
    const platforms = ["Linux/x86_64", "Alpine Linux", "Debian/GNU"];
    const randomPlatform = platforms[Math.floor(Math.random() * platforms.length)];
    
    infoDiv.innerHTML = `
        <div style="text-align: left; font-size: 13px;">
            > OS: ${randomPlatform}<br>
            > Node: Docker_Container_Node<br>
            > Status: Running
        </div>
    `;
}

function showAlert() {
    alert("Koneksi ke Container Stabil! \nStatus Nginx: Active (Running)");
}

document.addEventListener('DOMContentLoaded', () => {
    console.log("Aplikasi Dashboard v2.0 Siap.");
    loadSystemStats();
});