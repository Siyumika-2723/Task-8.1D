import React, { useState } from 'react';
import { Card, Button, Image, Label, Modal, Header, Icon } from 'semantic-ui-react';
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import Draggable from 'react-draggable';

const QuestionCard = ({ data, onDelete, isDraggable = false }) => {
  const [expanded, setExpanded] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    setDeleting(true);
    try {
      await deleteDoc(doc(db, "questions", data.id));
      if (onDelete) {
        onDelete(data.id);
      }
      setDeleteModalOpen(false);
    } catch (error) {
      console.error('Error deleting question:', error);
    } finally {
      setDeleting(false);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'No date';
    
    try {
      // Handle Firebase Timestamp
      if (timestamp.toDate) {
        return timestamp.toDate().toLocaleDateString();
      }
      // Handle regular Date
      if (timestamp instanceof Date) {
        return timestamp.toLocaleDateString();
      }
      // Handle timestamp number
      if (typeof timestamp === 'number') {
        return new Date(timestamp).toLocaleDateString();
      }
      return 'Invalid date';
    } catch (error) {
      return 'No date';
    }
  };

  const truncateText = (text, maxLength = 150) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  const CardContent = () => (
    <Card fluid style={{ marginBottom: '15px', cursor: isDraggable ? 'move' : 'default' }}>
      {isDraggable && (
        <div style={{ 
          position: 'absolute', 
          top: '10px', 
          right: '10px', 
          zIndex: 1000,
          backgroundColor: 'rgba(255,255,255,0.8)',
          borderRadius: '3px',
          padding: '2px 5px'
        }}>
          <Icon name="move" size="small" color="grey" />
        </div>
      )}
      <Card.Content>
        <Card.Header style={{ paddingRight: isDraggable ? '30px' : '0' }}>
          {data.title}
        </Card.Header>
        <Card.Meta>
          <span>{data.tags && <Label color="blue" size="small">{data.tags}</Label>}</span>
          <span style={{ marginLeft: '10px' }}>{formatDate(data.createdAt)}</span>
          <span style={{ marginLeft: '10px' }}>
            <Label color="green" size="tiny">{data.type || 'question'}</Label>
          </span>
        </Card.Meta>
        <Card.Description>
          {expanded ? (
            <div>
              <p><strong>Description:</strong> {data.description}</p>
              {data.abstract && data.abstract !== data.description && (
                <p><strong>Abstract:</strong> {data.abstract}</p>
              )}
              {data.articleText && data.type === 'article' && (
                <p><strong>Article:</strong> {data.articleText}</p>
              )}
            </div>
          ) : (
            truncateText(data.description)
          )}
        </Card.Description>
        
        {data.imageUrl && expanded && (
          <div style={{ marginTop: '10px' }}>
            <Image 
              src={data.imageUrl} 
              alt="Question attachment" 
              size="medium"
              style={{ maxHeight: '300px', objectFit: 'cover' }}
            />
          </div>
        )}
      </Card.Content>
      
      <Card.Content extra>
        <div className="ui three buttons">
          <Button 
            basic 
            color="blue"
            onClick={() => setExpanded(!expanded)}
            icon={expanded ? 'compress' : 'expand'}
            content={expanded ? 'Show Less' : 'Show More'}
          />
          <Button 
            basic 
            color="green"
            icon="eye"
            content="View Details"
            onClick={() => setExpanded(!expanded)}
          />
          <Button 
            basic 
            color="red"
            icon="trash"
            content="Delete"
            onClick={() => setDeleteModalOpen(true)}
          />
        </div>
      </Card.Content>
    </Card>
  );

  return (
    <>
      {isDraggable ? (
        <Draggable>
          <div>
            <CardContent />
          </div>
        </Draggable>
      ) : (
        <CardContent />
      )}

      <Modal
        open={deleteModalOpen}
        onClose={() => setDeleteModalOpen(false)}
        size="small"
      >
        <Header icon="trash" content="Delete Question" />
        <Modal.Content>
          <p>Are you sure you want to delete this question? This action cannot be undone.</p>
          <p><strong>"{data.title}"</strong></p>
        </Modal.Content>
        <Modal.Actions>
          <Button onClick={() => setDeleteModalOpen(false)}>
            Cancel
          </Button>
          <Button 
            color="red" 
            onClick={handleDelete}
            loading={deleting}
            disabled={deleting}
          >
            Delete
          </Button>
        </Modal.Actions>
      </Modal>
    </>
  );
};

export default QuestionCard;
