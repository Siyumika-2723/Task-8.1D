import React from 'react';
import { BrowserRouter as Router, Routes, Route, NavLink } from 'react-router-dom';
import { Container, Menu } from 'semantic-ui-react';
import 'semantic-ui-css/semantic.min.css';
import PostForm from './components/PostForm';
import FindQuestionPage from './pages/FindQuestionPage';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <Menu fixed="top" inverted>
          <Container>
            <Menu.Item as={NavLink} to="/" header>
              DEV@Deakin
            </Menu.Item>
            <Menu.Item as={NavLink} to="/" exact>
              Post
            </Menu.Item>
            <Menu.Item as={NavLink} to="/find-questions">
              Find Questions
            </Menu.Item>
          </Container>
        </Menu>

        <Container style={{ marginTop: '70px', minHeight: '100vh' }}>
          <Routes>
            <Route path="/" element={<PostForm />} />
            <Route path="/find-questions" element={<FindQuestionPage />} />
          </Routes>
        </Container>
      </div>
    </Router>
  );
}

export default App;
