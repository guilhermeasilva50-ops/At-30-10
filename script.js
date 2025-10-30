const btnBuscar = document.getElementById('buscar');
const cepInput = document.getElementById('cep');
const enderecoDiv = document.getElementById('endereco');
const climaDiv = document.getElementById('clima');


const API_KEY = '8656f00aa11d02298e0f2cfe09c2cbcd';

btnBuscar.addEventListener('click', async () => {
  const cep = cepInput.value.trim();
  if (!cep) return alert('Digite um CEP!');

  try {
   
    const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
    const data = await response.json();

    if (data.erro) {
      enderecoDiv.innerHTML = `<p>CEP não encontrado!</p>`;
      climaDiv.innerHTML = '';
      return;
    }

    const { logradouro, bairro, localidade, uf } = data;
    enderecoDiv.innerHTML = `
      <h3>Endereço:</h3>
      <p><strong>Rua:</strong> ${logradouro || 'N/A'}</p>
      <p><strong>Bairro:</strong> ${bairro || 'N/A'}</p>
      <p><strong>Cidade:</strong> ${localidade} - ${uf}</p>
    `;

    
    const weatherRes = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${localidade}&appid=${API_KEY}&lang=pt_br&units=metric`
    );
    const weatherData = await weatherRes.json();

    if (weatherData.cod !== 200) {
      climaDiv.innerHTML = `<p>Não foi possível obter a previsão do tempo para ${localidade}.</p>`;
      return;
    }

    const { temp, humidity } = weatherData.main;
    const { description, icon } = weatherData.weather[0];

    climaDiv.innerHTML = `
      <h3>Clima em ${localidade} </h3>
      <p><img src="https://openweathermap.org/img/wn/${icon}.png" alt="ícone do clima"> ${description}</p>
      <p><strong>Temperatura:</strong> ${temp}°C</p>
      <p><strong>Umidade:</strong> ${humidity}%</p>
    `;

  } catch (error) {
    alert('Erro ao buscar informações. Verifique o CEP e tente novamente.');
    console.error(error);
  }
});
