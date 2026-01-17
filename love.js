
    function next(n) {
      hideAll();
      document.getElementById("q" + n).classList.remove("hidden");
    }

    function right(n) {
      alert("إجابة صحيحة ❤️");
      hideAll();
      if (n === 4) {
        window.location.href="love2.html";
      } else {
        document.getElementById("q" + n).classList.remove("hidden");
      }
    }

    function wrong() {
      alert("حاول مرة أخرى 🤭");
    }

    function hideAll() {
      let cards = document.querySelectorAll(".card");
      cards.forEach(card => card.classList.add("hidden"));
    }
  