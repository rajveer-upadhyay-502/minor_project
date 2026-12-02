import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
  signOut,
} from 'firebase/auth';
import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  query,
  orderBy,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore';
import { auth, db, googleProvider, isFirebaseConfigured } from '../services/firebase';
import { datasetService } from '../services/api';

const AuthContext = createContext(null);

function normalizeUsername(username) {
  return username.trim().toLowerCase();
}

function makeDocId(filename) {
  return encodeURIComponent(filename).replace(/\./g, '%2E');
}

function formatFirebaseError(err) {
  const code = err?.code || '';
  if (code === 'auth/email-already-in-use') return 'An account with this username or email already exists.';
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Incorrect username/email or password. Please try again.';
  }
  if (code === 'auth/weak-password') return 'Password must be at least 6 characters long.';
  if (code === 'auth/popup-closed-by-user') return 'Google sign-in popup was closed before finishing.';
  if (code === 'auth/operation-not-allowed') {
    return 'This sign-in method is not enabled yet in your Firebase Console (Authentication -> Sign-in method).';
  }
  return err?.message || 'Authentication failed. Please try again.';
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(isFirebaseConfigured);
  const [datasetHistory, setDatasetHistory] = useState([]);
  const [trainingHistory, setTrainingHistory] = useState([]);

  useEffect(() => {
    if (!isFirebaseConfigured || !auth || !db) {
      setLoading(false);
      return;
    }

    let unsubDatasets = null;
    let unsubTrainings = null;

    const unsubAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      if (unsubDatasets) unsubDatasets();
      if (unsubTrainings) unsubTrainings();

      setUser(firebaseUser);

      if (!firebaseUser) {
        setUserProfile(null);
        setDatasetHistory([]);
        setTrainingHistory([]);
        setLoading(false);
        return;
      }

      try {
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        const snap = await getDoc(userDocRef);
        if (snap.exists()) {
          setUserProfile(snap.data());
        } else {
          const fallbackProfile = {
            uid: firebaseUser.uid,
            displayName: firebaseUser.displayName || firebaseUser.email?.split('@')[0] || 'User',
            email: firebaseUser.email || '',
            photoURL: firebaseUser.photoURL || '',
          };
          await setDoc(userDocRef, { ...fallbackProfile, createdAt: serverTimestamp() }, { merge: true });
          setUserProfile(fallbackProfile);
        }

        const datasetsQ = query(
          collection(db, 'users', firebaseUser.uid, 'datasets'),
          orderBy('lastUsedAt', 'desc')
        );
        unsubDatasets = onSnapshot(datasetsQ, (snapshot) => {
          setDatasetHistory(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
        });

        const trainingsQ = query(
          collection(db, 'users', firebaseUser.uid, 'trainings'),
          orderBy('trainedAt', 'desc')
        );
        unsubTrainings = onSnapshot(trainingsQ, (snapshot) => {
          setTrainingHistory(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })));
        });
      } catch (err) {
        console.error('Error loading user database:', err);
      } finally {
        setLoading(false);
      }
    });

    return () => {
      unsubAuth();
      if (unsubDatasets) unsubDatasets();
      if (unsubTrainings) unsubTrainings();
    };
  }, []);

  const signInWithGoogle = async () => {
    if (!isFirebaseConfigured) {
      throw new Error('Firebase is not configured yet.');
    }
    try {
      const cred = await signInWithPopup(auth, googleProvider);
      const u = cred.user;
      const profile = {
        uid: u.uid,
        displayName: u.displayName || u.email?.split('@')[0] || 'Google User',
        email: u.email || '',
        photoURL: u.photoURL || '',
        provider: 'google',
        lastLoginAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'users', u.uid), profile, { merge: true });
      setUserProfile(profile);
      return u;
    } catch (err) {
      throw new Error(formatFirebaseError(err));
    }
  };

  const signUpWithUsername = async ({ username, password, email = '' }) => {
    if (!isFirebaseConfigured) {
      throw new Error('Firebase is not configured yet.');
    }
    const cleanUsername = normalizeUsername(username);
    if (!/^[a-z0-9_.-]{3,30}$/.test(cleanUsername)) {
      throw new Error('Username must be 3–30 characters using letters, numbers, ".", "_" or "-".');
    }
    if (!password || password.length < 6) {
      throw new Error('Password must be at least 6 characters long.');
    }

    const usernameRef = doc(db, 'usernames', cleanUsername);
    const existing = await getDoc(usernameRef);
    if (existing.exists()) {
      throw new Error(`Username "${cleanUsername}" is already taken. Please pick another one.`);
    }

    const authEmail = email.trim() ? email.trim().toLowerCase() : `${cleanUsername}@modelforge.user`;

    try {
      const cred = await createUserWithEmailAndPassword(auth, authEmail, password);
      const u = cred.user;
      await updateProfile(u, { displayName: username.trim() });

      await setDoc(usernameRef, {
        uid: u.uid,
        username: cleanUsername,
        displayName: username.trim(),
        email: authEmail,
        createdAt: serverTimestamp(),
      });

      const profile = {
        uid: u.uid,
        username: cleanUsername,
        displayName: username.trim(),
        email: authEmail,
        provider: 'password',
        createdAt: serverTimestamp(),
        lastLoginAt: serverTimestamp(),
      };
      await setDoc(doc(db, 'users', u.uid), profile, { merge: true });
      setUserProfile(profile);
      return u;
    } catch (err) {
      throw new Error(formatFirebaseError(err));
    }
  };

  const signInWithUsernameOrEmail = async ({ identifier, password }) => {
    if (!isFirebaseConfigured) {
      throw new Error('Firebase is not configured yet.');
    }
    const raw = identifier.trim();
    if (!raw || !password) {
      throw new Error('Please enter both your username (or email) and password.');
    }

    let loginEmail = raw.toLowerCase();
    if (!raw.includes('@')) {
      const cleanUsername = normalizeUsername(raw);
      const snap = await getDoc(doc(db, 'usernames', cleanUsername));
      if (snap.exists() && snap.data()?.email) {
        loginEmail = snap.data().email;
      } else {
        loginEmail = `${cleanUsername}@modelforge.user`;
      }
    }

    try {
      const cred = await signInWithEmailAndPassword(auth, loginEmail, password);
      await setDoc(
        doc(db, 'users', cred.user.uid),
        { lastLoginAt: serverTimestamp() },
        { merge: true }
      );
      return cred.user;
    } catch (err) {
      throw new Error(formatFirebaseError(err));
    }
  };

  const logout = async () => {
    if (auth) {
      await signOut(auth);
    }
  };

  const recordDatasetUpload = useCallback(
    async ({ filename, profiling }) => {
      if (!user || !db || !filename) return;
      const docId = makeDocId(filename);
      const datasetRef = doc(db, 'users', user.uid, 'datasets', docId);
      const safeColumns = (profiling?.columns || []).slice(0, 80);
      const safePreview = (profiling?.preview || []).slice(0, 10);

      await setDoc(
        datasetRef,
        {
          filename,
          summary: profiling?.summary || {},
          columns: safeColumns,
          preview: safePreview,
          uploadedAt: serverTimestamp(),
          lastUsedAt: serverTimestamp(),
        },
        { merge: true }
      );
    },
    [user]
  );

  const recordTrainingRun = useCallback(
    async ({ filename, results }) => {
      if (!user || !db || !filename || !results) return;
      const sessionId = results.session_id || String(Date.now());
      const trainingRef = doc(db, 'users', user.uid, 'trainings', sessionId);

      await setDoc(trainingRef, {
        session_id: sessionId,
        datasetFilename: filename,
        target_column: results.target_column,
        task_type: results.task_type,
        best_model_name: results.recommendation?.best_model_name || '',
        recommendation: results.recommendation || {},
        leaderboard: results.leaderboard || [],
        feature_importance: results.feature_importance || [],
        artifact_file: results.artifact_file || '',
        features: results.features || [],
        feature_options: results.feature_options || {},
        trainedAt: serverTimestamp(),
      });

      const datasetRef = doc(db, 'users', user.uid, 'datasets', makeDocId(filename));
      await setDoc(
        datasetRef,
        {
          filename,
          lastUsedAt: serverTimestamp(),
          lastTrainedTarget: results.target_column,
          lastTaskType: results.task_type,
          lastBestModel: results.recommendation?.best_model_name || '',
          lastTrainingSessionId: sessionId,
        },
        { merge: true }
      );
    },
    [user]
  );

  const deleteDatasetFromHistory = useCallback(
    async (datasetId, filename) => {
      if (!user || !db) return;
      await deleteDoc(doc(db, 'users', user.uid, 'datasets', datasetId));
      try {
        await datasetService.remove(filename);
      } catch (err) {
        console.warn('Could not delete file from backend workspace:', err);
      }
    },
    [user]
  );

  return (
    <AuthContext.Provider
      value={{
        user,
        userProfile,
        loading,
        isFirebaseConfigured,
        datasetHistory,
        trainingHistory,
        signInWithGoogle,
        signUpWithUsername,
        signInWithUsernameOrEmail,
        logout,
        recordDatasetUpload,
        recordTrainingRun,
        deleteDatasetFromHistory,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
