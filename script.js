<script>
  function sendMessage(event) {
    event.preventDefault();
    alert("Ujumbe umetumwa kikamilifu!");
  }

  function order(product) {
    let phone = "255682325132";
    let url = `https://wa.me/${phone}?text=Nataka kuagiza ${product} kutoka Kelvini Shop`;
    window.open(url, "_blank");
  }
 
</script>
