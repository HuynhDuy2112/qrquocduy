
  // ===== ENCRYPT =====
  function encrypt(text, secretKey) {
    var result = "";
    var i;

    for (i = 0; i < text.length; i++) {
      result += String.fromCharCode(
        text.charCodeAt(i) ^ secretKey.charCodeAt(i % secretKey.length)
      );
    }

    return btoa(result);
  }

  (function () {
    var SECRET_KEY = "QD200320191";
    var UPDATE_INTERVAL = 5000;
    var qr = null;

    function generateQRValue() {
      var now = new Date();

      var plainText1 =
        now.getDate() + "|" +
        (now.getMonth() + 1) + "|" +
        now.getFullYear();

      var plainText2 =
        now.getHours() + "|" +
        now.getMinutes() + "|" +
        now.getSeconds();

      return encrypt(plainText1 + "|" + plainText2, SECRET_KEY);
    }

    function calculateQRSize() {
      var minSize = Math.min(
        window.innerWidth,
        window.innerHeight
      );

      // 75% màn hình
      var size = Math.floor(minSize * 0.65);

      // làm tròn về bội số của 4
      return size - (size % 4);
    }

    function renderQR() {
      var qrRoot = document.getElementById("qr-root");
      if (!qrRoot) return;

      var QR_SIZE = calculateQRSize();

      // cập nhật CSS wrapper theo QR
      var wrapper = document.getElementById("qr-wrapper");
      var padding = Math.floor(QR_SIZE * 0.08); // ~8%
      var wrapperSize = QR_SIZE + padding * 2;

      wrapper.style.width = wrapperSize + "px";
      wrapper.style.height = wrapperSize + "px";
      wrapper.style.padding = padding + "px";

      qrRoot.style.width = QR_SIZE + "px";
      qrRoot.style.height = QR_SIZE + "px";

      qrRoot.innerHTML = "";

      qr = new QRCode(qrRoot, {
        text: generateQRValue(),
        width: QR_SIZE,
        height: QR_SIZE,
        correctLevel: QRCode.CorrectLevel.H
      });
    }

    // render lần đầu
    renderQR();

    // refresh nội dung QR
    setInterval(function () {
      if (!qr) return;
      qr.clear();
      qr.makeCode(generateQRValue());
    }, UPDATE_INTERVAL);

    // resize màn hình → render lại QR
    window.addEventListener("resize", function () {
      renderQR();
    });

  })();

