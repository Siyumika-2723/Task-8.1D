import React, { useState, useEffect } from 'react';
import { ref, uploadBytesResumable, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase/firebaseConfig";
import { Button, Progress, Message } from 'semantic-ui-react';

// Helper function for uploading images to Firebase Storage
export const uploadImage = async (file, onProgress = null) => {
  // Create unique filename with timestamp
  const path = `images/${Date.now()}_${file.name}`;
  const storageRef = ref(storage, path);
  
  return new Promise((resolve, reject) => {
    const uploadTask = uploadBytesResumable(storageRef, file);
    
    uploadTask.on('state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        if (onProgress) onProgress(progress);
      },
      (error) => reject(error),
      async () => {
        try {
          const url = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(url);
        } catch (error) {
          reject(error);
        }
      }
    );
  });
};

const ImageUploader = ({ onImageUpload, currentImage }) => {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState('');

  // Test Firebase Storage connection on component mount
  useEffect(() => {
    const testConnection = async () => {
      try {
        console.log('Testing Firebase Storage connection...');
        const testRef = ref(storage, 'test-connection');
        console.log('Storage reference created successfully:', testRef);
      } catch (error) {
        console.error('Firebase Storage connection test failed:', error);
        setError('Firebase Storage connection failed. Please ensure Storage is enabled and billing is set up.');
      }
    };
    
    testConnection();
  }, []);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      // Check file type
      if (!selectedFile.type.startsWith('image/')) {
        setError('Please select an image file');
        return;
      }
      // Check file size (5MB limit)
      if (selectedFile.size > 5 * 1024 * 1024) {
        setError('File size must be less than 5MB');
        return;
      }
      setFile(selectedFile);
      setError('');
    }
  };

  const handleUpload = async () => {
    if (!file) return;

    setUploading(true);
    setError('');
    setProgress(0);

    try {
      console.log('Starting Firebase Storage upload for file:', file.name);
      
      // Upload to Firebase Storage with progress tracking
      const downloadURL = await uploadImage(file, (progressValue) => {
        setProgress(progressValue);
        console.log('Upload progress:', progressValue + '%');
      });
      
      console.log('Upload completed successfully! Download URL:', downloadURL);
      onImageUpload(downloadURL);
      setFile(null);
      setProgress(0);
      setUploading(false);
      
    } catch (error) {
      console.error('Firebase Storage upload error:', error);
      
      let errorMessage = 'Upload failed: ';
      if (error.code) {
        switch (error.code) {
          case 'storage/unauthorized':
            errorMessage += 'Not authorized to upload. Please check Firebase Storage rules and ensure billing is enabled.';
            break;
          case 'storage/canceled':
            errorMessage += 'Upload was canceled.';
            break;
          case 'storage/quota-exceeded':
            errorMessage += 'Storage quota exceeded. Please check your Firebase Storage usage.';
            break;
          case 'storage/unauthenticated':
            errorMessage += 'Authentication required. Please set up Firebase Auth or update Storage rules.';
            break;
          case 'storage/retry-limit-exceeded':
            errorMessage += 'Upload retry limit exceeded. Please try again later.';
            break;
          case 'storage/invalid-format':
            errorMessage += 'Invalid file format. Please upload a valid image file.';
            break;
          default:
            errorMessage += `${error.code}: ${error.message}`;
        }
      } else {
        errorMessage += error.message;
      }
      
      setError(errorMessage);
      setUploading(false);
      setProgress(0);
    }
  };

  return (
    <div style={{ marginBottom: '1rem' }}>
      <div className="field">
        <label>Add an Image:</label>
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <input
            type="text"
            value={file ? file.name : ''}
            placeholder=""
            readOnly
            style={{ flex: 1, padding: '8px', border: '1px solid #ccc' }}
          />
          <input
            ref={(input) => { window.fileInput = input; }}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            disabled={uploading}
            style={{ display: 'none' }}
          />
          <Button 
            onClick={() => window.fileInput && window.fileInput.click()}
            disabled={uploading}
            style={{ backgroundColor: '#999', color: 'white' }}
          >
            Browse
          </Button>
          {file && (
            <Button 
              onClick={handleUpload} 
              disabled={uploading}
              style={{ backgroundColor: '#999', color: 'white' }}
            >
              {uploading ? 'Uploading...' : 'Upload'}
            </Button>
          )}
        </div>
      </div>
      
      {uploading && (
        <Progress percent={progress} indicating>
          Uploading... {Math.round(progress)}%
        </Progress>
      )}
      
      {error && (
        <Message negative>
          {error}
        </Message>
      )}
      
      {currentImage && (
        <div style={{ marginTop: '10px' }}>
          <img 
            src={currentImage} 
            alt="Uploaded" 
            style={{ maxWidth: '200px', maxHeight: '200px', objectFit: 'cover' }}
          />
        </div>
      )}
    </div>
  );
};

export default ImageUploader;
