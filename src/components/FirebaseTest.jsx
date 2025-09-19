import React, { useState } from 'react';
import { collection, addDoc, getDocs, serverTimestamp } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { db, storage } from "../firebase/firebaseConfig";
import { Button, Message, Segment } from 'semantic-ui-react';

const FirebaseTest = () => {
  const [firestoreStatus, setFirestoreStatus] = useState('Not tested');
  const [storageStatus, setStorageStatus] = useState('Not tested');
  const [testing, setTesting] = useState(false);

  const testFirestore = async () => {
    try {
      console.log('Testing Firestore...');
      
      // Try to add a test document
      const testDoc = {
        test: true,
        message: 'Firebase test',
        timestamp: serverTimestamp()
      };
      
      const docRef = await addDoc(collection(db, "test"), testDoc);
      console.log('Test document written with ID: ', docRef.id);
      
      // Try to read documents
      const querySnapshot = await getDocs(collection(db, "test"));
      console.log('Documents found:', querySnapshot.size);
      
      setFirestoreStatus('✅ Working correctly');
      return true;
    } catch (error) {
      console.error('Firestore test failed:', error);
      setFirestoreStatus('❌ Error: ' + error.message);
      return false;
    }
  };

  const testStorage = async () => {
    try {
      console.log('Testing Firebase Storage...');
      
      // Create a test file (1x1 pixel transparent PNG)
      const canvas = document.createElement('canvas');
      canvas.width = 1;
      canvas.height = 1;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = 'transparent';
      ctx.fillRect(0, 0, 1, 1);
      
      // Convert canvas to blob
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      
      // Upload to Storage
      const storageRef = ref(storage, 'test/test-image.png');
      console.log('Uploading test file to:', storageRef.fullPath);
      
      const snapshot = await uploadBytes(storageRef, blob);
      console.log('Test file uploaded successfully:', snapshot);
      
      // Get download URL
      const url = await getDownloadURL(storageRef);
      console.log('Download URL obtained:', url);
      
      setStorageStatus('✅ Working correctly');
      return true;
    } catch (error) {
      console.error('Storage test failed:', error);
      setStorageStatus('❌ Error: ' + error.message);
      return false;
    }
  };

  const runTests = async () => {
    setTesting(true);
    setFirestoreStatus('Testing...');
    setStorageStatus('Testing...');
    
    await testFirestore();
    await testStorage();
    
    setTesting(false);
  };

  return (
    <Segment>
      <h3>Firebase Connection Test</h3>
      <p>Testing both Firestore Database and Firebase Storage connections.</p>
      
      <div style={{ marginBottom: '20px' }}>
        <p><strong>Firestore Database:</strong> {firestoreStatus}</p>
        <p><strong>Firebase Storage:</strong> {storageStatus}</p>
      </div>
      
      <Button 
        onClick={runTests} 
        loading={testing}
        disabled={testing}
        primary
      >
        Test Firebase Connection
      </Button>
      
      {(firestoreStatus.includes('❌') || storageStatus.includes('❌')) && (
        <Message negative style={{ marginTop: '20px' }}>
          <Message.Header>Firebase Setup Issues Detected</Message.Header>
          <p>Please check:</p>
          <ul>
            <li>Firestore Database is enabled in Firebase Console</li>
            <li>Firebase Storage is enabled in Firebase Console</li>
            <li>Your project is upgraded to Blaze (pay-as-you-go) plan for Storage</li>
            <li>Security rules are set to allow read/write</li>
            <li>Your internet connection is working</li>
          </ul>
          
          {storageStatus.includes('❌') && (
            <div style={{ marginTop: '15px', padding: '10px', backgroundColor: '#fff3cd', border: '1px solid #ffeaa7', borderRadius: '4px' }}>
              <strong>Storage Setup Required:</strong>
              <ol>
                <li>Go to Firebase Console → Storage</li>
                <li>Click "Upgrade project" to enable Blaze plan</li>
                <li>Set Storage rules to: allow read, write: if true;</li>
              </ol>
            </div>
          )}
        </Message>
      )}
      
      {firestoreStatus.includes('✅') && storageStatus.includes('✅') && (
        <Message positive style={{ marginTop: '20px' }}>
          <Message.Header>Firebase Setup Complete! 🎉</Message.Header>
          <p>Both Firestore and Storage are working correctly. You can now upload images directly to Firebase Storage!</p>
        </Message>
      )}
    </Segment>
  );
};

export default FirebaseTest;
