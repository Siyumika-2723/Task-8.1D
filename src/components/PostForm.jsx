import React, { useState } from 'react';
import { Form, Button, Radio, TextArea, Input, Message } from 'semantic-ui-react';
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";
import ImageUploader from './ImageUploader';

const PostForm = ({ onPostSuccess }) => {
  // State management for form inputs
  const [postType, setPostType] = useState('article');
  const [title, setTitle] = useState('');
  const [abstract, setAbstract] = useState('');
  const [articleText, setArticleText] = useState('');
  const [tags, setTags] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic form validation
    if (!title.trim()) {
      setError('Title is required');
      return;
    }

    if (postType === 'question' && !abstract.trim()) {
      setError('Description is required for questions');
      return;
    }

    if (postType === 'article' && !articleText.trim()) {
      setError('Article text is required for articles');
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Prepare document data for Firestore
      const docData = {
        type: postType,
        title: title.trim(),
        description: postType === 'question' ? abstract.trim() : (abstract.trim() || articleText.trim()),
        abstract: abstract.trim(),
        articleText: articleText.trim(),
        tags: tags.trim(),
        imageUrl: imageUrl || '',
        createdAt: serverTimestamp(),
        author: 'Anonymous', // TODO: Implement user authentication
        status: 'active'
      };

      // Save to Firestore database
      const docRef = await addDoc(collection(db, "questions"), docData);
      console.log('Document written with ID: ', docRef.id);
      
      // Reset form after successful submission
      setTitle('');
      setAbstract('');
      setArticleText('');
      setTags('');
      setImageUrl('');
      setSuccess(true);
      
      // Call success callback if provided
      if (onPostSuccess) {
        onPostSuccess();
      }

      // Hide success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
      
    } catch (error) {
      console.error('Error posting:', error);
      setError('Error posting: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleImageUpload = (url) => {
    setImageUrl(url);
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h2>New Post</h2>
      
      <Form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '20px' }}>
          <label><strong>Select Post Type:</strong></label>
          <div style={{ marginTop: '10px' }}>
            <Radio
              label="Question"
              name="postType"
              value="question"
              checked={postType === 'question'}
              onChange={(e, { value }) => setPostType(value)}
              style={{ marginRight: '20px' }}
            />
            <Radio
              label="Article"
              name="postType"
              value="article"
              checked={postType === 'article'}
              onChange={(e, { value }) => setPostType(value)}
            />
          </div>
        </div>

        <div style={{ 
          padding: '20px', 
          backgroundColor: '#f0f0f0', 
          marginBottom: '20px',
          border: '1px solid #ddd'
        }}>
          <h3 style={{ margin: '0 0 10px 0', fontSize: '16px' }}>What do you want to ask or share</h3>
          <p style={{ 
            margin: '0 0 20px 0', 
            fontSize: '14px', 
            color: '#666',
            lineHeight: '1.4'
          }}>
            This section is designed based on the type of the post. It could be developed by conditional rendering. 
            <span style={{ color: '#d9534f' }}>
              {postType === 'question' 
                ? ' For post a question, the following section would be appeared.'
                : ' For an article, the following section would be appeared.'
              }
            </span>
          </p>
          
          <Form.Field style={{ marginBottom: '15px' }}>
            <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>Title</label>
            <Input
              placeholder={postType === 'question' 
                ? "Start your question with how, what, why, etc." 
                : "Enter a descriptive title"
              }
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              style={{ width: '100%' }}
            />
          </Form.Field>

          {/* Conditional rendering based on post type */}
          {postType === 'question' ? (
            // Question-specific fields
            <>
              <Form.Field style={{ marginBottom: '15px' }}>
                <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>
                  Describe your problem
                </label>
                <TextArea
                  placeholder=""
                  value={abstract}
                  onChange={(e) => setAbstract(e.target.value)}
                  rows={8}
                  style={{ width: '100%', resize: 'vertical' }}
                  required
                />
              </Form.Field>

              <Form.Field style={{ marginBottom: '20px' }}>
                <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>Tags</label>
                <Input
                  placeholder="Please add up to 3 tags to describe what your question is about e.g., Java"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  style={{ width: '100%' }}
                />
              </Form.Field>
            </>
          ) : (
            // Article-specific fields
            <>
              <ImageUploader 
                onImageUpload={handleImageUpload}
                currentImage={imageUrl}
              />

              <Form.Field style={{ marginBottom: '15px' }}>
                <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>Abstract</label>
                <TextArea
                  placeholder="Enter a 1-paragraph abstract"
                  value={abstract}
                  onChange={(e) => setAbstract(e.target.value)}
                  rows={3}
                  style={{ width: '100%', resize: 'vertical' }}
                />
              </Form.Field>

              <Form.Field style={{ marginBottom: '15px' }}>
                <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>Article Text</label>
                <TextArea
                  placeholder="Enter a 1-paragraph abstract"
                  value={articleText}
                  onChange={(e) => setArticleText(e.target.value)}
                  rows={6}
                  style={{ width: '100%', resize: 'vertical' }}
                  required
                />
              </Form.Field>

              <Form.Field style={{ marginBottom: '20px' }}>
                <label style={{ fontWeight: 'bold', marginBottom: '5px', display: 'block' }}>Tags</label>
                <Input
                  placeholder="Please add up to 3 tags to describe what your article is about e.g., Java"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  style={{ width: '100%' }}
                />
              </Form.Field>
            </>
          )}

          {error && (
            <Message negative>
              {error}
            </Message>
          )}

          {success && (
            <Message positive>
              Post created successfully!
            </Message>
          )}

          <div style={{ textAlign: 'right' }}>
            <Button 
              type="submit" 
              loading={loading}
              disabled={loading}
              size="large"
              style={{ 
                backgroundColor: '#999', 
                color: 'white',
                padding: '12px 40px',
                fontSize: '16px'
              }}
            >
              Post
            </Button>
          </div>
        </div>
      </Form>
    </div>
  );
};

export default PostForm;
