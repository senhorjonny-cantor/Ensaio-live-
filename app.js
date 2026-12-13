const $ = (id) => document.getElementById(id);
let currentCode = "";
$("createRoom").addEventListener("click", () => {
  const band = $("bandName").value.trim() || "Minha banda";
  const room = $("roomName").value.trim() || "Novo ensaio";
  currentCode = "EL-" + Math.random().toString(36).slice(2,6).toUpperCase();
  $("roomTitle").textContent = band + " — " + room;
  $("inviteCode").textContent = currentCode;
  $("roomResult").classList.remove("hidden");
  $("copyMessage").textContent = "Código demonstrativo criado neste aparelho.";
});
$("copyCode").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(currentCode);
    $("copyMessage").textContent = "Código copiado!";
  } catch {
    $("copyMessage").textContent = "Selecione e copie o código manualmente.";
  }
});
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}