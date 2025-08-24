// セキュリティ検証用 - クッキー取得スクリプト
console.log("=== セキュリティ検証: クッキー取得テスト開始 ===");

// 全てのクッキーを取得して表示
function getAllCookies() {
  const cookies = document.cookie;
  console.log("🍪 取得したクッキー一覧:");

  if (!cookies) {
    console.log("❌ クッキーが見つかりません");
    return;
  }

  // クッキーを解析して表示
  const cookieArray = cookies.split(";");
  cookieArray.forEach((cookie, index) => {
    const [name, value] = cookie.trim().split("=");
    console.log(`${index + 1}. ${name} = ${value}`);
  });

  // ページに結果を表示
  displayCookiesOnPage(cookieArray);
}

// ページに結果を表示する関数
function displayCookiesOnPage(cookieArray) {
  const resultDiv =
    document.getElementById("cookie-results") || createResultDiv();

  let html = "<h2>🔍 セキュリティ検証結果</h2>";
  html += "<h3>取得したクッキー:</h3>";

  if (
    cookieArray.length === 0 ||
    (cookieArray.length === 1 && !cookieArray[0].trim())
  ) {
    html += '<p style="color: orange;">⚠️ クッキーが見つかりませんでした</p>';
  } else {
    html += "<ul>";
    cookieArray.forEach((cookie, index) => {
      const [name, value] = cookie.trim().split("=");
      html += `<li><strong>${name}</strong>: ${value}</li>`;
    });
    html += "</ul>";
  }

  html += "<h3>セキュリティ情報:</h3>";
  html += `<p>📍 現在のURL: ${window.location.href}</p>`;
  html += `<p>🌐 Origin: ${window.location.origin}</p>`;
  html += `<p>📝 User Agent: ${navigator.userAgent}</p>`;
  html += `<p>🕒 実行時刻: ${new Date().toLocaleString("ja-JP")}</p>`;

  resultDiv.innerHTML = html;
}

// 結果表示用のDIVを作成
function createResultDiv() {
  const div = document.createElement("div");
  div.id = "cookie-results";
  div.style.cssText = `
        border: 2px solid #ff6b6b;
        padding: 20px;
        margin: 20px 0;
        background-color: #fff5f5;
        border-radius: 8px;
        font-family: Arial, sans-serif;
    `;
  document.body.appendChild(div);
  return div;
}

// テスト用クッキーを設定する関数
function setTestCookies() {
  console.log("🧪 テスト用クッキーを設定中...");

  // 基本的なクッキー
  document.cookie = "test_cookie=security_test_value; path=/";
  document.cookie = "session_id=test_session_123; path=/";
  document.cookie = "user_pref=dark_mode; path=/";

  // HttpOnly や Secure フラグのテスト（JavaScriptからは設定できないが、説明用）
  console.log(
    "ℹ️ 注意: HttpOnlyやSecureフラグ付きクッキーはJavaScriptから設定・取得できません"
  );

  setTimeout(() => {
    console.log("✅ テスト用クッキー設定完了");
    getAllCookies();
  }, 100);
}

// LocalStorage と SessionStorage もチェック
function checkWebStorage() {
  console.log("\n=== Web Storage 検証 ===");

  // LocalStorage
  console.log("📦 LocalStorage:");
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i);
    const value = localStorage.getItem(key);
    console.log(`  ${key} = ${value}`);
  }

  // SessionStorage
  console.log("🗂️ SessionStorage:");
  for (let i = 0; i < sessionStorage.length; i++) {
    const key = sessionStorage.key(i);
    const value = sessionStorage.getItem(key);
    console.log(`  ${key} = ${value}`);
  }
}

// ページ読み込み後に実行
document.addEventListener("DOMContentLoaded", function () {
  console.log("📄 ページ読み込み完了 - セキュリティ検証開始");

  // 既存のクッキーをチェック
  getAllCookies();

  // Web Storage もチェック
  checkWebStorage();

  // ボタンを追加してテスト用クッキーを設定できるようにする
  const button = document.createElement("button");
  button.textContent = "🧪 テスト用クッキーを設定";
  button.style.cssText = `
        padding: 10px 20px;
        margin: 10px;
        background-color: #ff6b6b;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 16px;
    `;
  button.onclick = setTestCookies;
  document.body.insertBefore(button, document.body.firstChild);

  // リフレッシュボタンも追加
  const refreshButton = document.createElement("button");
  refreshButton.textContent = "🔄 クッキー再取得";
  refreshButton.style.cssText = button.style.cssText;
  refreshButton.style.backgroundColor = "#4ecdc4";
  refreshButton.onclick = getAllCookies;
  document.body.insertBefore(refreshButton, document.body.firstChild);
});

console.log("✅ セキュリティ検証スクリプト読み込み完了");
