(function (window) {
  window.__env = window.__env || {};
  var apiBaseUrl = '${API_BASE_URL}';
  window.__env.API_BASE_URL = apiBaseUrl || 'http://localhost:5000';
})(this);
