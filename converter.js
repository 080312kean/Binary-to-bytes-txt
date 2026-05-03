const input = document.getElementById("FileSelectorInput");
document.getElementById("FileSelectorButton").addEventListener("click", async () => input.click());
document.getElementById("Button").addEventListener("click", async () => {
    function fileToByteArray(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();
            reader.onload = () => {
                resolve(new Uint8Array(reader.result));
            }
            reader.onerror = () => {
                reject("File read failed");
            }
            reader.readAsArrayBuffer(file);
        })
    }
    const bytes = await fileToByteArray(input.files[0]);
    let link = document.getElementById("Link");
    const blob = new Blob([bytes.join("\n")], {type: "text/plain"});
    link.href = URL.createObjectURL(blob);
    link.download = "bytes.txt";
    link.click();
})