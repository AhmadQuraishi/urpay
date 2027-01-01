import {useState, useCallback, useRef} from 'react';

const useController = () => {
  const [scrollY, setScrollY] = useState(0);
  const headerRef = useRef();

  const handleScroll = useCallback((e) => {
    const y = e.nativeEvent.contentOffset.y;
    setScrollY(y);
  }, []);

  return {
    scrollY,
    handleScroll,
    headerRef,
  };
};

export default useController;
