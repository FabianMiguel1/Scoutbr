import './App.css'

function App() {

  const jogos = [
    {
      casa: "Flamengo",
      golsCasa: 2,
      escudoCasa: "https://logodetimes.com/times/flamengo/logo-flamengo-256.png",
      visitante: "Palmeiras",
      golsVisitante: 1,
      escudoVisitante: "https://logodetimes.com/times/palmeiras/logo-palmeiras-256.png"
    },
    {
      casa: "Fluminense",
      golsCasa: 1,
      escudoCasa: "https://logodetimes.com/times/fluminense/logo-fluminense-256.png",
      visitante: "Vasco",
      golsVisitante: 1,
      escudoVisitante: "https://logodetimes.com/times/vasco-da-gama/logo-vasco-da-gama-256.png"
    },
    {
      casa: "Corinthians",
      golsCasa: 3,
      escudoCasa: "https://logodetimes.com/times/corinthians/logo-corinthians-256.png",
      visitante: "São Paulo",
      golsVisitante: 2,
      escudoVisitante: "https://logodetimes.com/times/sao-paulo/logo-sao-paulo-256.png"
    },
    {
      casa: "Botafogo",
      golsCasa: 2,
      escudoCasa: "https://logodetimes.com/times/botafogo/logo-botafogo-256.png",
      visitante: "Grêmio",
      golsVisitante: 0,
      escudoVisitante: "https://logodetimes.com/times/gremio/logo-gremio-256.png"
    },
    {
      casa: "Atlético-MG",
      golsCasa: 1,
      escudoCasa: "https://logodetimes.com/times/atletico-mineiro/logo-atletico-mineiro-256.png",
      visitante: "Internacional",
      golsVisitante: 1,
      escudoVisitante: "https://logodetimes.com/times/internacional/logo-internacional-256.png"
    },
    {
      casa: "Cruzeiro",
      golsCasa: 2,
      escudoCasa: "https://logodetimes.com/times/cruzeiro/logo-cruzeiro-256.png",
      visitante: "Bahia",
      golsVisitante: 1,
      escudoVisitante: "https://logodetimes.com/times/bahia/logo-bahia-256.png"
    },
    {
      casa: "Santos",
      golsCasa: 0,
      escudoCasa: "https://logodetimes.com/times/santos/logo-santos-256.png",
      visitante: "Fortaleza",
      golsVisitante: 2,
      escudoVisitante: "https://logodetimes.com/times/fortaleza/logo-fortaleza-256.png"
    },
    {
      casa: "Ceará",
      golsCasa: 1,
      escudoCasa: "https://logodetimes.com/times/ceara/logo-ceara-256.png",
      visitante: "Sport",
      golsVisitante: 0,
      escudoVisitante: "https://logodetimes.com/times/sport-recife/logo-sport-recife-256.png"
    },
    {
      casa: "Bragantino",
      golsCasa: 2,
      escudoCasa: "https://logodetimes.com/times/red-bull-bragantino/logo-red-bull-bragantino-256.png",
      visitante: "Vitória",
      golsVisitante: 1,
      escudoVisitante: "https://logodetimes.com/times/vitoria/logo-vitoria-256.png"
    },
    {
      casa: "Juventude",
      golsCasa: 1,
      escudoCasa: "https://logodetimes.com/times/juventude/logo-juventude-256.png",
      visitante: "Mirassol",
      golsVisitante: 1,
      escudoVisitante: "https://logodetimes.com/times/mirassol/logo-mirassol-256.png"
    }
  ]

  return (
    <div className="Pai">

      <div className='navbar'>
        <nav>
          <h2>ScoutBR</h2>

          <ul>
            <li>Jogos</li>
            <li>Tabela</li>
            <li>Times</li>
          </ul>
        </nav>
      </div>

      <div className='titulo'>

        <h1>BRASILEIRÃO AO VIVO</h1>

        <div className='container-jogos'>

          {jogos.map((jogo, index) => (
            <div className='card-partida' key={index}>

              <div className='time'>
                <img src={jogo.escudoCasa} alt={jogo.casa} />
                <h2>{jogo.casa}</h2>
                <p>{jogo.golsCasa}</p>
              </div>

              <div className='versus'>
                <h2>X</h2>
              </div>

              <div className='time'>
                <img src={jogo.escudoVisitante} alt={jogo.visitante} />
                <h2>{jogo.visitante}</h2>
                <p>{jogo.golsVisitante}</p>
              </div>

            </div>
          ))}

        </div>

        <div className='tabela'>

          <h1>Tabela do Brasileirão</h1>

          <table>
            <thead>
              <tr>
                <th>#</th>
                <th>Time</th>
                <th>Pts</th>
              </tr>
            </thead>

          <tbody>
  <tr><td>1</td><td className="team-cell"><img src="https://logodetimes.com/times/palmeiras/logo-palmeiras-256.png" />Palmeiras</td><td>38</td></tr>
  <tr><td>2</td><td className="team-cell"><img src="https://logodetimes.com/times/flamengo/logo-flamengo-256.png" />Flamengo</td><td>36</td></tr>
  <tr><td>3</td><td className="team-cell"><img src="https://logodetimes.com/times/fluminense/logo-fluminense-256.png" />Fluminense</td><td>34</td></tr>
  <tr><td>4</td><td className="team-cell"><img src="https://logodetimes.com/times/botafogo/logo-botafogo-256.png" />Botafogo</td><td>33</td></tr>
  <tr><td>5</td><td className="team-cell"><img src="https://logodetimes.com/times/sao-paulo/logo-sao-paulo-256.png" />São Paulo</td><td>31</td></tr>
  <tr><td>6</td><td className="team-cell"><img src="https://logodetimes.com/times/corinthians/logo-corinthians-256.png" />Corinthians</td><td>30</td></tr>
  <tr><td>7</td><td className="team-cell"><img src="https://logodetimes.com/times/atletico-mineiro/logo-atletico-mineiro-256.png" />Atlético-MG</td><td>29</td></tr>
  <tr><td>8</td><td className="team-cell"><img src="https://logodetimes.com/times/internacional/logo-internacional-256.png" />Internacional</td><td>28</td></tr>
  <tr><td>9</td><td className="team-cell"><img src="https://logodetimes.com/times/cruzeiro/logo-cruzeiro-256.png" />Cruzeiro</td><td>27</td></tr>
  <tr><td>10</td><td className="team-cell"><img src="https://logodetimes.com/times/gremio/logo-gremio-256.png" />Grêmio</td><td>26</td></tr>
  <tr><td>11</td><td className="team-cell"><img src="https://logodetimes.com/times/fortaleza/logo-fortaleza-256.png" />Fortaleza</td><td>25</td></tr>
  <tr><td>12</td><td className="team-cell"><img src="https://logodetimes.com/times/bahia/logo-bahia-256.png" />Bahia</td><td>24</td></tr>
  <tr><td>13</td><td className="team-cell"><img src="https://logodetimes.com/times/santos/logo-santos-256.png" />Santos</td><td>23</td></tr>
  <tr><td>14</td><td className="team-cell"><img src="https://logodetimes.com/times/red-bull-bragantino/logo-red-bull-bragantino-256.png" />Bragantino</td><td>22</td></tr>
  <tr><td>15</td><td className="team-cell"><img src="https://logodetimes.com/times/vasco-da-gama/logo-vasco-da-gama-256.png" />Vasco</td><td>21</td></tr>
  <tr><td>16</td><td className="team-cell"><img src="https://logodetimes.com/times/vitoria/logo-vitoria-256.png" />Vitória</td><td>20</td></tr>
  <tr><td>17</td><td className="team-cell"><img src="https://logodetimes.com/times/ceara/logo-ceara-256.png" />Ceará</td><td>19</td></tr>
  <tr><td>18</td><td className="team-cell"><img src="https://logodetimes.com/times/sport-recife/logo-sport-recife-256.png" />Sport</td><td>18</td></tr>
  <tr><td>19</td><td className="team-cell"><img src="https://logodetimes.com/times/juventude/logo-juventude-256.png" />Juventude</td><td>17</td></tr>
  <tr><td>20</td><td className="team-cell"><img src="https://logodetimes.com/times/mirassol/logo-mirassol-256.png" />Mirassol</td><td>16</td></tr>
</tbody>

          </table>

        </div>

      </div>

    </div>
  )
}

export default App