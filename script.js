window.onload = function() {
    document.getElementById("download").addEventListener("click", ()=> {
        const container = document.getElementById("infografia-container");
        html2pdf().from(container).save();
    })
}