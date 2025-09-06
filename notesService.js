import {
  collection,
  addDoc,
  getDocs,
  doc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp
} from 'firebase/firestore';
import { db } from './firebaseConfig';

const NOTES_COLLECTION = 'notes';

// Create a new note
export const createNote = async (userId, noteData) => {
  try {
    console.log('Creating note with data:', { userId, noteData });
    const docRef = await addDoc(collection(db, NOTES_COLLECTION), {
      ...noteData,
      userId: userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    console.log('Note created successfully with ID:', docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error creating note:', error);
    return { success: false, error: error.message };
  }
};

// Get all notes for a specific user
export const getUserNotes = async (userId) => {
  try {
    const q = query(
      collection(db, NOTES_COLLECTION),
      where('userId', '==', userId)
    );
    const querySnapshot = await getDocs(q);
    const notes = [];
    querySnapshot.forEach((doc) => {
      notes.push({
        id: doc.id,
        ...doc.data()
      });
    });
    // Sort notes by updatedAt in JavaScript (descending order - newest first)
    notes.sort((a, b) => {
      if (!a.updatedAt && !b.updatedAt) return 0;
      if (!a.updatedAt) return 1;
      if (!b.updatedAt) return -1;
      
      const dateA = a.updatedAt.toDate ? a.updatedAt.toDate() : new Date(a.updatedAt);
      const dateB = b.updatedAt.toDate ? b.updatedAt.toDate() : new Date(b.updatedAt);
      return dateB - dateA;
    });
    return { success: true, notes };
  } catch (error) {
    console.error('Error getting notes:', error);
    return { success: false, error: error.message, notes: [] };
  }
};

// Update a note
export const updateNote = async (noteId, noteData) => {
  try {
    const noteRef = doc(db, NOTES_COLLECTION, noteId);
    await updateDoc(noteRef, {
      ...noteData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating note:', error);
    return { success: false, error: error.message };
  }
};

// Delete a note
export const deleteNote = async (noteId) => {
  try {
    await deleteDoc(doc(db, NOTES_COLLECTION, noteId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting note:', error);
    return { success: false, error: error.message };
  }
};

// Real-time listener for user notes
export const subscribeToUserNotes = (userId, callback) => {
  const q = query(
    collection(db, NOTES_COLLECTION),
    where('userId', '==', userId)
  );
  
  return onSnapshot(q, (querySnapshot) => {
    const notes = [];
    querySnapshot.forEach((doc) => {
      notes.push({
        id: doc.id,
        ...doc.data()
      });
    });
    // Sort notes by updatedAt in JavaScript (descending order - newest first)
    notes.sort((a, b) => {
      if (!a.updatedAt && !b.updatedAt) return 0;
      if (!a.updatedAt) return 1;
      if (!b.updatedAt) return -1;
      
      const dateA = a.updatedAt.toDate ? a.updatedAt.toDate() : new Date(a.updatedAt);
      const dateB = b.updatedAt.toDate ? b.updatedAt.toDate() : new Date(b.updatedAt);
      return dateB - dateA;
    });
    callback(notes);
  }, (error) => {
    console.error('Error in notes subscription:', error);
    callback([]);
  });
};