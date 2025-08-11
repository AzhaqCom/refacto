import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { GameProvider } from './contexts/GameContext';
import { CombatProvider } from './contexts/CombatContext';
import CharacterSelect from './components/character-select/CharacterSelect';
import CharacterCreation from './components/character/CharacterCreation';
import GameContainer from './components/layout/GameContainer';

function App() {
    return (
        <GameProvider>
            <CombatProvider>
                <Router>
                    <Routes>
                        <Route path="/" element={<CharacterSelect />} />
                        <Route path="/create" element={<CharacterCreation />} />
                        <Route path="/game" element={<GameContainer />} />
                    </Routes>
                </Router>
            </CombatProvider>
        </GameProvider>
    );
}

export default App;