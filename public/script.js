function trackParcel() {
  const parcelId = document.getElementById('parcelInput').value;
  const resultDiv = document.getElementById('result');

  fetch(`/api/track?parcelId=${parcelId}`)
    .then(response => {
      if (!response.ok) {
        throw new Error('Parcel ikke fundet');
      }
      return response.json();
    })
    .then(data => {
      resultDiv.innerHTML = `
        <p><strong>Trackingnummer:</strong> ${data.parcelId}</p>
        <p><strong>Status:</strong> ${data.status}</p>
        <p><strong>Sidst opdateret:</strong> ${new Date(data.lastUpdated).toLocaleString()}</p>
      `;
      document.cookie = `lastParcel=${parcelId}; path=/`;
    })
    .catch(error => {
      resultDiv.innerHTML = `<p style="color:red;">${error.message}</p>`;
    });
}
