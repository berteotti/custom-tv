// European Portuguese and British English. English source text is the fallback.
(function () {
  'use strict';
  var portuguese = {
    "Home": "Início",
    "Forecast": "Previsão meteorológica",
    "Ambient mode": "Modo ambiente",
    "Settings": "Definições",
    "Loading weather…": "A carregar a meteorologia…",
    "Your apps": "As suas aplicações",
    "7-day forecast": "Previsão para 7 dias",
    "Close": "Fechar",
    "Apps on Home": "Aplicações no início",
    "Move app": "Mover aplicação",
    "Move left": "Mover para a esquerda",
    "Move right": "Mover para a direita",
    "Save": "Guardar",
    "Back": "Voltar",
    "Cancel": "Cancelar",
    "Could not save app order": "Não foi possível guardar a ordem das aplicações",
    "Press OK to show or hide": "Prima OK para mostrar ou ocultar",
    "Exit ambient mode": "Sair do modo ambiente",
    "Good morning.": "Bom dia.",
    "Good afternoon.": "Boa tarde.",
    "Good evening.": "Boa noite.",
    "Good night.": "Boa noite.",
    "Clear skies and sunshine over {p}.": "Céu limpo e sol em {p}.",
    "Clear skies tonight. The evening is yours.": "Céu limpo esta noite. Aproveite para relaxar.",
    "A mix of sun and cloud today.": "Hoje, o sol alterna com as nuvens.",
    "A few clouds drifting by. Settle in.": "Algumas nuvens no céu. Ponha-se à vontade.",
    "Grey skies. A good day for a series.": "Céu cinzento. Um bom dia para ver uma série.",
    "Cloudy and calm. Settle in.": "Uma noite nublada e tranquila. Ponha-se à vontade.",
    "Foggy out there. Stay cosy.": "Há nevoeiro lá fora. Fique no conforto de casa.",
    "Fog rolling in tonight. Stay cosy.": "O nevoeiro chega esta noite. Fique no conforto de casa.",
    "A little drizzle outside.": "Há algum chuvisco lá fora.",
    "Light drizzle tonight. Settle in.": "Chuvisco fraco esta noite. Ponha-se à vontade.",
    "Rain today. Perfect for staying in.": "Hoje há chuva. Um bom dia para ficar em casa.",
    "Rain outside. The evening is yours.": "Chove lá fora. Aproveite a noite para relaxar.",
    "Snow outside. Stay warm.": "Há neve lá fora. Mantenha-se quente.",
    "Snow falling tonight. Stay warm.": "Neve esta noite. Mantenha-se quente.",
    "Thunderstorms around. Stay in and stay dry.": "Há trovoada. Fique no conforto de casa.",
    "Storms tonight. Stay in and stay dry.": "Trovoada esta noite. Fique no conforto de casa.",
    "A fresh start. Take it easy.": "Um novo dia. Comece com calma.",
    "Take a break. You have earned it.": "Faça uma pausa. Bem merece.",
    "Settle in. The evening is yours.": "Ponha-se à vontade. A noite é sua.",
    "Late one? Keep it cosy.": "Ainda por aqui? Ponha-se à vontade.",
    "Sunrise at {time}": "O sol nasce às {time}",
    "Sunset at {time}": "O sol põe-se às {time}",
    "Sunrise tomorrow at {time}": "Amanhã, o sol nasce às {time}",
    "Weather unavailable": "Meteorologia indisponível",
    "Retrying shortly": "Nova tentativa em breve",
    "H {high}   L {low}": "Máx. {high}   Mín. {low}",
    "Feels": "Sensação",
    "Wind": "Vento",
    "Humidity": "Humidade",
    "Updated": "Atualizado às",
    "No apps to show. Open Settings to choose apps.": "Não há aplicações para mostrar. Escolha-as nas Definições.",
    "{count} app": "{count} aplicação",
    "{count} apps": "{count} aplicações",
    "{first}–{last} of {count}": "{first}–{last} de {count}",
    "Weather is not available yet.": "A meteorologia ainda não está disponível.",
    "Today": "Hoje",
    "Sunrise": "Nascer do sol",
    "Sunset": "Pôr do sol",
    "Now": "Agora",
    "feels": "sensação",
    "Language": "Idioma",
    "Temperature": "Temperatura",
    "Celsius": "Celsius",
    "Fahrenheit": "Fahrenheit",
    "Clock": "Relógio",
    "24-hour": "24 horas",
    "12-hour": "12 horas",
    "Scenery": "Paisagem",
    "Time & weather": "Hora e meteorologia",
    "Night": "Noite",
    "Dawn": "Amanhecer",
    "Day": "Dia",
    "Dusk": "Anoitecer",
    "Rain & snow effects": "Efeitos de chuva e neve",
    "On": "Ativados",
    "Off": "Desativados",
    "Preferences": "Preferências",
    "Press OK to change": "Prima OK para alterar",
    "Weather for {place} from Open-Meteo. Landscapes change with the weather and time of day.": "Meteorologia de {place} fornecida pela Open-Meteo. As paisagens mudam com o tempo e a hora do dia.",
    "Hidden": "Oculta",
    "{condition} in {place}": "{condition} em {place}",
    "Could not open {app}.": "Não foi possível abrir {app}.",
    "app": "a aplicação",
    "Could not read installed apps": "Não foi possível obter as aplicações instaladas",
    "Preview mode: apps only open on the TV": "Modo de pré-visualização: as aplicações só abrem na televisão",
    "{name} is not connected": "{name} não está ligado",
    "launch failed": "Falha ao abrir a aplicação",
    "Clear": "Céu limpo",
    "Mainly clear": "Céu pouco nublado",
    "Partly cloudy": "Céu parcialmente nublado",
    "Overcast": "Céu encoberto",
    "Fog": "Nevoeiro",
    "Freezing fog": "Nevoeiro gelado",
    "Light drizzle": "Chuvisco fraco",
    "Drizzle": "Chuvisco",
    "Heavy drizzle": "Chuvisco forte",
    "Freezing drizzle": "Chuvisco gelado",
    "Light rain": "Chuva fraca",
    "Rain": "Chuva",
    "Heavy rain": "Chuva forte",
    "Freezing rain": "Chuva gelada",
    "Light snow": "Neve fraca",
    "Snow": "Neve",
    "Heavy snow": "Neve forte",
    "Snow grains": "Grãos de neve",
    "Showers": "Aguaceiros",
    "Heavy showers": "Aguaceiros fortes",
    "Snow showers": "Aguaceiros de neve",
    "Thunderstorm": "Trovoada",
    "Thunderstorm, hail": "Trovoada com granizo",
    "Unknown": "Desconhecido"
};
  var language = 'pt-PT';
  function normalize(value) { return value === 'en-GB' ? 'en-GB' : 'pt-PT'; }
  function setLanguage(value) { language = normalize(value); return language; }
  function text(key, values) {
    var result = language === 'pt-PT' && Object.prototype.hasOwnProperty.call(portuguese, key) ? portuguese[key] : key;
    return result.replace(/\{([a-z]+)\}/g, function (match, name) {
      return values && Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match;
    });
  }
  function apply(root) {
    root.documentElement.lang = language;
    root.title = text('Home');
    Array.prototype.forEach.call(root.querySelectorAll('[data-i18n]'), function (el) {
      el.textContent = text(el.getAttribute('data-i18n'));
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-i18n-label]'), function (el) {
      el.setAttribute('aria-label', text(el.getAttribute('data-i18n-label')));
    });
  }
  window.TVI18n = { text: text, setLanguage: setLanguage, normalize: normalize, apply: apply };
})();
