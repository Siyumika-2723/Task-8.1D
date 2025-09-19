import React, { useState, useEffect, useCallback } from 'react';
import { collection, query, orderBy, onSnapshot } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import { Container, Header, Message, Loader, Button, Segment } from 'semantic-ui-react';
import QuestionCard from './QuestionCard';
import FilterBar from './FilterBar';

const QuestionList = () => {
  // Component state management
  const [allQuestions, setAllQuestions] = useState([]);
  const [filteredQuestions, setFilteredQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [dragMode, setDragMode] = useState(false);

  // Fetch questions from Firestore with real-time updates
  useEffect(() => {
    const q = query(collection(db, "questions"), orderBy("createdAt", "desc"));
    
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const questions = snapshot.docs.map(doc => ({ 
          id: doc.id, 
          ...doc.data() 
        }));
        setAllQuestions(questions);
        setFilteredQuestions(questions);
        setLoading(false);
      },
      (error) => {
        console.error('Error fetching questions:', error);
        setError('Error loading questions: ' + error.message);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Handle filter changes
  const handleFilter = useCallback((filtered) => {
    setFilteredQuestions(filtered);
  }, []);

  // Handle question deletion
  const handleQuestionDelete = (deletedId) => {
    setAllQuestions(prev => prev.filter(q => q.id !== deletedId));
    setFilteredQuestions(prev => prev.filter(q => q.id !== deletedId));
  };

  if (loading) {
    return (
      <Container style={{ padding: '50px' }}>
        <Loader active inline='centered'>Loading questions...</Loader>
      </Container>
    );
  }

  if (error) {
    return (
      <Container style={{ padding: '20px' }}>
        <Message negative>
          <Message.Header>Error</Message.Header>
          <p>{error}</p>
        </Message>
      </Container>
    );
  }

  return (
    <Container style={{ padding: '20px' }}>
      <Header as="h1" textAlign="center" style={{ marginBottom: '30px' }}>
        Find Questions
      </Header>
      
      <FilterBar 
        questions={allQuestions} 
        onFilter={handleFilter}
      />
      
      {/* Drag Mode Toggle */}
      <Segment>
        <Button
          toggle
          active={dragMode}
          onClick={() => setDragMode(!dragMode)}
          icon={dragMode ? 'lock' : 'move'}
          content={dragMode ? 'Disable Drag Mode' : 'Enable Drag to Reorder'}
          color={dragMode ? 'red' : 'blue'}
        />
        {dragMode && (
          <Message info>
            <Message.Header>Drag Mode Enabled</Message.Header>
            <p>You can now drag and drop question cards to reorder them. Click "Disable Drag Mode" when finished.</p>
          </Message>
        )}
      </Segment>
      
      {filteredQuestions.length === 0 ? (
        <Message info>
          <Message.Header>No questions found</Message.Header>
          <p>
            {allQuestions.length === 0 
              ? "No questions have been posted yet. Be the first to ask!"
              : "No questions match your current filters. Try adjusting your search criteria."
            }
          </p>
        </Message>
      ) : (
        <div>
          <p style={{ marginBottom: '20px', color: '#666' }}>
            Showing {filteredQuestions.length} of {allQuestions.length} questions
            {dragMode && <span style={{ color: '#0066cc', marginLeft: '10px' }}>• Drag mode enabled</span>}
          </p>
          
          {filteredQuestions.map(question => (
            <QuestionCard 
              key={question.id} 
              data={question}
              onDelete={handleQuestionDelete}
              isDraggable={dragMode}
            />
          ))}
        </div>
      )}
    </Container>
  );
};

export default QuestionList;
