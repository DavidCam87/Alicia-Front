import React, { createContext, useState, useContext, useEffect, useCallback, useRef } from 'react';
import api from '../api/api';

const ContentContext = createContext();
export const useContent = () => useContext(ContentContext);

export const ContentProvider = ({ children }) => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  const scrollPositionRef = useRef(null);
  const shouldRestoreScroll = useRef(false);

  const fetchContent = useCallback(async () => {
    try {
      const response = await api.get(`/content?cacheBust=${new Date().getTime()}`);
      setContent(response.data);
    } catch (error) {
      console.error('Error fetching content:', error);
    } finally {
      if (loading) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    fetchContent();
  }, [fetchContent]);

  useEffect(() => {
    if (shouldRestoreScroll.current && scrollPositionRef.current !== null) {
      window.scrollTo({ top: scrollPositionRef.current, behavior: 'instant' });
      shouldRestoreScroll.current = false;
      scrollPositionRef.current = null;
    }
  }, [content]);

  const refreshContent = async () => {
    scrollPositionRef.current = window.scrollY;
    shouldRestoreScroll.current = true;
    await fetchContent();
  };

  return (
    <ContentContext.Provider value={{ content, loading, refreshContent }}>
      {children}
    </ContentContext.Provider>
  );
};